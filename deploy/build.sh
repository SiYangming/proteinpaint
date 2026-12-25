#!/bin/sh
set -eu

# Build template for the TraeSite FunctionWeb Node.js 20 deployment package.
# The prepared source directory must use Node 20-compatible package.json and package-lock.json.
export NPM_CONFIG_REGISTRY='https://registry.npmjs.org/'

npm ci --no-audit --no-fund --registry='https://registry.npmjs.org/'

NODE_ABI="$(node -p "process.versions.modules")"
if [ "$NODE_ABI" != "115" ]; then
	rm -rf node_modules/better-sqlite3/build
	npm rebuild better-sqlite3 --target=20.20.0 --no-audit --no-fund --registry='https://registry.npmjs.org/'
fi

export PATH="$PWD/node_modules/.bin:$PATH"
(cd shared/types && sh build.sh)
chmod 755 shared/types/build.sh server/build.sh
npm run build --workspace=@sjcrh/proteinpaint-shared
npm run build --workspace=@sjcrh/proteinpaint-server

npm prune --omit=dev --no-audit --no-fund

rm -rf dist
mkdir -p dist/server/src dist/server/genome dist/server/dataset dist/data/tp dist/public dist/node_modules

cp server/src/app.js dist/server/src/app.js
cp server/start.js dist/server/start.js
cp server/package.json dist/server/package.json
cp server/genome/*.js dist/server/genome/
cp -R server/genome/driverKb dist/server/genome/driverKb
cp server/dataset/*.js dist/server/dataset/
cp -R data/tp/. dist/data/tp/
cp public/index.html dist/public/index.html

for f in public/*; do
	if [ -f "$f" ] && [ "$(basename "$f")" != "index.html" ]; then
		cp "$f" dist/public/
	fi
done
for d in coverage docs; do
	if [ -d "public/$d" ]; then
		cp -R "public/$d" "dist/public/$d"
	fi
done
cp -R front/public/cards/. dist/public/cards/

cp -R node_modules/. dist/node_modules/
rm -rf dist/node_modules/.bin dist/node_modules/@sjcrh
mkdir -p dist/node_modules/@sjcrh/proteinpaint-shared dist/node_modules/@sjcrh/proteinpaint-types dist/node_modules/@sjcrh/augen dist/node_modules/@sjcrh/proteinpaint-python dist/node_modules/@sjcrh/proteinpaint-r dist/node_modules/@sjcrh/proteinpaint-rust
cp -R shared/utils/dist dist/node_modules/@sjcrh/proteinpaint-shared/dist
cp shared/utils/package.json dist/node_modules/@sjcrh/proteinpaint-shared/package.json
cp -R shared/types/dist dist/node_modules/@sjcrh/proteinpaint-types/dist
cp shared/types/package.json dist/node_modules/@sjcrh/proteinpaint-types/package.json
cp -R augen/src dist/node_modules/@sjcrh/augen/src
cp augen/package.json dist/node_modules/@sjcrh/augen/package.json
if [ -d augen/public ]; then
	cp -R augen/public dist/node_modules/@sjcrh/augen/public
fi
cp -R python/src dist/node_modules/@sjcrh/proteinpaint-python/src
cp python/index.js python/package.json dist/node_modules/@sjcrh/proteinpaint-python/
cp -R R/src dist/node_modules/@sjcrh/proteinpaint-r/src
cp R/index.js R/package.json dist/node_modules/@sjcrh/proteinpaint-r/
if [ -d R/utils ]; then
	cp -R R/utils dist/node_modules/@sjcrh/proteinpaint-r/utils
fi
cp rust/index.js rust/package.json dist/node_modules/@sjcrh/proteinpaint-rust/

cp serverconfig.json dist/serverconfig.json
cp package.json dist/package.json
cp package-lock.json dist/package-lock.json
cp run.sh dist/run.sh
chmod 755 dist/run.sh

# Pre-deployment runtime artifact checks
for f in \
	dist/server/start.js \
	dist/server/src/app.js \
	dist/server/package.json \
	dist/serverconfig.json \
	dist/public/index.html \
	dist/node_modules/better-sqlite3/build/Release/better_sqlite3.node \
	dist/node_modules/express/package.json \
	dist/node_modules/@sjcrh/proteinpaint-shared/package.json \
	dist/node_modules/@sjcrh/proteinpaint-shared/dist/src/common.js \
	dist/node_modules/@sjcrh/proteinpaint-types/package.json \
	dist/node_modules/@sjcrh/augen/package.json \
	dist/node_modules/@sjcrh/proteinpaint-python/index.js \
	dist/node_modules/@sjcrh/proteinpaint-r/index.js \
	dist/node_modules/@sjcrh/proteinpaint-rust/index.js \
	dist/server/dataset/clinvar.hg38.js \
	dist/server/dataset/ricevarmap.OsIRGSP1058.js \
	dist/data/tp/anno/sorf_genes.bed.gz.b64 \
	dist/data/tp/anno/uorf_human.bed.gz.b64 \
	dist/data/tp/anno/db/proteindomain.sorf.hg38.db \
	dist/data/tp/anno/db/proteindomain.OsIRGSP1058.db \
	dist/data/tp/OsIRGSP1058/ricevarmap.OsIRGSP1058.bcf.gz.b64
do
	if [ ! -f "$f" ]; then
		echo "Missing runtime artifact: $f" >&2
		exit 1
	fi
done

if find dist -type l | grep -q .; then
	echo "Build output contains symlinks; refusing to publish." >&2
	exit 1
fi
