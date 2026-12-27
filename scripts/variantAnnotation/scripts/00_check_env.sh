#!/bin/bash
# Verify the reference inputs, annotation tools, ANNOVAR database, and bcftools.
set -euo pipefail
BASE="${RICEVARMAP_BASE:-/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1}"
INPUT_VCF="${RICEVARMAP_VCF:-$BASE/input/ricevarmap/ricevarmap.vcf}"
VEP_ENV="${VEP_ENV:-$BASE/work/env_vep2}"
SNPEFF_ENV="${SNPEFF_ENV:-/data1/users/siyangming/miniforge3/envs/snpeff}"
ANNOVAR_BIN="${ANNOVAR_BIN:-$BASE/work/annovar/table_annovar.pl}"

for f in "$BASE/input/ref/chr1_2.sorted.gff3.gz" "$BASE/input/ref/OsIRGSP1058.gz" "$INPUT_VCF"; do
  test -f "$f" || { echo "MISSING $f" >&2; exit 1; }
done
test -x "$VEP_ENV/bin/vep" || { echo "MISSING vep in $VEP_ENV/bin" >&2; exit 1; }
test -x "$SNPEFF_ENV/bin/snpEff" || { echo "MISSING snpEff in $SNPEFF_ENV/bin" >&2; exit 1; }
test -s "$ANNOVAR_BIN" || { echo "MISSING ANNOVAR table_annovar.pl: $ANNOVAR_BIN" >&2; exit 1; }
BCFTOOLS="${BCFTOOLS:-$(command -v bcftools || true)}"
if [ -z "$BCFTOOLS" ]; then
  for candidate in /data1/users/siyangming/miniforge3/envs/bcftools/bin/bcftools; do
    if [ -x "$candidate" ]; then BCFTOOLS="$candidate"; break; fi
  done
fi
test -x "$BCFTOOLS" || { echo "MISSING bcftools; set BCFTOOLS" >&2; exit 1; }
echo "variantAnnotation environment OK (bcftools=$BCFTOOLS)"

# Optional eQTL compute check (informational; extraction fallback still works).
EQTL_R_LIB="${EQTL_R_LIB:-$BASE/work/Rlib}"
RSCRIPT="${RSCRIPT:-$(command -v Rscript || true)}"
if [ -z "$RSCRIPT" ]; then
  for candidate in \
    /data1/users/siyangming/miniforge3/envs/R/bin/Rscript \
    /data1/users/siyangming/miniforge3/envs/R_data/bin/Rscript \
    /opt/homebrew/bin/Rscript; do
    if [ -x "$candidate" ]; then RSCRIPT="$candidate"; break; fi
  done
fi
if [ -n "$RSCRIPT" ] && R_LIBS_USER="$EQTL_R_LIB" "$RSCRIPT" -e \
  'quit(status=if (requireNamespace("MatrixEQTL", quietly=TRUE)) 0 else 1)' >/dev/null 2>&1; then
  echo "eQTL compute ready (Rscript=$RSCRIPT, MatrixEQTL in $EQTL_R_LIB)"
else
  echo "eQTL compute not ready: Rscript/MatrixEQTL missing; use extract-eqtl fallback or install MatrixEQTL into $EQTL_R_LIB"
fi
