#!/bin/bash
set -euo pipefail
BASE=/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1
VEP_ENV="$BASE/work/env_vep2"
export PATH="$VEP_ENV/bin:$PATH"
export LD_LIBRARY_PATH="$VEP_ENV/lib:/data1/users/siyangming/miniforge3/lib:${LD_LIBRARY_PATH:-}"
mkdir -p "$BASE/logs" "$BASE/output"
vep \
  --assembly IRGSP-1.0 \
  --database 0 \
  --fasta "$BASE/input/ref/OsIRGSP1058.gz" \
  --force_overwrite \
  --fork 4 \
  --format vcf \
  --gff "$BASE/input/ref/chr1_2.sorted.gff3.gz" \
  --hgvs \
  --input_file "$BASE/input/ricevarmap/ricevarmap.vcf" \
  --numbers \
  --output_file "$BASE/output/ricevarmap_vep.vcf" \
  --species Oryza_sativa \
  --symbol \
  --total_length \
  --vcf \
  2> "$BASE/logs/ricevarmap_vep.stderr.time.log"
echo "VEP output: $BASE/output/ricevarmap_vep.vcf"
