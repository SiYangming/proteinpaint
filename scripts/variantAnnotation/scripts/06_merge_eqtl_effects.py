#!/usr/bin/env python3
"""Merge native eQTL effect rows into the PlantOmicsBrowser RiceVarMap VCF/BCF.

Native input columns: SNP, gene, beta, t-stat, p-value, optional FDR.
For each RiceVarMap variant, all native cis-eQTL pairs are retained in aligned
pipe-separated ALL fields, and the most significant pair (minimum p-value) is
summarized into EQTL_GENE / EQTL_BETA / EQTL_TSTAT / EQTL_PVALUE / EQTL_DIRECTION.
"""

import collections
import gzip
import json
import os
import shutil
import subprocess
import sys

BASE = os.environ.get("RICEVARMAP_BASE", "/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1")
IN_VCF = os.environ.get(
    "RICEVARMAP_IN_VCF", os.path.join(BASE, "output/plantomicsbrowser/ricevarmap.OsIRGSP1058.annotated.vcf")
)
OUT_VCF = os.environ.get(
    "RICEVARMAP_OUT_VCF", os.path.join(BASE, "output/plantomicsbrowser/ricevarmap.OsIRGSP1058.annotated.vcf")
)
OUT_BCF = os.environ.get(
    "RICEVARMAP_OUT_BCF", os.path.join(BASE, "output/plantomicsbrowser/ricevarmap.OsIRGSP1058.bcf.gz")
)
EQTL_TSV = os.environ.get(
    "EQTL_TSV", os.path.join(BASE, "output/native/eqtl/ricevarmap_hzau333_eqtl_cis.tsv")
)
FIELD_TSV = os.environ.get(
    "RICEVARMAP_FIELD_TSV", os.path.join(BASE, "output/plantomicsbrowser/ricevarmap.OsIRGSP1058.info_fields.tsv")
)
STATS_JSON = os.environ.get(
    "RICEVARMAP_STATS_JSON", os.path.join(BASE, "work/annotation_stats/annotation_stats.json")
)
BCFTOOLS = os.environ.get("BCFTOOLS") or shutil.which("bcftools")
if not BCFTOOLS:
    for candidate in ["/data1/users/siyangming/miniforge3/envs/bcftools/bin/bcftools"]:
        if os.path.exists(candidate):
            BCFTOOLS = candidate
            break
if not BCFTOOLS:
    raise SystemExit("bcftools not found; set BCFTOOLS")

EQTL_FIELDS = [
    ("EQTL_GENE", "Strongest cis-eQTL target gene (minimum p-value)"),
    ("EQTL_BETA", "Regression effect size (beta) of strongest cis-eQTL pair"),
    ("EQTL_TSTAT", "t-statistic of strongest cis-eQTL pair"),
    ("EQTL_PVALUE", "p-value of strongest cis-eQTL pair"),
    ("EQTL_FDR", "FDR of strongest cis-eQTL pair when available"),
    ("EQTL_DIRECTION", "Effect direction of strongest cis-eQTL pair (positive/negative/zero)"),
    ("EQTL_PAIR_COUNT", "Number of native cis-eQTL pairs for this variant"),
    ("EQTL_ALL_GENES", "All cis-eQTL target genes, pipe-separated, ordered by p-value"),
    ("EQTL_ALL_BETAS", "All cis-eQTL betas, aligned with EQTL_ALL_GENES"),
    ("EQTL_ALL_TSTATS", "All cis-eQTL t-statistics, aligned with EQTL_ALL_GENES"),
    ("EQTL_ALL_PVALUES", "All cis-eQTL p-values, aligned with EQTL_ALL_GENES"),
    ("EQTL_ALL_FDRS", "All cis-eQTL FDRs, aligned with EQTL_ALL_GENES when available"),
]
EQTL_KEYS = {k for k, _ in EQTL_FIELDS}


def sanitize(val):
    return str(val).strip().replace(";", "|").replace(",", "|").replace("\t", " ").replace("\n", " ")


def open_text(path):
    if path.endswith(".gz"):
        return gzip.open(path, "rt")
    return open(path)


# Load native eQTL effect TSV
by_snp = collections.defaultdict(list)
with open_text(EQTL_TSV) as fh:
    header = fh.readline().rstrip("\n").split("\t")
    lower = {h.lower(): i for i, h in enumerate(header)}
    def col(*names):
        for name in names:
            if name.lower() in lower:
                return lower[name.lower()]
        return None
    i_snp = col("SNP", "snp", "variant", "variant_id")
    i_gene = col("gene", "gene_id", "Gene")
    i_beta = col("beta", "effect", "slope")
    i_t = col("t-stat", "t_stat", "tstat", "T-stat")
    i_p = col("p-value", "p_value", "pvalue", "P-value")
    i_fdr = col("FDR", "fdr", "q-value", "qvalue")
    if i_snp is None or i_gene is None or i_beta is None or i_p is None:
        raise SystemExit(f"eQTL TSV must contain SNP/gene/beta/p-value columns; got {header}")
    for line in fh:
        a = line.rstrip("\n").split("\t")
        if len(a) <= max(i_snp, i_gene, i_beta, i_p):
            continue
        snp = a[i_snp]
        try:
            p = float(a[i_p])
        except ValueError:
            p = float("nan")
        try:
            t = float(a[i_t]) if i_t is not None and str(a[i_t]) else float("nan")
        except ValueError:
            t = float("nan")
        try:
            beta = float(a[i_beta])
        except ValueError:
            beta = 0.0
        fdr = a[i_fdr] if i_fdr is not None and i_fdr < len(a) else ""
        by_snp[snp].append({
            "gene": sanitize(a[i_gene]),
            "beta_str": sanitize(a[i_beta]),
            "beta": beta,
            "t_str": sanitize(a[i_t]) if i_t is not None else "",
            "t": t,
            "p_str": sanitize(a[i_p]),
            "p": p,
            "fdr_str": sanitize(fdr) if fdr else "",
        })

