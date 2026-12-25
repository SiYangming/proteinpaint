#!/bin/bash
# Step 1: run Ensembl VEP on the input VCF and retain the complete native VCF output.
set -euo pipefail
BASE="${RICEVARMAP_BASE:-/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1}"
INPUT_VCF="${RICEVARMAP_VCF:-$BASE/input/ricevarmap/ricevarmap.vcf}"
VEP_ENV="${VEP_ENV:-$BASE/work/env_vep2}"
OUT_DIR="$BASE/output/native/vep"
LOG_DIR="$BASE/logs"
mkdir -p "$OUT_DIR" "$LOG_DIR"

export PATH="$VEP_ENV/bin:$PATH"
export LD_LIBRARY_PATH="$VEP_ENV/lib:/data1/users/siyangming/miniforge3/lib:${LD_LIBRARY_PATH:-}"

vep \
  --assembly IRGSP-1.0 \
  --fasta "$BASE/input/ref/OsIRGSP1058.gz" \
  --force_overwrite \
  --fork 4 \
  --format vcf \
  --gff "$BASE/input/ref/chr1_2.sorted.gff3.gz" \
  --hgvs \
  --input_file "$INPUT_VCF" \
  --numbers \
  --output_file "$OUT_DIR/ricevarmap_vep.vcf" \
  --species Oryza_sativa \
  --symbol \
  --total_length \
  --vcf \
  > "$LOG_DIR/ricevarmap_vep.stdout.log" \
  2> "$LOG_DIR/ricevarmap_vep.stderr.time.log"

echo "VEP native output: $OUT_DIR/ricevarmap_vep.vcf"
