#!/usr/bin/env python3
"""Convert native VEP + SnpEff + ANNOVAR annotations into a PlantOmicsBrowser BCF.

Inputs (native annotation results):
  - VEP VCF:     output/native/vep/ricevarmap_vep.vcf
  - SnpEff VCF:  output/native/snpeff/ricevarmap_snpeff.vcf
  - ANNOVAR txt: output/native/annovar/ricevarmap_annovar.*_multianno.txt
  - original VCF: input/ricevarmap/ricevarmap.vcf (contig header + IDs)

Outputs:
  - output/plantomicsbrowser/ricevarmap.OsIRGSP1058.annotated.vcf
  - output/plantomicsbrowser/ricevarmap.OsIRGSP1058.bcf.gz (+ .csi)
  - output/plantomicsbrowser/ricevarmap.OsIRGSP1058.info_fields.tsv
  - work/annotation_stats/annotation_stats.json

Every native annotation is retained in the output:
  - VEP: raw `CSQ` preserved, every CSQ field summarized as VEP_* INFO fields
  - SnpEff: raw `ANN`/`LOF`/`NMD` preserved, all 16 ANN fields summarized as SNPEFF_* fields
  - ANNOVAR: all refGene annotation columns summarized as ANNOVAR_* fields
"""

import collections
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.parse

BASE = os.environ.get("RICEVARMAP_BASE", "/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1")
INPUT_VCF = os.environ.get("RICEVARMAP_VCF", os.path.join(BASE, "input/ricevarmap/ricevarmap.vcf"))
VEP_VCF = os.environ.get("RICEVARMAP_VEP_VCF", os.path.join(BASE, "output/native/vep/ricevarmap_vep.vcf"))
SNPEFF_VCF = os.environ.get("RICEVARMAP_SNPEFF_VCF", os.path.join(BASE, "output/native/snpeff/ricevarmap_snpeff.vcf"))
ANNOVAR_TXT = os.environ.get(
    "RICEVARMAP_ANNOVAR_TXT",
    os.path.join(BASE, "output/native/annovar/ricevarmap_annovar.OsIRGSP1058_multianno.txt"),
)
OUT_VCF = os.environ.get(
    "RICEVARMAP_OUT_VCF", os.path.join(BASE, "output/plantomicsbrowser/ricevarmap.OsIRGSP1058.annotated.vcf")
)
OUT_BCF = os.environ.get(
    "RICEVARMAP_OUT_BCF", os.path.join(BASE, "output/plantomicsbrowser/ricevarmap.OsIRGSP1058.bcf.gz")
)
FIELD_TSV = os.environ.get(
    "RICEVARMAP_FIELD_TSV", os.path.join(BASE, "output/plantomicsbrowser/ricevarmap.OsIRGSP1058.info_fields.tsv")
)
STATS_JSON = os.environ.get(
    "RICEVARMAP_STATS_JSON", os.path.join(BASE, "work/annotation_stats/annotation_stats.json")
)
BCFTOOLS = os.environ.get("BCFTOOLS") or shutil.which("bcftools")
if not BCFTOOLS:
    default_bcftools = "/data1/users/siyangming/miniforge3/envs/bcftools/bin/bcftools"
    if os.path.exists(default_bcftools):
        BCFTOOLS = default_bcftools
if not BCFTOOLS:
    raise SystemExit("bcftools not found; set BCFTOOLS or add it to PATH")

# VEP standard severity order (lower rank is more severe)
CONSEQ_ORDER = """transcript_ablation
splice_acceptor_variant
splice_donor_variant
stop_gained
frameshift_variant
stop_lost
start_lost
transcript_amplification
feature_elongation
feature_truncation
inframe_insertion
inframe_deletion
missense_variant
protein_altering_variant
splice_donor_5th_base_variant
splice_region_variant
splice_donor_region_variant
splice_polypyrimidine_tract_variant
incomplete_terminal_codon_variant
start_retained_variant
stop_retained_variant
synonymous_variant
coding_sequence_variant
mature_miRNA_variant
5_prime_UTR_variant
3_prime_UTR_variant
non_coding_transcript_exon_variant
intron_variant
NMD_transcript_variant
non_coding_transcript_variant
upstream_gene_variant
downstream_gene_variant
TF_binding_site_variant
regulatory_region_variant
intergenic_variant""".split()
CONSEQ_RANK = {c: i for i, c in enumerate(CONSEQ_ORDER)}
IMPACT_RANK = {"HIGH": 0, "MODERATE": 1, "LOW": 2, "MODIFIER": 3}
SNPEFF_IMPACT_RANK = {"HIGH": 4, "MODERATE": 3, "LOW": 2, "MODIFIER": 1, "": 0}


