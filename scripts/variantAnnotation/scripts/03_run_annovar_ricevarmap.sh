#!/bin/bash
# Step 3: build the chr1-chr2 refGene library if needed, then run ANNOVAR and retain all native files.
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BASE="${RICEVARMAP_BASE:-/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1}"
INPUT_VCF="${RICEVARMAP_VCF:-$BASE/input/ricevarmap/ricevarmap.vcf}"
ANNOVAR_BIN="${ANNOVAR_BIN:-$BASE/work/annovar/table_annovar.pl}"
ANNOVAR_DB="$BASE/work/annovar_db_chr1_2"
OUT_DIR="$BASE/output/native/annovar"
LOG_DIR="$BASE/logs"
mkdir -p "$OUT_DIR" "$LOG_DIR" "$ANNOVAR_DB"

if [ ! -s "$ANNOVAR_DB/OsIRGSP1058_refGene.txt" ] || [ ! -s "$ANNOVAR_DB/OsIRGSP1058_refGeneMrna.fa" ]; then
  RICEVARMAP_BASE="$BASE" python3 "$SCRIPT_DIR/03_build_annovar_refgene_chr1_2.py"
fi

/usr/bin/time -v -o "$LOG_DIR/ricevarmap_annovar.time.log" \
  perl "$ANNOVAR_BIN" \
  "$INPUT_VCF" \
  "$ANNOVAR_DB" \
  -buildver OsIRGSP1058 \
  -protocol refGene \
  -operation g \
  -vcfinput \
  -nastring . \
  -polish \
  -outfile "$OUT_DIR/ricevarmap_annovar" \
  > "$LOG_DIR/ricevarmap_annovar.stdout.log" \
  2> "$LOG_DIR/ricevarmap_annovar.stderr.log"

echo "ANNOVAR native outputs: $OUT_DIR/ricevarmap_annovar.*"
