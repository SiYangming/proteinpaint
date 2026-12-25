#!/usr/bin/env python3
"""Backfill SnpEff ANN annotations from 9311_HHZ_350_annotated.vcf.gz onto RiceVarMap sites by normalized coordinates."""
import gzip, os, sys, json, collections

BASE = '/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ'
B = BASE + '/bench_chr1'
RM = B + '/input/ricevarmap/ricevarmap.vcf'
ANNVCF = [os.path.join(BASE, x) for x in os.listdir(BASE) if x.startswith('9311_HHZ_350_annotated.vcf.gz')][0]
OUT = B + '/output/ricevarmap_snpeff_backfill.tsv'
STATS = B + '/output/ricevarmap_snpeff_backfill.stats.json'

def norm_chrom(c):
    c = c.strip()
    if c.lower().startswith('chr'):
        return 'chr' + c[3:]
    return 'chr' + c

keys = set()
with open(RM) as f:
    for line in f:
        if line.startswith('#'):
            continue
        a = line.rstrip('\n').split('\t')
        if len(a) < 5:
            continue
        chrom = norm_chrom(a[0]); pos = int(a[1]); ref = a[3].upper()
        for alt in a[4].split(','):
            keys.add((chrom, pos, ref, alt.upper()))
print('RiceVarMap unique allele keys', len(keys), flush=True)

IMP_RANK = {'HIGH': 4, 'MODERATE': 3, 'LOW': 2, 'MODIFIER': 1, '': 0}
found = {}
total_records = 0
matched_records = 0
with gzip.open(ANNVCF, 'rt', errors='ignore') as f:
    for line in f:
        if line.startswith('#'):
            continue
        total_records += 1
        if total_records % 200000 == 0:
            print('scanned', total_records, 'matched_keys', len(found), flush=True)
        tab = line.find('\t')
        if tab < 0:
            continue
        chrom = norm_chrom(line[:tab])
        if chrom not in ('chr1', 'chr2'):
            continue
        parts = line.split('\t', 8)
        if len(parts) < 8:
            continue
        pos = int(parts[1]); ref = parts[3].upper(); info = parts[7]
        cand = [alt.upper() for alt in parts[4].split(',') if (chrom, pos, ref, alt.upper()) in keys]
        if not cand:
            continue
        matched_records += 1
        ann = None
        if info.startswith('ANN='):
            ann = info[4:].split(';', 1)[0]
        else:
            p = info.find(';ANN=')
            if p >= 0:
                ann = info[p + 5:].split(';', 1)[0]
        entries = ann.split(',') if ann else []
        by_allele = collections.defaultdict(list)
        for e in entries:
            ef = e.split('|')
            if len(ef) >= 11:
                by_allele[ef[0].upper()].append(ef)
        for alt in cand:
            k = (chrom, pos, ref, alt)
            es = by_allele.get(alt) or [ef for ef in (e.split('|') for e in entries) if len(ef) >= 11]
            best = None
            for ef in es:
                score = IMP_RANK.get((ef[2] or '').upper(), 0)
                if best is None or score > best[0]:
                    best = (score, ef)
            if best:
                ef = best[1]
                found[k] = {
                    'chrom': chrom, 'pos': pos, 'ref': ref, 'alt': alt,
                    'ann_allele': ef[0], 'ann_annotation': ef[1], 'ann_impact': ef[2],
                    'ann_gene': ef[3], 'ann_gene_id': ef[4], 'ann_feature_type': ef[5],
                    'ann_feature_id': ef[6], 'ann_biotype': ef[7], 'ann_hgvsc': ef[9], 'ann_hgvsp': ef[10],
                    'ann_raw': ','.join('|'.join(x) for x in es)
                }

print('done scanned', total_records, 'matched_records', matched_records, 'matched_keys', len(found), flush=True)
unmatched = sorted(keys - set(found))
cols = ['chrom', 'pos', 'ref', 'alt', 'ann_allele', 'ann_annotation', 'ann_impact', 'ann_gene', 'ann_gene_id', 'ann_feature_type', 'ann_feature_id', 'ann_biotype', 'ann_hgvsc', 'ann_hgvsp', 'ann_raw']
with open(OUT, 'w') as w:
    w.write('\t'.join(cols) + '\n')
    for k in sorted(found):
        v = found[k]
        w.write('\t'.join(str(v.get(c, '')) for c in cols) + '\n')
stats = {'annotated_vcf': ANNVCF, 'rm_keys': len(keys), 'matched_keys': len(found), 'unmatched_keys': len(unmatched), 'unmatched_sample': [list(x) for x in unmatched[:20]], 'out': OUT, 'total_records_scanned': total_records, 'matched_records': matched_records}
json.dump(stats, open(STATS, 'w'), indent=2)
print(json.dumps(stats, indent=2), flush=True)
