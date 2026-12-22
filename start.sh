#!/bin/sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
cd "$ROOT"

NODE_BIN_SELECTED=""
try_node() {
	candidate="$1"
	[ -n "$candidate" ] || return 1
	if [ ! -x "$candidate" ] && ! command -v "$candidate" >/dev/null 2>&1; then
		return 1
	fi
	major=$("$candidate" -p 'Number(process.versions.node.split(".")[0])' 2>/dev/null || true)
	case "$major" in
		''|*[!0-9]*) return 1 ;;
	esac
	if [ "$major" -lt 24 ]; then
		return 1
	fi
	NODE_BIN_SELECTED="$candidate"
	return 0
}

if [ -n "${NODE_BIN:-}" ] && try_node "$NODE_BIN"; then
	:
elif try_node "$ROOT/.runtime/bin/node"; then
	:
elif try_node /opt/homebrew/opt/node/bin/node; then
	:
elif try_node /usr/local/opt/node/bin/node; then
	:
elif try_node node; then
	:
else
	printf '%s\n' "ERROR: Node.js >= 24 is required (checked NODE_BIN, .runtime/bin/node, Homebrew node, and node)." >&2
	if command -v node >/dev/null 2>&1; then
		printf '%s\n' "Current node is $(node -v) at $(command -v node)." >&2
	fi
	exit 1
fi
NODE_BIN="$NODE_BIN_SELECTED"

TPMASTERDIR=${PP_TPMASTERDIR:-$ROOT/tp-local}
if [ -z "${PP_TPMASTERDIR:-}" ] && [ ! -d "$TPMASTERDIR" ] && [ -d "$ROOT/../tp" ]; then
	TPMASTERDIR="$ROOT/../tp"
fi
CACHEDIR=${PP_CACHEDIR:-$ROOT/cache}
TPMASTERDIR=$("$NODE_BIN" -p 'require("path").resolve(process.argv[1])' "$TPMASTERDIR")
CACHEDIR=$("$NODE_BIN" -p 'require("path").resolve(process.argv[1])' "$CACHEDIR")

if [ ! -d "$TPMASTERDIR" ]; then
	printf '%s\n' "ERROR: tpmasterdir does not exist: $TPMASTERDIR" >&2
	exit 1
fi
for dataset in hg38.js hg19.js OsIRGSP1058.js; do
	if [ ! -f "$TPMASTERDIR/dataset/$dataset" ]; then
		printf '%s\n' "ERROR: missing dataset file: $TPMASTERDIR/dataset/$dataset" >&2
		exit 1
	fi
done

mkdir -p "$CACHEDIR" "$ROOT/run"
if [ ! -w "$CACHEDIR" ]; then
	printf '%s\n' "ERROR: cachedir is not writable: $CACHEDIR" >&2
	exit 1
fi

PP_OVERRIDES=$("$NODE_BIN" -e '
const old = process.env.PP_SERVERCONFIG_OVERRIDES ? JSON.parse(process.env.PP_SERVERCONFIG_OVERRIDES) : {}
const value = {
  ...old,
  tpmasterdir: process.argv[1],
  cachedir: process.argv[2]
}
const port = process.env.PP_PORT || process.env.PORT
if (port) {
  const n = Number(port)
  if (!Number.isInteger(n) || n < 1 || n > 65535) {
    console.error(`ERROR: invalid port: ${port}`)
    process.exit(1)
  }
  value.port = n
}
if (process.env.PP_PUBLIC_URL) value.URL = process.env.PP_PUBLIC_URL
process.stdout.write(JSON.stringify(value))
' "$TPMASTERDIR" "$CACHEDIR")
export PP_SERVERCONFIG_OVERRIDES="$PP_OVERRIDES"

printf '%s\n' "$$" > "$ROOT/run/pp.pid"
if [ "${PP_SOURCE_MAPS:-}" = "1" ]; then
	exec "$NODE_BIN" --enable-source-maps server/start.js
else
	exec "$NODE_BIN" server/start.js
fi
