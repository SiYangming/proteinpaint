#!/bin/bash

set -euxo pipefail

# generate js versions of ts files
DIR=genome npm run mjs
DIR=dataset npm run mjs

SOURCE_MAP_FLAG=""
if [ "${PP_SOURCE_MAPS:-0}" = "1" ]; then SOURCE_MAP_FLAG="--sourcemap"; fi
npx esbuild src/app.ts --bundle --platform=node --packages=external --format=esm $SOURCE_MAP_FLAG --external:./routes/*.md > src/app.js
# npx esbuild src/checkReadingFrame --outdir=dist/cjs --bundle --platform=node --packages=external --format=cjs

sed -i.bk 's|clinvar.ts|clinvar.js|g' dataset/clinvar.hg19.js
sed -i.bk 's|clinvar.ts|clinvar.js|g' dataset/clinvar.hg38.js
rm dataset/*.bk
