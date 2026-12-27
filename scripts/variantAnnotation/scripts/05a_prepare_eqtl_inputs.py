#!/usr/bin/env python3
"""Prepare RiceVarMap genotype/expression inputs for MatrixEQTL effect calculation.

Reads the native HZAU 333 genotype/expression matrices, subsets genotype rows to
the RiceVarMap variant IDs, aligns sample columns (native genotype prefixes
samples with "0_", while the expression matrix does not), and writes compact
MatrixEQTL input files:
  - ricevarmap_genotype.tsv      (RiceVarMap SNPs x expression samples)
  - ricevarmap_expression.tsv    (genes x the same expression samples)
  - ricevarmap_snpsloc.tsv       (snp, chr, pos)
  - ricevarmap_geneloc.tsv       (geneid, chr, left, right)
  - ricevarmap_covariates.tsv    (optional, aligned to the same samples)

Paths default to config/eqtl_reference.tsv and can be overridden with
EQTL_SNP_FILE / EQTL_EXP_FILE / EQTL_SNP_LOC / EQTL_GENE_LOC / EQTL_COV_FILE.
"""

import csv
import json
import os
import re
import sys

BASE = os.environ.get(
    "RICEVARMAP_BASE",
    "/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1",
)
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
CONFIG = os.environ.get(
    "EQTL_CONFIG", os.path.join(SCRIPT_DIR, "..", "config", "eqtl_reference.tsv")
)
DATASET = os.environ.get("EQTL_DATASET", "rice333_HZAU333")
INPUT_VCF = os.environ.get(
    "RICEVARMAP_VCF", os.path.join(BASE, "input/ricevarmap/ricevarmap.vcf")
)
OUT_DIR = os.environ.get("EQTL_INPUT_DIR", os.path.join(BASE, "work/eqtl/input"))
STATS_JSON = os.environ.get(
    "EQTL_PREPARE_STATS",
    os.path.join(BASE, "work/annotation_stats/eqtl_input_stats.json"),
)


def config_row(path, dataset):
    if not os.path.exists(path):
        raise SystemExit(f"eQTL config not found: {path}")
    with open(path, newline="") as fh:
        rows = list(csv.DictReader(fh, delimiter="\t"))
    for row in rows:
        if row.get("dataset") == dataset:
            return row
    if len(rows) == 1:
        return rows[0]
    raise SystemExit(f"Dataset {dataset!r} not found in {path}")


cfg = config_row(CONFIG, DATASET)
GENOTYPE_FILE = os.environ.get("EQTL_SNP_FILE") or cfg.get("genotype_matrix", "")
EXPRESSION_FILE = os.environ.get("EQTL_EXP_FILE") or cfg.get("expression_matrix", "")
SNP_LOC_FILE = os.environ.get("EQTL_SNP_LOC") or cfg.get("snps_location", "")
GENE_LOC_FILE = os.environ.get("EQTL_GENE_LOC") or cfg.get("genes_location", "")
COV_FILE = os.environ.get("EQTL_COV_FILE") or cfg.get("covariates", "")

for label, path in [
    ("genotype_matrix", GENOTYPE_FILE),
    ("expression_matrix", EXPRESSION_FILE),
    ("snps_location", SNP_LOC_FILE),
    ("genes_location", GENE_LOC_FILE),
    ("input VCF", INPUT_VCF),
]:
    if not path or not os.path.exists(path):
        raise SystemExit(f"MISSING eQTL input {label}: {path!r}")

os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(os.path.dirname(STATS_JSON), exist_ok=True)

OUT_GENOTYPE = os.path.join(OUT_DIR, "ricevarmap_genotype.tsv")
OUT_EXPRESSION = os.path.join(OUT_DIR, "ricevarmap_expression.tsv")
OUT_SNPS_LOC = os.path.join(OUT_DIR, "ricevarmap_snpsloc.tsv")
OUT_GENE_LOC = os.path.join(OUT_DIR, "ricevarmap_geneloc.tsv")
OUT_COV = os.path.join(OUT_DIR, "ricevarmap_covariates.tsv")


def canon_sample(sample):
    """Normalize native sample IDs such as 0_C003 -> C003."""
    return re.sub(r"^\d+_", "", sample.strip())


def norm_chr(value):
    v = value.strip().lower()
    if v.startswith("chr"):
        suffix = v[3:]
        if suffix.isdigit():
            return "chr" + str(int(suffix))
        return v
    if v.isdigit():
        return "chr" + str(int(v))
    return v


def strip_bom(value):
    return value.lstrip("\ufeff")


# RiceVarMap variant IDs from the input VCF
vcf_ids = set()
with open(INPUT_VCF) as fh:
    for line in fh:
        if line.startswith("#"):
            continue
        a = line.rstrip("\n").split("\t")
        if len(a) > 2 and a[2] and a[2] != ".":
            vcf_ids.add(a[2])
