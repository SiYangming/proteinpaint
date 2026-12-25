#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
case "${1:-}" in
  check) bash 00_check_env.sh ;;
  vep) bash 01_run_vep_ricevarmap.sh ;;
  snpeff) bash 02_run_snpeff_ricevarmap.sh ;;
  annovar) bash 03_run_annovar_ricevarmap.sh ;;
  all)
    bash 00_check_env.sh
    bash 01_run_vep_ricevarmap.sh
    bash 02_run_snpeff_ricevarmap.sh
    bash 03_run_annovar_ricevarmap.sh
    ;;
  *) echo "usage: bash run_pipeline.sh {check|vep|snpeff|annovar|all}" >&2; exit 1 ;;
esac
