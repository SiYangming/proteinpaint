#!/bin/bash
set -euo pipefail
BASE=/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1
SNPEFF_ENV=/data1/users/siyangming/miniforge3/envs/snpeff
mkdir -p "$BASE/logs" "$BASE/output"
"$SNPEFF_ENV/bin/snpEff" ann -noStats Oryza_sativa \
  "$BASE/input/ricevarmap/ricevarmap.vcf" \
  > "$BASE/output/ricevarmap_snpeff.vcf" \
  2> "$BASE/logs/ricevarmap_snpeff.stderr.log"
echo "SnpEff output: $BASE/output/ricevarmap_snpeff.vcf"