if not vcf_ids:
    raise SystemExit(f"No variant IDs found in {INPUT_VCF}")

# Gene locations first, so expression can be limited to located genes.
# Native MSU7 geneloc.txt has no header: gene, chromosome, start, end.
gene_loc = {}
gene_loc_duplicates = 0
with open(GENE_LOC_FILE) as fh:
    first = True
    for line in fh:
        if not line.strip():
            continue
        a = line.rstrip("\n").split("\t")
        if first:
            first = False
            if a and a[0].strip().lower() in {"gene", "geneid", "gene_id"}:
                continue
        if len(a) < 4:
            continue
        gene = strip_bom(a[0].strip())
        chrom = norm_chr(a[1])
        try:
            left = int(a[2])
            right = int(a[3])
        except ValueError:
            continue
        if gene in gene_loc:
            gene_loc_duplicates += 1
            continue
        gene_loc[gene] = (chrom, left, right)

# Expression matrix: first column is geneid, remaining columns are samples.
with open(EXPRESSION_FILE) as fh:
    exp_header = fh.readline().rstrip("\n").split("\t")
exp_samples = [strip_bom(s).strip() for s in exp_header[1:]]
if not exp_samples:
    raise SystemExit(f"No sample columns in expression matrix: {EXPRESSION_FILE}")

# Genotype matrix: first column is id, remaining columns are samples.
# Align genotype sample columns to expression sample order. Native genotype
# headers use 0_C003 while the expression matrix uses C003.
with open(GENOTYPE_FILE) as fh:
    geno_header = fh.readline().rstrip("\n").split("\t")
geno_samples = [strip_bom(s).strip() for s in geno_header[1:]]
if not geno_samples:
    raise SystemExit(f"No sample columns in genotype matrix: {GENOTYPE_FILE}")

exact_index = {s: i for i, s in enumerate(geno_samples)}
canon_index = {}
for i, s in enumerate(geno_samples):
    canon_index.setdefault(canon_sample(s), i)

geno_cols = []
alignment = {"exact": 0, "normalized": 0}
missing_samples = []
for s in exp_samples:
    if s in exact_index:
        geno_cols.append(exact_index[s])
        alignment["exact"] += 1
        continue
    key = canon_sample(s)
    if key in canon_index:
        geno_cols.append(canon_index[key])
        alignment["normalized"] += 1
        continue
    missing_samples.append(s)
if missing_samples:
    raise SystemExit(
        "Expression samples missing from genotype matrix: "
        + ",".join(missing_samples[:10])
        + (" ..." if len(missing_samples) > 10 else "")
    )

# Subset genotype rows to RiceVarMap IDs and rewrite sample columns in
# expression order. Only parse the second column when the row is selected.
geno_ids = set()
with open(GENOTYPE_FILE) as src, open(OUT_GENOTYPE, "w") as out:
    src.readline()
    out.write("id\t" + "\t".join(exp_samples) + "\n")
    for line in src:
        if "\t" not in line:
            continue
        vid, rest = line.split("\t", 1)
        vid = strip_bom(vid.strip())
        if vid not in vcf_ids:
            continue
        if vid in geno_ids:
            continue
        vals = rest.rstrip("\n").split("\t")
        if len(vals) < len(geno_samples):
            continue
        out.write(vid + "\t" + "\t".join(vals[i] for i in geno_cols) + "\n")
        geno_ids.add(vid)

if not geno_ids:
    raise SystemExit(
        "No RiceVarMap variant IDs were found in the genotype matrix; "
        "check variant ID namespace (expected vg*)"
    )

# Subset expression rows to genes with a valid location, keeping all samples.
exp_genes = set()
with open(EXPRESSION_FILE) as src, open(OUT_EXPRESSION, "w") as out:
    src.readline()
    out.write("geneid\t" + "\t".join(exp_samples) + "\n")
    for line in src:
        if "\t" not in line:
            continue
        gene, rest = line.split("\t", 1)
        gene = strip_bom(gene.strip())
        if gene not in gene_loc or gene in exp_genes:
            continue
        vals = rest.rstrip("\n").split("\t")
        if len(vals) < len(exp_samples):
            continue
        out.write(gene + "\t" + "\t".join(vals[: len(exp_samples)]) + "\n")
        exp_genes.add(gene)

if not exp_genes:
    raise SystemExit("No expressed genes overlap gene location table")

# Write gene locations for expressed genes in standardized 4-column format.
with open(OUT_GENE_LOC, "w") as out:
    out.write("geneid\tchr\tleft\tright\n")
    for gene in sorted(exp_genes):
        chrom, left, right = gene_loc[gene]
        out.write(f"{gene}\t{chrom}\t{left}\t{right}\n")

