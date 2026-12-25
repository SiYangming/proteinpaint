#!/bin/bash
set -euo pipefail
BASE=/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1
VEP_ENV="$BASE/work/env_vep2"
SNPEFF_ENV=/data1/users/siyangming/miniforge3/envs/snpeff
for f in "$BASE/input/ref/chr1_2.sorted.gff3.gz" "$BASE/input/ref/OsIRGSP1058.gz" "$BASE/input/ricevarmap/ricevarmap.vcf"; do
  test -f "$f" || { echo "MISSING $f" >&2; exit 1; }
done
test -x "$VEP_ENV/bin/vep" || { echo "MISSING vep in $VEP_ENV/bin" >&2; exit 1; }
test -x "$SNPEFF_ENV/bin/snpEff" || { echo "MISSING snpEff in $SNPEFF_ENV/bin" >&2; exit 1; }
test -x "$BASE/work/annovar/table_annovar.pl" || { echo "MISSING ANNOVAR" >&2; exit 1; }
command -v bcftools >/dev/null || { echo "MISSING bcftools" >&2; exit 1; }
echo "variantAnnotation environment OK"