def sanitize(value):
    if value is None:
        return ""
    value = urllib.parse.unquote(str(value)).strip()
    return value.replace(";", "|").replace(",", "|").replace("\t", " ").replace("\n", " ")


def strip_hgvs_prefix(value):
    value = urllib.parse.unquote(value or "")
    if ":" in value:
        return value.split(":", 1)[1]
    return value


def vep_entry_rank(entry):
    terms = (entry.get("Consequence") or "").split("&")
    cr = min([CONSEQ_RANK.get(t, len(CONSEQ_ORDER)) for t in terms], default=len(CONSEQ_ORDER))
    return (IMPACT_RANK.get(entry.get("IMPACT"), 9), cr)


# (INFO key, CSQ field, description, value mode)
VEP_FIELDS = [
    ("VEP_CONSEQ", "Consequence", "Most severe VEP consequence term", "plain"),
    ("VEP_IMPACT", "IMPACT", "Most severe VEP IMPACT", "plain"),
    ("VEP_GENE", "", "VEP gene/symbol (SYMBOL or Gene)", "gene"),
    ("VEP_TRANSCRIPT", "Feature", "VEP transcript", "plain"),
    ("VEP_HGVSC", "HGVSc", "VEP HGVSc", "hgvs"),
    ("VEP_HGVSP", "HGVSp", "VEP HGVSp protein change", "hgvs"),
    ("VEP_PROTEIN_POSITION", "Protein_position", "VEP protein position", "plain"),
    ("VEP_AMINO_ACIDS", "Amino_acids", "VEP amino acids", "plain"),
    ("VEP_ALLELE", "Allele", "VEP CSQ allele", "plain"),
    ("VEP_SYMBOL", "SYMBOL", "VEP gene symbol", "plain"),
    ("VEP_GENE_ID", "Gene", "VEP gene ID", "plain"),
    ("VEP_FEATURE_TYPE", "Feature_type", "VEP feature type", "plain"),
    ("VEP_BIOTYPE", "BIOTYPE", "VEP transcript biotype", "plain"),
    ("VEP_EXON", "EXON", "VEP exon number", "plain"),
    ("VEP_INTRON", "INTRON", "VEP intron number", "plain"),
    ("VEP_CDNA_POSITION", "cDNA_position", "VEP cDNA position", "plain"),
    ("VEP_CDS_POSITION", "CDS_position", "VEP CDS position", "plain"),
    ("VEP_CODONS", "Codons", "VEP codons", "plain"),
    ("VEP_EXISTING_VARIATION", "Existing_variation", "VEP existing variation", "plain"),
    ("VEP_DISTANCE", "DISTANCE", "VEP distance to transcript", "plain"),
    ("VEP_STRAND", "STRAND", "VEP transcript strand", "plain"),
    ("VEP_FLAGS", "FLAGS", "VEP flags", "plain"),
    ("VEP_SYMBOL_SOURCE", "SYMBOL_SOURCE", "VEP symbol source", "plain"),
    ("VEP_HGNC_ID", "HGNC_ID", "VEP HGNC ID", "plain"),
    ("VEP_SOURCE", "SOURCE", "VEP source", "plain"),
    ("VEP_HGVS_OFFSET", "HGVS_OFFSET", "VEP HGVS offset", "plain"),
    ("VEP_ALL_CONSEQ", "", "All VEP consequences across CSQ entries (pipe-separated)", "all_conseq"),
    ("VEP_ALL_GENES", "", "All VEP genes across CSQ entries (pipe-separated)", "all_genes"),
    ("VEP_ALL_TRANSCRIPTS", "", "All VEP transcripts across CSQ entries (pipe-separated)", "all_tx"),
]

