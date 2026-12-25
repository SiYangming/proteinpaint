#!/bin/bash
set -u
B=/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1
SRC=$(ls /data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/9311_HHZ_350_annotated.vcf.gz*)
BGZIP=/data1/users/siyangming/miniforge3/pkgs/htslib-1.23.1-h633afcb_0/bin/bgzip
TABIX=/data1/users/siyangming/miniforge3/pkgs/htslib-1.23.1-h633afcb_0/bin/tabix
export LD_LIBRARY_PATH=/data1/users/siyangming/miniforge3/lib:${LD_LIBRARY_PATH:-}
OUT=$B/input/chr1_sites.vcf.gz
LOG=$B/logs/extract_chr1.log
cd "$B"
{
  echo "START $(date -Is)"
  echo "SRC=$SRC"
  /usr/bin/time -v bash -c '
    zcat "'"$SRC"'" | awk -F"\t" -v OFS="\t" '\''
      /^##/ {
        if ($0 ~ /^##contig=<ID=Chr/) gsub("ID=Chr","ID=chr",$0)
        print; next
      }
      /^#CHROM/ {
        line=$1; for(i=2;i<=8;i++) line=line OFS $i; print line; next
      }
      !/^#/ {
        if ($1=="Chr1") {
          seen=1; $1="chr1";
          line=$1; for(i=2;i<=8;i++) line=line OFS $i; print line
        } else if (seen) exit
      }
    '\'' | "'"$BGZIP"'" -c > "'"$OUT"'"
  '
  echo "END $(date -Is)"
  echo "SIZE_BYTES=$(stat -c %s "$OUT")"
  echo "MD5=$(md5sum "$OUT" | awk "{print \$1}")"
  "$TABIX" -f -p vcf "$OUT"
  echo "TABIX_CONTIGS=$("$TABIX" -l "$OUT" | tr "\n" ",")"
  echo "RECORDS=$(zcat "$OUT" | grep -vc "^#")"
} > "$LOG" 2>&1
cat "$LOG"
