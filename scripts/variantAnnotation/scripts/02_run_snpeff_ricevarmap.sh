#!/bin/bash
# Step 2: run SnpEff on the input VCF and retain the complete native VCF output (ANN/LOF/NMD).
set -euo pipefail
BASE="${RICEVARMAP_BASE:-/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1}"
INPUT_VCF="${RICEVARMAP_VCF:-$BASE/input/ricevarmap/ricevarmap.vcf}"
SNPEFF_ENV="${SNPEFF_ENV:-/data1/users/siyangming/miniforge3/envs/snpeff}"
OUT_DIR="$BASE/output/native/snpeff"
LOG_DIR="$BASE/logs"
mkdir -p "$OUT_DIR" "$LOG_DIR"

"$SNPEFF_ENV/bin/snpEff" ann -noStats Oryza_sativa \
  "$INPUT_VCF" \
  > "$OUT_DIR/ricevarmap_snpeff.vcf" \
  2> "$LOG_DIR/ricevarmap_snpeff.stderr.log"

echo "SnpEff native output: $OUT_DIR/ricevarmap_snpeff.vcf"