SNPEFF_FIELDS = [
    ("SNPEFF_ALLELE", 0, "SnpEff ANN Allele"),
    ("SNPEFF_ANNOTATION", 1, "SnpEff ANN Annotation"),
    ("SNPEFF_IMPACT", 2, "Most severe SnpEff Annotation_Impact"),
    ("SNPEFF_GENE", 3, "SnpEff ANN Gene_Name"),
    ("SNPEFF_GENE_ID", 4, "SnpEff ANN Gene_ID"),
    ("SNPEFF_FEATURE_TYPE", 5, "SnpEff ANN Feature_Type"),
    ("SNPEFF_TRANSCRIPT", 6, "SnpEff ANN Feature_ID (transcript)"),
    ("SNPEFF_BIOTYPE", 7, "SnpEff ANN Transcript_BioType"),
    ("SNPEFF_RANK", 8, "SnpEff ANN Rank"),
    ("SNPEFF_HGVSC", 9, "SnpEff ANN HGVS.c"),
    ("SNPEFF_HGVSP", 10, "SnpEff ANN HGVS.p"),
    ("SNPEFF_CDNA_POS", 11, "SnpEff ANN cDNA.pos/cDNA.length"),
    ("SNPEFF_CDS_POS", 12, "SnpEff ANN CDS.pos/CDS.length"),
    ("SNPEFF_AA_POS", 13, "SnpEff ANN AA.pos/AA.length"),
    ("SNPEFF_DISTANCE", 14, "SnpEff ANN Distance"),
    ("SNPEFF_ERROR", 15, "SnpEff ANN ERRORS/WARNINGS/INFO"),
]

ANNOVAR_FIELDS = [
    ("ANNOVAR_FUNC", "Func.refGene", "ANNOVAR refGene function"),
    ("ANNOVAR_GENE", "Gene.refGene", "ANNOVAR refGene gene"),
    ("ANNOVAR_GENE_DETAIL", "GeneDetail.refGene", "ANNOVAR refGene gene detail"),
    ("ANNOVAR_EXONIC_FUNC", "ExonicFunc.refGene", "ANNOVAR refGene exonic function"),
    ("ANNOVAR_AA_CHANGE", "AAChange.refGene", "ANNOVAR refGene AA change"),
]


def info_header(key, desc):
    return f'##INFO=<ID={key},Number=1,Type=String,Description="{desc}">'


def clean_gene(value):
    if not value:
        return ""
    tokens = [x.strip() for x in re.split(r"[,;|]", value) if x.strip() and x.strip() != "NONE"]
    out = []
    for x in tokens:
        if x not in out:
            out.append(x)
    return "|".join(out)


def parse_info(info):
    out = {}
    if not info or info == ".":
        return out
    for item in info.split(";"):
        if "=" in item:
            k, v = item.split("=", 1)
            out[k] = v
        else:
            out[item] = ""
    return out


def add_unique(lst, value):
    value = (value or "").strip()
    if value and value != "." and value not in lst:
        lst.append(value)


# 1) Load native SnpEff VCF
snpeff = {}
snpeff_headers = {}
with open(SNPEFF_VCF) as fh:
    for line in fh:
        if line.startswith("##INFO=<ID=") and line.startswith(
            ("##INFO=<ID=ANN,", "##INFO=<ID=LOF,", "##INFO=<ID=NMD,")
        ):
            key = re.match(r"##INFO=<ID=([^,>]+)", line).group(1)
            snpeff_headers[key] = line.rstrip("\n")
        elif line.startswith("##"):
            continue
        elif line.startswith("#"):
            continue
        else:
            a = line.rstrip("\n").split("\t")
            if len(a) < 8:
                continue
            chrom, pos, _id, ref, alt, info = a[0], a[1], a[2], a[3], a[4], a[7]
            parsed = parse_info(info)
            ann = parsed.get("ANN", "")
            lof = parsed.get("LOF", "")
            nmd = parsed.get("NMD", "")
            best = None
            if ann:
                for entry in ann.split(","):
                    fields = entry.split("|")
                    if len(fields) < 16:
                        fields += [""] * (16 - len(fields))
                    score = SNPEFF_IMPACT_RANK.get((fields[2] or "").upper(), 0)
                    if best is None or score > best[0]:
                        best = (score, fields)
            rec = {"ANN": ann, "LOF": lof, "NMD": nmd, "LOF_SUM": "", "NMD_SUM": "", "fields": None}
            if best:
                rec["fields"] = best[1]
            if lof:
                rec["LOF_SUM"] = sanitize(lof)
            if nmd:
                rec["NMD_SUM"] = sanitize(nmd)
            snpeff[(chrom, pos, ref, alt)] = rec

print(f"Loaded SnpEff records: {len(snpeff)}", file=sys.stderr)

