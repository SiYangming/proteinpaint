#!/bin/bash
# Full pipeline: input VCF -> native VEP/SnpEff/ANNOVAR -> PlantOmicsBrowser BCF -> eQTL effect annotation.
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BASE="${RICEVARMAP_BASE:-/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1}"
BCFTOOLS="${BCFTOOLS:-/data1/users/siyangming/miniforge3/envs/bcftools/bin/bcftools}"
export RICEVARMAP_BASE="$BASE"
export BCFTOOLS

EQTL_NATIVE_DIR="$BASE/output/native/eqtl"

extract_and_merge_eqtl() {
  local src="$1"
  local out_tsv="$2"
  test -s "$src" || { echo "MISSING native eQTL effect table: $src" >&2; return 1; }
  EQTL_SOURCE_TSV="$src" EQTL_TSV_OUT="$out_tsv" python3 "$SCRIPT_DIR/05b_extract_eqtl_effects.py"
  EQTL_TSV="$out_tsv" python3 "$SCRIPT_DIR/06_merge_eqtl_effects.py"
}

case "${1:-}" in
  check) bash "$SCRIPT_DIR/00_check_env.sh" ;;
  vep) bash "$SCRIPT_DIR/01_run_vep_ricevarmap.sh" ;;
  snpeff) bash "$SCRIPT_DIR/02_run_snpeff_ricevarmap.sh" ;;
  annovar) bash "$SCRIPT_DIR/03_run_annovar_ricevarmap.sh" ;;
  convert) python3 "$SCRIPT_DIR/04_merge_annotation_fields.py" ;;
  prepare-eqtl) python3 "$SCRIPT_DIR/05a_prepare_eqtl_inputs.py" ;;
  eqtl) bash "$SCRIPT_DIR/05_run_eqtl_effect.sh" ;;
  extract-eqtl) python3 "$SCRIPT_DIR/05b_extract_eqtl_effects.py" ;;
  merge-eqtl) python3 "$SCRIPT_DIR/06_merge_eqtl_effects.py" ;;
  all)
    bash "$SCRIPT_DIR/00_check_env.sh"
    bash "$SCRIPT_DIR/01_run_vep_ricevarmap.sh"
    bash "$SCRIPT_DIR/02_run_snpeff_ricevarmap.sh"
    bash "$SCRIPT_DIR/03_run_annovar_ricevarmap.sh"
    python3 "$SCRIPT_DIR/04_merge_annotation_fields.py"
    # eQTL: compute effects from genotype/expression matrices when MatrixEQTL
    # is ready; otherwise fall back to extracting an existing MatrixEQTL result.
    EQTL_MODE="${EQTL_MODE:-auto}"
    case "$EQTL_MODE" in
      compute|auto)
        if bash "$SCRIPT_DIR/05_run_eqtl_effect.sh"; then
          OUT_PREFIX="${EQTL_OUT_PREFIX:-$EQTL_NATIVE_DIR/ricevarmap_eqtl}"
          COMPUTED_SRC="${OUT_PREFIX}_eQTL_cis.txt"
          COMPUTED_TSV="$EQTL_NATIVE_DIR/ricevarmap_matrixeqtl_eqtl_cis.tsv"
          extract_and_merge_eqtl "$COMPUTED_SRC" "$COMPUTED_TSV"
        elif [ "$EQTL_MODE" = "compute" ]; then
          echo "eQTL compute failed (EQTL_MODE=compute)" >&2
          exit 1
        else
          echo "eQTL compute unavailable; falling back to native extraction" >&2
          EQTL_SRC="${EQTL_SOURCE_TSV:-/data1/users/siyangming/PlantOmicsBrowser/rice333/osa_hzau_eQTL_cis.txt.gz}"
          extract_and_merge_eqtl "$EQTL_SRC" "$EQTL_NATIVE_DIR/ricevarmap_hzau333_eqtl_cis.tsv"
        fi
        ;;
      extract)
        EQTL_SRC="${EQTL_SOURCE_TSV:-/data1/users/siyangming/PlantOmicsBrowser/rice333/osa_hzau_eQTL_cis.txt.gz}"
        extract_and_merge_eqtl "$EQTL_SRC" "$EQTL_NATIVE_DIR/ricevarmap_hzau333_eqtl_cis.tsv"
        ;;
      *)
        echo "Invalid EQTL_MODE=$EQTL_MODE (use auto|compute|extract)" >&2
        exit 1
        ;;
    esac
    ;;
  *) echo "usage: bash run_pipeline.sh {check|vep|snpeff|annovar|convert|prepare-eqtl|eqtl|extract-eqtl|merge-eqtl|all}" >&2; exit 1 ;;
esac
