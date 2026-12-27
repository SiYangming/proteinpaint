#!/bin/bash
# Step 5 (compute mode): prepare RiceVarMap-subset inputs and calculate eQTL
# effect sizes (beta, t-stat, p-value, FDR) with MatrixEQTL modelLINEAR.
# Native MatrixEQTL cis/trans results are written to output/native/eqtl/.
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BASE="${RICEVARMAP_BASE:-/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1}"
PYTHON="${PYTHON:-$(command -v python3 || true)}"
if [ -z "$PYTHON" ]; then
  echo "MISSING python3" >&2
  exit 1
fi
EQTL_OUT="${EQTL_OUT:-$BASE/output/native/eqtl}"
EQTL_INPUT_DIR="${EQTL_INPUT_DIR:-$BASE/work/eqtl/input}"
EQTL_R_LIB="${EQTL_R_LIB:-$BASE/work/Rlib}"
LOG_DIR="$BASE/logs"
mkdir -p "$EQTL_OUT" "$LOG_DIR" "$EQTL_R_LIB"

# Resolve Rscript. Prefer explicit RSCRIPT, then PATH, then common conda R envs.
if [ -z "${RSCRIPT:-}" ]; then
  RSCRIPT="$(command -v Rscript || true)"
fi
if [ -z "$RSCRIPT" ]; then
  for candidate in \
    /data1/users/siyangming/miniforge3/envs/R/bin/Rscript \
    /data1/users/siyangming/miniforge3/envs/R_data/bin/Rscript \
    /opt/homebrew/bin/Rscript; do
    if [ -x "$candidate" ]; then RSCRIPT="$candidate"; break; fi
  done
fi
if [ -z "$RSCRIPT" ]; then
  echo "MISSING Rscript; set RSCRIPT to an R environment with MatrixEQTL" >&2
  exit 1
fi

# Make the project-local MatrixEQTL library available without touching the
# shared conda environment.
export R_LIBS_USER="$EQTL_R_LIB${R_LIBS_USER:+:$R_LIBS_USER}"
if ! "$RSCRIPT" -e 'quit(status=if (requireNamespace("MatrixEQTL", quietly=TRUE)) 0 else 1)' >/dev/null 2>&1; then
  echo "MatrixEQTL R package is not installed for $RSCRIPT (R_LIBS_USER=$R_LIBS_USER)" >&2
  echo "Install it from the local source, e.g.:" >&2
  echo "  mkdir -p $EQTL_R_LIB && R CMD INSTALL -l $EQTL_R_LIB /path/to/eQTL/MatrixEQTL" >&2
  echo "or use 05b_extract_eqtl_effects.py to extract existing MatrixEQTL results." >&2
  exit 1
fi

# Resolve input files. If any matrix/location input is not supplied, prepare a
# RiceVarMap-subset from config/eqtl_reference.tsv (or env overrides).
SNP_FILE="${EQTL_SNP_FILE:-}"
EXP_FILE="${EQTL_EXP_FILE:-}"
COV_FILE="${EQTL_COV_FILE:-}"
SNPS_LOC="${EQTL_SNP_LOC:-}"
GENE_LOC="${EQTL_GENE_LOC:-}"
if [ -z "$SNP_FILE" ] || [ -z "$EXP_FILE" ] || [ -z "$SNPS_LOC" ] || [ -z "$GENE_LOC" ]; then
  if [ "${EQTL_AUTO_PREPARE:-1}" = "0" ]; then
    echo "Set EQTL_SNP_FILE, EQTL_EXP_FILE, EQTL_SNP_LOC, EQTL_GENE_LOC (and optional EQTL_COV_FILE)" >&2
    exit 2
  fi
  echo "Preparing RiceVarMap-subset eQTL inputs via 05a_prepare_eqtl_inputs.py ..." >&2
  RICEVARMAP_BASE="$BASE" EQTL_INPUT_DIR="$EQTL_INPUT_DIR" "$PYTHON" "$SCRIPT_DIR/05a_prepare_eqtl_inputs.py"
  SNP_FILE="${EQTL_SNP_FILE:-$EQTL_INPUT_DIR/ricevarmap_genotype.tsv}"
  EXP_FILE="${EQTL_EXP_FILE:-$EQTL_INPUT_DIR/ricevarmap_expression.tsv}"
  SNPS_LOC="${EQTL_SNP_LOC:-$EQTL_INPUT_DIR/ricevarmap_snpsloc.tsv}"
  GENE_LOC="${EQTL_GENE_LOC:-$EQTL_INPUT_DIR/ricevarmap_geneloc.tsv}"
  if [ -z "$COV_FILE" ] && [ -s "$EQTL_INPUT_DIR/ricevarmap_covariates.tsv" ]; then
    COV_FILE="$EQTL_INPUT_DIR/ricevarmap_covariates.tsv"
  fi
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
