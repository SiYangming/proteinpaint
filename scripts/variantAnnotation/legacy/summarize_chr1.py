#!/usr/bin/env python3
import gzip, json, sys, time
from collections import Counter

vcf = '/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1/input/chr1_sites.vcf.gz'
out = '/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1/output/chr1_stats.json'

t0 = time.time()
n_rec = 0
n_multi = 0
n_alt = 0
af_bins = Counter()
af_missing = 0
ann_records = 0
ann_entries = 0
ann_impacts = Counter()
record_max = Counter()
high_mod_genes = set()
all_ann_genes = set()
dp_count = 0
ann_impact_rank = {'HIGH': 4, 'MODERATE': 3, 'LOW': 2, 'MODIFIER': 1}

with gzip.open(vcf, 'rt') as f:
    for line in f:
        if line.startswith('#'):
            continue
        n_rec += 1
        parts = line.rstrip('\n').split('\t')
        info = parts[7] if len(parts) > 7 else ''
        # parse INFO semicolon-separated
        kv = {}
        for item in info.split(';'):
            if '=' in item:
                k, v = item.split('=', 1)
                kv[k] = v
            elif item:
                kv[item] = True
        alts = parts[4].split(',')
        n_alt += len(alts)
        if len(alts) > 1:
            n_multi += 1
        af = kv.get('AF')
        if af is None or af == '.':
            af_missing += len(alts)
        else:
            vals = af.split(',')
            for v in vals:
                try:
                    x = float(v)
                except ValueError:
                    af_missing += 1
                    continue
                if x < 0.01:
                    af_bins['rare_lt_0.01'] += 1
                elif x < 0.05:
                    af_bins['low_0.01_0.05'] += 1
                else:
                    af_bins['common_ge_0.05'] += 1
        if 'DP' in kv:
            dp_count += 1
        ann = kv.get('ANN')
        if not ann:
            continue
        ann_records += 1
        best = None
        best_rank = 0
        for entry in ann.split(','):
            fields = entry.split('|')
            # fields: Allele, Annotation, Annotation_Impact, Gene_Name, Gene_ID, ...
            if len(fields) < 4:
                continue
            ann_entries += 1
            imp = fields[2]
            ann_impacts[imp] += 1
            gene = fields[4] if len(fields) > 4 and fields[4] else (fields[3] if len(fields) > 3 else '')
            if gene:
                all_ann_genes.add(gene)
                if imp in ('HIGH', 'MODERATE'):
                    high_mod_genes.add(gene)
            r = ann_impact_rank.get(imp, 0)
            if r > best_rank:
                best_rank = r
                best = imp
        if best:
            record_max[best] += 1

res = {
    'input_vcf': vcf,
    'elapsed_sec': round(time.time() - t0, 2),
    'records': n_rec,
    'alt_alleles_total': n_alt,
    'multiallelic_records': n_multi,
    'af_allele_bins': dict(af_bins),
    'af_missing_alleles': af_missing,
    'records_with_DP': dp_count,
    'records_with_ANN': ann_records,
    'ANN_entries': ann_entries,
    'ANN_impact_entries': dict(ann_impacts),
    'record_highest_impact': dict(record_max),
    'unique_genes_all_ANN': len(all_ann_genes),
    'unique_genes_HIGH_or_MODERATE': len(high_mod_genes),
}
with open(out, 'w') as f:
    json.dump(res, f, indent=2, ensure_ascii=False)
print(json.dumps(res, indent=2, ensure_ascii=False))
