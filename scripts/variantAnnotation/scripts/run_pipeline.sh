#!/bin/bash
# Full pipeline: input VCF -> native VEP/SnpEff/ANNOVAR -> PlantOmicsBrowser BCF -> eQTL effect annotation.
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
BASE="${RICEVARMAP_BASE:-/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1}"
BCFTOOLS="${BCFTOOLS:-/data1/users/siyangming/miniforge3/envs/bcftools/bin/bcftools}"
export RICEVARMAP_BASE="$BASE"
export BCFTOOLS

case "${1:-}" in
  check) bash "$SCRIPT_DIR/00_check_env.sh" ;;
  vep) bash "$SCRIPT_DIR/01_run_vep_ricevarmap.sh" ;;
  snpeff) bash "$SCRIPT_DIR/02_run_snpeff_ricevarmap.sh" ;;
  annovar) bash "$SCRIPT_DIR/03_run_annovar_ricevarmap.sh" ;;
  convert) python3 "$SCRIPT_DIR/04_merge_annotation_fields.py" ;;
  eqtl) bash "$SCRIPT_DIR/05_run_eqtl_effect.sh" ;;
  extract-eqtl) python3 "$SCRIPT_DIR/05b_extract_eqtl_effects.py" ;;
  merge-eqtl) python3 "$SCRIPT_DIR/06_merge_eqtl_effects.py" ;;
  all)
    bash "$SCRIPT_DIR/00_check_env.sh"
    bash "$SCRIPT_DIR/01_run_vep_ricevarmap.sh"
    bash "$SCRIPT_DIR/02_run_snpeff_ricevarmap.sh"
    bash "$SCRIPT_DIR/03_run_annovar_ricevarmap.sh"
    python3 "$SCRIPT_DIR/04_merge_annotation_fields.py"
    EQTL_SRC="${EQTL_SOURCE_TSV:-/data1/users/siyangming/PlantOmicsBrowser/rice333/osa_hzau_eQTL_cis.txt.gz}"
    if [ -s "$EQTL_SRC" ]; then
      python3 "$SCRIPT_DIR/05b_extract_eqtl_effects.py"
      python3 "$SCRIPT_DIR/06_merge_eqtl_effects.py"
    else
      echo "Skipping eQTL effects: native source not found: $EQTL_SRC" >&2
    fi
    ;;
  *) echo "usage: bash run_pipeline.sh {check|vep|snpeff|annovar|convert|eqtl|extract-eqtl|merge-eqtl|all}" >&2; exit 1 ;;
esac
