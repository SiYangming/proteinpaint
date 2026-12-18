#!/bin/sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
PORT=${PP_PORT:-3456}
BASE_URL=${PP_HEALTH_URL:-"http://127.0.0.1:$PORT"}

if command -v curl >/dev/null 2>&1; then
	curl -fsS --max-time 20 "$BASE_URL/healthcheck" >/dev/null
	curl -fsS --max-time 20 "$BASE_URL/genomes" >/dev/null
	curl -fsS --max-time 20 "$BASE_URL/" >/dev/null
	curl -fsS --max-time 20 "$BASE_URL/bin/proteinpaint.js" >/dev/null
else
	"$ROOT/.runtime/bin/node" -e '
const base = process.argv[1]
for (const path of ["/healthcheck", "/genomes", "/", "/bin/proteinpaint.js"]) {
  const response = await fetch(base + path)
  if (!response.ok) throw new Error(path + " HTTP " + response.status)
  await response.arrayBuffer()
}
' "$BASE_URL"
fi

echo "ProteinPaint healthcheck passed: $BASE_URL"
