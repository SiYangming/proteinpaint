#!/bin/bash
# Full pipeline: input VCF -> native VEP/SnpEff/ANNOVAR -> PlantOmicsBrowser BCF.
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
  all)
    bash "$SCRIPT_DIR/00_check_env.sh"
    bash "$SCRIPT_DIR/01_run_vep_ricevarmap.sh"
    bash "$SCRIPT_DIR/02_run_snpeff_ricevarmap.sh"
    bash "$SCRIPT_DIR/03_run_annovar_ricevarmap.sh"
    python3 "$SCRIPT_DIR/04_merge_annotation_fields.py"
    ;;
  *) echo "usage: bash run_pipeline.sh {check|vep|snpeff|annovar|convert|all}" >&2; exit 1 ;;
esac
