#!/usr/bin/env python3
"""Extract native MatrixEQTL cis-eQTL effect rows for RiceVarMap variants.

The HZAU 333 native MatrixEQTL cis output uses the same vg* variant IDs as
RiceVarMap. This step keeps all native effect columns (SNP, gene, beta,
t-stat, p-value[, FDR]) for RiceVarMap variants and writes a compact native
TSV used by 06_merge_eqtl_effects.py.
"""

import gzip
import json
import os
import sys

BASE = os.environ.get("RICEVARMAP_BASE", "/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1")
INPUT_VCF = os.environ.get("RICEVARMAP_VCF", os.path.join(BASE, "input/ricevarmap/ricevarmap.vcf"))
EQTL_SOURCE = os.environ.get(
    "EQTL_SOURCE_TSV",
    "/data1/users/siyangming/PlantOmicsBrowser/rice333/osa_hzau_eQTL_cis.txt.gz",
)
OUT_TSV = os.environ.get(
    "EQTL_TSV_OUT",
    os.path.join(BASE, "output/native/eqtl/ricevarmap_hzau333_eqtl_cis.tsv"),
)
STATS_JSON = os.environ.get(
    "EQTL_EXTRACT_STATS",
    os.path.join(BASE, "work/annotation_stats/eqtl_extract_stats.json"),
)


def open_text(path):
    if path.endswith(".gz"):
        return gzip.open(path, "rt")
    return open(path)


# RiceVarMap variant IDs from the original input VCF
variant_ids = set()
with open(INPUT_VCF) as fh:
    for line in fh:
        if line.startswith("#"):
            continue
        a = line.rstrip("\n").split("\t")
        if len(a) > 2 and a[2] and a[2] != ".":
            variant_ids.add(a[2])
if not variant_ids:
    raise SystemExit("No variant IDs found in input VCF")

os.makedirs(os.path.dirname(OUT_TSV), exist_ok=True)
os.makedirs(os.path.dirname(STATS_JSON), exist_ok=True)

n_rows = 0
matched_snps = set()
genes = set()
header = None
with open_text(EQTL_SOURCE) as src, open(OUT_TSV, "w") as out:
    for line in src:
        if header is None:
            header = line.rstrip("\n").split("\t")
            out.write("\t".join(header) + "\n")
            continue
        a = line.rstrip("\n").split("\t")
        if not a or a[0] not in variant_ids:
            continue
        out.write(line)
        n_rows += 1
        matched_snps.add(a[0])
        if len(a) > 1:
            genes.add(a[1])

    if header and "FDR" not in header and "fdr" not in [h.lower() for h in header]:
        # Keep native columns exactly as provided; FDR is optional for merging.
        pass

stats = {
    "source": EQTL_SOURCE,
    "output_tsv": OUT_TSV,
    "header": header,
    "ricevarmap_variant_ids": len(variant_ids),
    "matched_variants": len(matched_snps),
    "matched_pairs": n_rows,
    "matched_genes": len(genes),
}
with open(STATS_JSON, "w") as fh:
    json.dump(stats, fh, indent=2, ensure_ascii=False)
    fh.write("\n")

print(
    f"Extracted {n_rows} cis-eQTL effect rows for {len(matched_snps)} RiceVarMap variants "
    f"({len(genes)} genes) -> {OUT_TSV}",
    file=sys.stderr,
)