# 2) Load native ANNOVAR multianno.txt
annovar_by_id = collections.defaultdict(list)
annovar_by_key = collections.defaultdict(list)
with open(ANNOVAR_TXT) as fh:
    header = next(fh).rstrip("\n").split("\t")
    header = [x.lstrip("#") for x in header]
    idx = {name: i for i, name in enumerate(header)}
    annovar_missing_columns = [c for c in
        ["Chr", "Start", "End", "Ref", "Alt", "Func.refGene", "Gene.refGene",
         "GeneDetail.refGene", "ExonicFunc.refGene", "AAChange.refGene", "Otherinfo6"]
        if c not in idx]
    if annovar_missing_columns:
        raise SystemExit(f"ANNOVAR multianno missing columns: {annovar_missing_columns}")
    for line in fh:
        a = line.rstrip("\n").split("\t")
        if len(a) < len(header):
            continue
        row = {
            "func": a[idx["Func.refGene"]],
            "gene": a[idx["Gene.refGene"]],
            "gene_detail": a[idx["GeneDetail.refGene"]],
            "exonic_func": a[idx["ExonicFunc.refGene"]],
            "aa_change": a[idx["AAChange.refGene"]],
            "chrom": a[idx["Chr"]],
            "pos": a[idx["Start"]],
            "ref": a[idx["Ref"]].upper(),
            "alt": a[idx["Alt"]].upper(),
        }
        vid = a[idx["Otherinfo6"]]
        if vid and vid != ".":
            annovar_by_id[vid].append(row)
        annovar_by_key[(row["chrom"], row["pos"], row["ref"], row["alt"])].append(row)

print(f"Loaded ANNOVAR allele rows: {sum(len(v) for v in annovar_by_id.values())}", file=sys.stderr)

# 3) Read VEP header / CSQ format and build output header
vep_header_lines = []
vep_chrom_line = None
vep_csq_format = None
with open(VEP_VCF) as fh:
    for line in fh:
        if line.startswith("##"):
            if line.startswith("##INFO=<ID=CSQ,"):
                m = re.search(r'Format: ([^"]+)"', line)
                if m:
                    vep_csq_format = m.group(1).split("|")
            vep_header_lines.append(line.rstrip("\n"))
        elif line.startswith("#CHROM"):
            vep_chrom_line = line.rstrip("\n")
            break
if not vep_chrom_line:
    raise SystemExit("VEP VCF has no #CHROM line")
if not vep_csq_format:
    raise SystemExit("VEP VCF has no CSQ Format header")

vep_field_to_info = {csq: key for key, csq, _desc, mode in VEP_FIELDS if csq and mode != "gene"}
extra_vep_fields = []
for i, csq_name in enumerate(vep_csq_format):
    if csq_name and csq_name not in vep_field_to_info:
        key = "VEP_CSQ_EXTRA_" + re.sub(r"[^A-Za-z0-9_]", "_", csq_name)
        vep_field_to_info[csq_name] = key
        extra_vep_fields.append((key, csq_name))

vep_keys = {f[0] for f in VEP_FIELDS} | {x[0] for x in extra_vep_fields}
snpeff_keys = {f[0] for f in SNPEFF_FIELDS} | {"LOF_SUM", "NMD_SUM"}
annovar_keys = {f[0] for f in ANNOVAR_FIELDS}

# Start output header from VEP native header, add input contigs and annotation headers
output_header = []
seen = set()
for line in vep_header_lines:
    if line.startswith("##INFO=<ID=") and line.split("ID=", 1)[1].split(",", 1)[0] in vep_keys:
        continue
    output_header.append(line)
# input contig lines (VEP output may omit contig declarations)
with open(INPUT_VCF) as fh:
    for line in fh:
        if line.startswith("##contig=") and line.rstrip("\n") not in output_header:
            output_header.insert(1, line.rstrip("\n"))
# SnpEff native headers
for key in ("ANN", "LOF", "NMD"):
    if key not in seen:
        if key in snpeff_headers:
            output_header.append(snpeff_headers[key])
        else:
            output_header.append(
                f'##INFO=<ID={key},Number=.,Type=String,Description="Native SnpEff {key} annotation">'
            )
        seen.add(key)
# VEP summary headers
for key, _csq, desc, _mode in VEP_FIELDS:
    output_header.append(info_header(key, desc))
for key, csq in extra_vep_fields:
    output_header.append(info_header(key, f"VEP CSQ field {csq}"))
# SnpEff summary headers
for key, _idx, desc in SNPEFF_FIELDS:
    output_header.append(info_header(key, desc))
