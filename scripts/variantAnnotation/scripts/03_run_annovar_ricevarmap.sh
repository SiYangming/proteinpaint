#!/bin/bash
set -euo pipefail
BASE=/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1
cd "$BASE"
mkdir -p "$BASE/logs" "$BASE/output" "$BASE/work/annovar_db_chr1_2"
if [ ! -s "$BASE/work/annovar_db_chr1_2/OsIRGSP1058_refGene.txt" ] || [ ! -s "$BASE/work/annovar_db_chr1_2/OsIRGSP1058_refGeneMrna.fa" ]; then
  python3 "$BASE/scripts/build_annovar_refgene_chr1_2.py"
fi
/usr/bin/time -v -o "$BASE/logs/ricevarmap_annovar.time.log" \
  perl "$BASE/work/annovar/table_annovar.pl" \
  "$BASE/input/ricevarmap/ricevarmap.vcf" \
  "$BASE/work/annovar_db_chr1_2" \
  -buildver OsIRGSP1058 \
  -protocol refGene \
  -operation g \
  -vcfinput \
  -nastring . \
  -polish \
  -outfile "$BASE/output/ricevarmap_annovar" \
  > "$BASE/logs/ricevarmap_annovar.stdout.log" \
  2> "$BASE/logs/ricevarmap_annovar.stderr.log"
echo "ANNOVAR output: $BASE/output/ricevarmap_annovar.OsIRGSP1058_multianno.txt"
