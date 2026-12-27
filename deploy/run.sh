#!/bin/sh
set -eu

# Runtime start template for the TraeSite FunctionWeb Node.js 20 deployment package.
ROOT="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
cd "$ROOT"

TMPBASE="${TMPDIR:-/tmp}"
mkdir -p "$TMPBASE"
RUNTIME_ROOT="$(mktemp -d "$TMPBASE/plantomicsbrowser-runtime.XXXXXX")"
mkdir -p "$RUNTIME_ROOT/tp" "$RUNTIME_ROOT/cache"

cp -R "$ROOT/data/tp/." "$RUNTIME_ROOT/tp/"

find "$RUNTIME_ROOT/tp" -type f -name '*.b64' | while IFS= read -r f; do
	node -e 'const fs=require("fs");const p=process.argv[1];const s=fs.readFileSync(p,"utf8").trim();fs.writeFileSync(p.slice(0,-4),Buffer.from(s,"base64"))' "$f"
done
# tabix/htslib validate that an index is not older than its data file
find "$RUNTIME_ROOT/tp" -type f \( -name '*.tbi' -o -name '*.csi' \) -exec touch {} +

export PP_SERVERCONFIG_OVERRIDES="$(node -e '
const path=require("path");
const old=process.env.PP_SERVERCONFIG_OVERRIDES ? JSON.parse(process.env.PP_SERVERCONFIG_OVERRIDES) : {};
const port=Number(process.env.PORT || process.env.PP_PORT || 8000);
const value={
	...old,
	tpmasterdir: path.resolve(process.argv[1]),
	cachedir: path.resolve(process.argv[2]),
	port
};
process.stdout.write(JSON.stringify(value));
' "$RUNTIME_ROOT/tp" "$RUNTIME_ROOT/cache")"

exec node server/start.js