output_header.append(info_header("SNPEFF_LOF", "SnpEff LOF summary"))
output_header.append(info_header("SNPEFF_NMD", "SnpEff NMD summary"))
# ANNOVAR summary headers
for key, _src, desc in ANNOVAR_FIELDS:
    output_header.append(info_header(key, desc))

os.makedirs(os.path.dirname(OUT_VCF), exist_ok=True)
os.makedirs(os.path.dirname(OUT_BCF), exist_ok=True)
os.makedirs(os.path.dirname(FIELD_TSV), exist_ok=True)
os.makedirs(os.path.dirname(STATS_JSON), exist_ok=True)

# 4) Convert VEP records and merge SnpEff/ANNOVAR
field_counts = collections.defaultdict(collections.Counter)
stats = {
    "records": 0,
    "alt_alleles": 0,
    "matched_snpeff": 0,
    "matched_annovar": 0,
    "vep_csq_records": 0,
    "missing_snpeff": [],
    "missing_annovar": [],
}
with open(OUT_VCF, "w") as out:
    out.write("\n".join(output_header + [vep_chrom_line]) + "\n")
    with open(VEP_VCF) as fh:
        for line in fh:
            if line.startswith("#"):
                continue
            a = line.rstrip("\n").split("\t")
            if len(a) < 8:
                continue
            chrom, pos, vid, ref, alt, info = a[0], a[1], a[2], a[3], a[4], a[7]
            parsed = parse_info(info)
            csq_raw = parsed.get("CSQ", "")
            entries = []
            if csq_raw:
                stats["vep_csq_records"] += 1
                for item in csq_raw.split(","):
                    vals = item.split("|")
                    if len(vals) < len(vep_csq_format):
                        vals += [""] * (len(vep_csq_format) - len(vals))
                    entries.append(dict(zip(vep_csq_format, vals)))
            selected = None
            if entries:
                selected = min(range(len(entries)), key=lambda i: (vep_entry_rank(entries[i]), i))
            sel = entries[selected] if selected is not None else {}

            add = []
            vep_vals = {}
            for key, csq, _desc, mode in VEP_FIELDS:
                if mode == "gene":
                    val = sel.get("SYMBOL") or sel.get("Gene") or ""
                elif mode == "hgvs":
                    val = strip_hgvs_prefix(sel.get(csq, ""))
                elif mode == "all_conseq":
                    vals = []
                    for e in entries:
                        for term in (e.get("Consequence") or "").split("&"):
                            add_unique(vals, term)
                    val = "|".join(vals)
                elif mode == "all_genes":
                    vals = []
                    for e in entries:
                        add_unique(vals, e.get("Gene", ""))
                    val = "|".join(vals)
                elif mode == "all_tx":
                    vals = []
                    for e in entries:
                        add_unique(vals, e.get("Feature", ""))
                    val = "|".join(vals)
                else:
                    val = sel.get(csq, "")
                val = sanitize(val)
                vep_vals[key] = val
                if val:
                    add.append(f"{key}={val}")
                    field_counts[key][val] += 1
            for key, csq in extra_vep_fields:
                val = sanitize(sel.get(csq, ""))
                if val:
                    add.append(f"{key}={val}")
                    field_counts[key][val] += 1

            # SnpEff
            sr = snpeff.get((chrom, pos, ref, alt))
            if sr:
                stats["matched_snpeff"] += 1
                if sr["ANN"]:
                    add.append("ANN=" + sr["ANN"])
                if sr["LOF"]:
                    add.append("LOF=" + sr["LOF"])
                if sr["NMD"]:
                    add.append("NMD=" + sr["NMD"])
                if sr["fields"] is not None:
                    for key, idx, _desc in SNPEFF_FIELDS:
                        val = sanitize(sr["fields"][idx] if idx < len(sr["fields"]) else "")
                        if val:
                            add.append(f"{key}={val}")
                            field_counts[key][val] += 1
                if sr["LOF_SUM"]:
                    add.append("SNPEFF_LOF=" + sr["LOF_SUM"])
                if sr["NMD_SUM"]:
                    add.append("SNPEFF_NMD=" + sr["NMD_SUM"])
            else:
                if len(stats["missing_snpeff"]) < 20:
                    stats["missing_snpeff"].append([chrom, pos, ref, alt])

            # ANNOVAR
            rows = []
            if vid and vid != ".":
                rows.extend(annovar_by_id.get(vid, []))
            if not rows:
                for al in alt.split(","):
                    rows.extend(annovar_by_key.get((chrom, pos, ref, al.upper()), []))
            if rows:
                stats["matched_annovar"] += 1
                values = {key: [] for key, _src, _desc in ANNOVAR_FIELDS}
                for r in rows:
                    add_unique(values["ANNOVAR_FUNC"], r["func"])
                    add_unique(values["ANNOVAR_GENE"], clean_gene(r["gene"]))
                    add_unique(values["ANNOVAR_GENE_DETAIL"], r["gene_detail"])
                    add_unique(values["ANNOVAR_EXONIC_FUNC"], r["exonic_func"])
                    add_unique(values["ANNOVAR_AA_CHANGE"], r["aa_change"])
                for key, _src, _desc in ANNOVAR_FIELDS:
                    val = sanitize("|".join(values[key]))
                    if val:
                        add.append(f"{key}={val}")
                        field_counts[key][val] += 1
            else:
                if len(stats["missing_annovar"]) < 20:
                    stats["missing_annovar"].append([chrom, pos, vid, ref, alt])

            # Preserve original INFO content, then append converted fields
            base_items = []
            for item in info.split(";"):
                if not item:
                    continue
                k = item.split("=", 1)[0]
                if k in vep_keys or k in snpeff_keys or k in annovar_keys or k in ("ANN", "LOF", "NMD"):
                    continue
                base_items.append(item)
            new_info = ";".join(base_items + add)
            a[7] = new_info
            out.write("\t".join(a) + "\n")
            stats["records"] += 1
            stats["alt_alleles"] += len(alt.split(","))