# Subset SNP locations to genotyped RiceVarMap variants and normalize chr names.
snp_loc_rows = {}
snp_loc_header = None
with open(SNP_LOC_FILE) as fh:
    for line in fh:
        if not line.strip():
            continue
        a = line.rstrip("\n").split("\t")
        if snp_loc_header is None:
            snp_loc_header = a
            if a and a[0].strip().lower() in {"snp", "snpid", "snps", "id"}:
                continue
        if len(a) < 3:
            continue
        snp = strip_bom(a[0].strip())
        if snp not in geno_ids or snp in snp_loc_rows:
            continue
        try:
            pos = int(a[2])
        except ValueError:
            continue
        snp_loc_rows[snp] = (norm_chr(a[1]), pos)

with open(OUT_SNPS_LOC, "w") as out:
    out.write("snp\tchr\tpos\n")
    for snp in sorted(geno_ids):
        if snp not in snp_loc_rows:
            continue
        chrom, pos = snp_loc_rows[snp]
        out.write(f"{snp}\t{chrom}\t{pos}\n")

if len(snp_loc_rows) < len(geno_ids):
    missing_loc = len(geno_ids) - len(snp_loc_rows)
    print(f"WARN: {missing_loc} RiceVarMap genotype variants lack SNP location", file=sys.stderr)

# Optional covariates: align sample columns to the expression sample order.
cov_rows = 0
cov_note = ""
if COV_FILE and os.path.exists(COV_FILE) and os.path.getsize(COV_FILE) > 0:
    with open(COV_FILE) as fh:
        cov_header = fh.readline().rstrip("\n").split("\t")
    cov_samples = [strip_bom(s).strip() for s in cov_header[1:]]
    cov_exact = {s: i for i, s in enumerate(cov_samples)}
    cov_canon = {}
    for i, s in enumerate(cov_samples):
        cov_canon.setdefault(canon_sample(s), i)
    cov_cols = []
    cov_missing = []
    for s in exp_samples:
        if s in cov_exact:
            cov_cols.append(cov_exact[s])
            continue
        key = canon_sample(s)
        if key in cov_canon:
            cov_cols.append(cov_canon[key])
            continue
        cov_missing.append(s)
    if cov_missing:
        raise SystemExit(
            "Covariate samples missing for expression samples: "
            + ",".join(cov_missing[:10])
        )
    with open(COV_FILE) as src, open(OUT_COV, "w") as out:
        src.readline()
        out.write("id\t" + "\t".join(exp_samples) + "\n")
        for line in src:
            if "\t" not in line:
                continue
            cid, rest = line.split("\t", 1)
            vals = rest.rstrip("\n").split("\t")
            if len(vals) < len(cov_samples):
                continue
            out.write(strip_bom(cid.strip()) + "\t" + "\t".join(vals[i] for i in cov_cols) + "\n")
            cov_rows += 1
else:
    cov_note = "no covariates supplied; MatrixEQTL modelLINEAR run without covariates"

stats = {
    "dataset": DATASET,
    "config": CONFIG,
    "genotype_matrix": GENOTYPE_FILE,
    "expression_matrix": EXPRESSION_FILE,
    "snps_location": SNP_LOC_FILE,
    "genes_location": GENE_LOC_FILE,
    "covariates": COV_FILE or "",
    "input_vcf": INPUT_VCF,
    "input_dir": OUT_DIR,
    "output_genotype": OUT_GENOTYPE,
    "output_expression": OUT_EXPRESSION,
    "output_snpsloc": OUT_SNPS_LOC,
    "output_geneloc": OUT_GENE_LOC,
    "output_covariates": OUT_COV if cov_rows else "",
    "input_vcf_variants": len(vcf_ids),
    "genotype_samples": len(geno_samples),
    "expression_samples": len(exp_samples),
    "genotype_column_alignment": alignment,
    "genotype_variants": len(geno_ids),
    "genotype_variants_missing_in_input_vcf": 0,
    "genotype_variants_missing_location": len(geno_ids) - len(snp_loc_rows),
    "expression_genes": len(exp_genes),
    "gene_location_entries": len(gene_loc),
    "gene_location_duplicates": gene_loc_duplicates,
    "snp_location_rows": len(snp_loc_rows),
    "covariate_rows": cov_rows,
    "covariate_note": cov_note,
    "missing_genotype_policy": "MatrixEQTL default row-mean imputation (NA omitted per row and replaced by row mean)",
}
with open(STATS_JSON, "w") as fh:
    json.dump(stats, fh, indent=2, ensure_ascii=False)
    fh.write("\n")

print(
    f"Prepared eQTL inputs: {len(geno_ids)} RiceVarMap variants x "
    f"{len(exp_samples)} samples, {len(exp_genes)} located genes -> {OUT_DIR}",
    file=sys.stderr,
)
