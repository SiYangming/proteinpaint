#!/bin/bash
# Step 5 (compute mode): calculate eQTL effect sizes (beta, t-stat, p-value, FDR) with MatrixEQTL.
# Native MatrixEQTL cis/trans results are written to output/native/eqtl/.
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BASE="${RICEVARMAP_BASE:-/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1}"
EQTL_OUT="${EQTL_OUT:-$BASE/output/native/eqtl}"
LOG_DIR="$BASE/logs"
RSCRIPT="${RSCRIPT:-$(command -v Rscript || true)}"
mkdir -p "$EQTL_OUT" "$LOG_DIR"

if [ -z "$RSCRIPT" ]; then
  echo "MISSING Rscript; set RSCRIPT to an R environment with MatrixEQTL" >&2
  exit 1
fi
if ! "$RSCRIPT" -e 'quit(status=if (requireNamespace("MatrixEQTL", quietly=TRUE)) 0 else 1)' >/dev/null 2>&1; then
  echo "MatrixEQTL R package is not installed in $RSCRIPT" >&2
  echo "Install it or use 05b_extract_eqtl_effects.py to extract native MatrixEQTL effect results." >&2
  exit 1
fi

SNP_FILE="${EQTL_SNP_FILE:-}"
EXP_FILE="${EQTL_EXP_FILE:-}"
COV_FILE="${EQTL_COV_FILE:-}"
SNPS_LOC="${EQTL_SNP_LOC:-}"
GENE_LOC="${EQTL_GENE_LOC:-}"
if [ -z "$SNP_FILE" ] || [ -z "$EXP_FILE" ] || [ -z "$SNPS_LOC" ] || [ -z "$GENE_LOC" ]; then
  echo "Set EQTL_SNP_FILE, EQTL_EXP_FILE, EQTL_SNP_LOC, EQTL_GENE_LOC (and optional EQTL_COV_FILE)" >&2
  exit 2
fi
for f in "$SNP_FILE" "$EXP_FILE" "$SNPS_LOC" "$GENE_LOC"; do
  test -s "$f" || { echo "MISSING eQTL input: $f" >&2; exit 1; }
done
if [ -n "$COV_FILE" ]; then test -s "$COV_FILE" || { echo "MISSING covariates: $COV_FILE" >&2; exit 1; }; fi

OUT_PREFIX="${EQTL_OUT_PREFIX:-$EQTL_OUT/ricevarmap_eqtl}"
CIS_P="${EQTL_CIS_P:-1e-4}"
TRANS_P="${EQTL_TRANS_P:-1e-6}"
CIS_DIST="${EQTL_CIS_DIST:-1000000}"
MODEL="${EQTL_MODEL:-linear}"
SLICE_SIZE="${EQTL_SLICE_SIZE:-3000}"
THREADS="${EQTL_THREADS:-auto}"

ARGS=(
  --SNP-file "$SNP_FILE"
  --exp-file "$EXP_FILE"
  --snps-loc "$SNPS_LOC"
  --gene-loc "$GENE_LOC"
  --output-prefix "$OUT_PREFIX"
  --cis-p "$CIS_P"
  --trans-p "$TRANS_P"
  --cis-dist "$CIS_DIST"
  --model "$MODEL"
  --slice-size "$SLICE_SIZE"
  --threads "$THREADS"
)
if [ -n "$COV_FILE" ]; then
  ARGS+=(--covariates-file "$COV_FILE")
fi

"$RSCRIPT" "$SCRIPT_DIR/05_run_matrixeqtl.R" "${ARGS[@]}" \
  > "$LOG_DIR/ricevarmap_eqtl.stdout.log" \
  2> "$LOG_DIR/ricevarmap_eqtl.stderr.log"

echo "eQTL native cis output: ${OUT_PREFIX}_eQTL_cis.txt"
echo "eQTL native trans output: ${OUT_PREFIX}_eQTL_trans.txt"