if not by_snp:
    raise SystemExit(f"No eQTL effect rows loaded from {EQTL_TSV}")

# Read input VCF (accept plain VCF or BCF)
if IN_VCF.endswith((".bcf", ".bcf.gz")):
    proc = subprocess.run([BCFTOOLS, "view", "-Ov", IN_VCF], capture_output=True, text=True, check=True)
    vcf_lines = proc.stdout.splitlines()
else:
    with open(IN_VCF) as fh:
        vcf_lines = [l.rstrip("\n") for l in fh]

header_lines = []
records = []
for line in vcf_lines:
    if line.startswith("#"):
        if line.startswith("##INFO=<ID=EQTL_"):
            continue
        header_lines.append(line)
    else:
        records.append(line)

chrom_line_idx = next((i for i, l in enumerate(header_lines) if l.startswith("#CHROM")), None)
if chrom_line_idx is None:
    raise SystemExit("Input VCF has no #CHROM line")

new_headers = [
    f'##INFO=<ID={key},Number=1,Type=String,Description="{desc}">' for key, desc in EQTL_FIELDS
]
header_lines = header_lines[:chrom_line_idx] + new_headers + header_lines[chrom_line_idx:]

matched_variants = 0
matched_pairs = 0
genes = set()
tmp_vcf = OUT_VCF + ".tmp.eqtl"
with open(tmp_vcf, "w") as out:
    out.write("\n".join(header_lines) + "\n")
    for line in records:
        a = line.split("\t")
        if len(a) < 8:
            continue
        vid = a[2]
        info = a[7]
        base_items = []
        if info and info != ".":
            for item in info.split(";"):
                if not item:
                    continue
                key = item.split("=", 1)[0]
                if key in EQTL_KEYS:
                    continue
                base_items.append(item)
        rows = by_snp.get(vid, [])
        add = []
        if rows:
            rows = sorted(rows, key=lambda r: (r["p"] if r["p"] == r["p"] else 9e99, -(abs(r["t"]) if r["t"] == r["t"] else -1)))
            top = rows[0]
            matched_variants += 1
            matched_pairs += len(rows)
            for r in rows:
                genes.add(r["gene"])
            direction = "positive" if top["beta"] > 0 else ("negative" if top["beta"] < 0 else "zero")
            add = [
                "EQTL_GENE=" + top["gene"],
                "EQTL_BETA=" + top["beta_str"],
                "EQTL_TSTAT=" + top["t_str"],
                "EQTL_PVALUE=" + top["p_str"],
                "EQTL_DIRECTION=" + direction,
                "EQTL_PAIR_COUNT=" + str(len(rows)),
                "EQTL_ALL_GENES=" + "|".join(r["gene"] for r in rows),
                "EQTL_ALL_BETAS=" + "|".join(r["beta_str"] for r in rows),
                "EQTL_ALL_TSTATS=" + "|".join(r["t_str"] for r in rows),
                "EQTL_ALL_PVALUES=" + "|".join(r["p_str"] for r in rows),
            ]
            if top["fdr_str"]:
                add.insert(4, "EQTL_FDR=" + top["fdr_str"])
            if any(r["fdr_str"] for r in rows):
                add.append("EQTL_ALL_FDRS=" + "|".join(r["fdr_str"] for r in rows))
        a[7] = ";".join(base_items + add)
        out.write("\t".join(a) + "\n")

os.makedirs(os.path.dirname(OUT_VCF), exist_ok=True)
os.makedirs(os.path.dirname(OUT_BCF), exist_ok=True)
os.replace(tmp_vcf, OUT_VCF)
subprocess.run([BCFTOOLS, "view", "-Ob", "-o", OUT_BCF, OUT_VCF], check=True)
subprocess.run([BCFTOOLS, "index", "-f", "-c", OUT_BCF], check=True)

# Update field dictionary (append eQTL fields if not already present)
existing = set()
if os.path.exists(FIELD_TSV):
    with open(FIELD_TSV) as fh:
        for line in fh:
            if line.startswith("eQTL\t"):
                continue
            existing.add(line)
with open(FIELD_TSV, "w") as fh:
    for line in sorted(existing):
        fh.write(line)
    for key, desc in EQTL_FIELDS:
        fh.write(f"eQTL\t{key}\tMatrixEQTL cis-eQTL output ({key})\t{desc}\n")

# Update stats JSON
stats = {}
if os.path.exists(STATS_JSON):
    try:
        stats = json.load(open(STATS_JSON))
    except Exception:
        stats = {}
stats["eqtl"] = {
    "native_tsv": EQTL_TSV,
    "variants_with_eqtl": matched_variants,
    "eqtl_pairs": matched_pairs,
    "eqtl_genes": len(genes),
    "effect_definition": "beta = linear-model expression effect per genotype dosage from native MatrixEQTL output",
    "strongest_pair_rule": "minimum p-value per variant, then larger |t-stat|",
}
with open(STATS_JSON, "w") as fh:
    json.dump(stats, fh, indent=2, ensure_ascii=False)
    fh.write("\n")

print(
    f"Merged eQTL effects into {matched_variants} variants ({matched_pairs} pairs / {len(genes)} genes) -> {OUT_BCF}",
    file=sys.stderr,
)