# 5) BCF + index
subprocess.run([BCFTOOLS, "view", "-Ob", "-o", OUT_BCF, OUT_VCF], check=True)
subprocess.run([BCFTOOLS, "index", "-f", "-c", OUT_BCF], check=True)

# 6) Field dictionary
with open(FIELD_TSV, "w") as fh:
    fh.write("tool\tinfo_field\tsource_field\tdescription\n")
    for key, csq, desc, _mode in VEP_FIELDS:
        fh.write(f"VEP\t{key}\t{csq or 'aggregated/all CSQ'}\t{desc}\n")
    for key, csq in extra_vep_fields:
        fh.write(f"VEP\t{key}\t{csq}\tVEP CSQ extra field\n")
    fh.write("VEP\tCSQ\tCSQ (native VCF INFO)\tFull native VEP CSQ annotations\n")
    for key, idx, desc in SNPEFF_FIELDS:
        fh.write(f"SnpEff\t{key}\tANN[{idx}]\t{desc}\n")
    fh.write("SnpEff\tANN\tANN (native VCF INFO)\tFull native SnpEff ANN annotations\n")
    fh.write("SnpEff\tLOF\tLOF (native VCF INFO)\tFull native SnpEff LOF annotations\n")
    fh.write("SnpEff\tNMD\tNMD (native VCF INFO)\tFull native SnpEff NMD annotations\n")
    fh.write("SnpEff\tSNPEFF_LOF\tLOF\tSanitized LOF summary\n")
    fh.write("SnpEff\tSNPEFF_NMD\tNMD\tSanitized NMD summary\n")
    for key, src, desc in ANNOVAR_FIELDS:
        fh.write(f"ANNOVAR\t{key}\t{src}\t{desc}\n")

# 7) Stats JSON
stats["field_value_counts"] = {}
for field in ["VEP_IMPACT", "VEP_CONSEQ", "SNPEFF_IMPACT", "SNPEFF_ANNOTATION",
              "ANNOVAR_FUNC", "ANNOVAR_EXONIC_FUNC"]:
    counter = field_counts.get(field, collections.Counter())
    if field.startswith("ANNOVAR_"):
        split = collections.Counter()
        for k, v in counter.items():
            for part in k.split("|"):
                split[part] += v
        stats["field_value_counts"][field] = dict(split.most_common())
    else:
        stats["field_value_counts"][field] = dict(counter.most_common())

with open(STATS_JSON, "w") as fh:
    json.dump(stats, fh, indent=2, ensure_ascii=False)
    fh.write("\n")

print(
    f"Converted {stats['records']} records / {stats['alt_alleles']} ALT alleles; "
    f"SnpEff matched={stats['matched_snpeff']}, ANNOVAR matched={stats['matched_annovar']}",
    file=sys.stderr,
)
print(f"PlantOmicsBrowser BCF: {OUT_BCF}", file=sys.stderr)
