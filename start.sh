#!/bin/sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
cd "$ROOT"

if [ -x "$ROOT/.runtime/bin/node" ]; then
	NODE_BIN="$ROOT/.runtime/bin/node"
else
	NODE_BIN=${NODE_BIN:-node}
fi

mkdir -p "$ROOT/cache" "$ROOT/run"

PP_OVERRIDES=$("$NODE_BIN" -e '
const path = require("path")
const old = process.env.PP_SERVERCONFIG_OVERRIDES ? JSON.parse(process.env.PP_SERVERCONFIG_OVERRIDES) : {}
const value = {
  ...old,
  tpmasterdir: path.join(process.cwd(), "data", "tp"),
  cachedir: path.join(process.cwd(), "cache")
}
const port = process.env.PP_PORT || process.env.PORT
if (port) value.port = Number(port)
if (process.env.PP_PUBLIC_URL) value.URL = process.env.PP_PUBLIC_URL
process.stdout.write(JSON.stringify(value))
')
export PP_SERVERCONFIG_OVERRIDES="$PP_OVERRIDES"

printf '%s\n' "$$" > "$ROOT/run/pp.pid"
exec "$NODE_BIN" --enable-source-maps server/start.js
