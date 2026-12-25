#!/usr/bin/env python3
"""Merge SnpEff ANN + ANNOVAR refGene annotations into RiceVarMap VCF/BCF."""
import os, sys, subprocess, json, collections, re

# Inputs: use an unannotated RiceVarMap BCF (VEP fields only) as the base.
BCF = os.environ.get('RICEVARMAP_BCF', '/Users/siyangming/Desktop/genomics-data/tp/OsIRGSP1058/ricevarmap.OsIRGSP1058.bcf.gz.bak.20261225')
SNPEFF_VCF = os.environ.get('RICEVARMAP_SNPEFF_VCF', '/tmp/ricevarmap_annot/ricevarmap_snpeff.vcf')
ANNOVAR_TXT = os.environ.get('RICEVARMAP_ANNOVAR_TXT', '/tmp/ricevarmap_annot/ricevarmap_annovar.OsIRGSP1058_multianno.txt')
OUT_VCF = os.environ.get('RICEVARMAP_OUT_VCF', '/tmp/ricevarmap_annot/ricevarmap.OsIRGSP1058.all_annotated.vcf')
OUT_BCF = os.environ.get('RICEVARMAP_OUT_BCF', '/tmp/ricevarmap_annot/ricevarmap.OsIRGSP1058.bcf.gz')

IMP_RANK = {'HIGH': 4, 'MODERATE': 3, 'LOW': 2, 'MODIFIER': 1, '': 0}
def sanitize(s):
    if s is None: return ''
    s = str(s).strip()
    return s.replace(';', '|').replace(',', '|').replace('\t', ' ').replace('\n', ' ')

def clean_gene(s):
    if not s: return ''
    toks = [x.strip() for x in re.split(r'[,;|]', s) if x.strip() and x.strip() != 'NONE']
    uniq = []
    for x in toks:
        if x not in uniq: uniq.append(x)
    return '|'.join(uniq)

# 1) SnpEff
snpeff = {}
snpeff_headers = {}
with open(SNPEFF_VCF) as f:
    for line in f:
        if line.startswith('##INFO=<ID=ANN,'):
            snpeff_headers['ANN'] = line.rstrip('\n')
        elif line.startswith('##INFO=<ID=LOF,'):
            snpeff_headers['LOF'] = line.rstrip('\n')
        elif line.startswith('##INFO=<ID=NMD,'):
            snpeff_headers['NMD'] = line.rstrip('\n')
        elif line.startswith('#'):
            continue
        else:
            a = line.rstrip('\n').split('\t')
            if len(a) < 8: continue
            chrom, pos, _id, ref, alt, info = a[0], a[1], a[2], a[3], a[4], a[7]
            key = (chrom, pos, ref, alt)
            ann = None; lof = None; nmd = None
            for item in info.split(';'):
                if item.startswith('ANN='): ann = item[4:]
                elif item.startswith('LOF='): lof = item[4:]
                elif item.startswith('NMD='): nmd = item[4:]
            best = None; entries = []
            if ann:
                for e in ann.split(','):
                    ef = e.split('|')
                    if len(ef) < 11: continue
                    entries.append(ef)
                    score = IMP_RANK.get((ef[2] or '').upper(), 0)
                    if best is None or score > best[0]:
                        best = (score, ef)
            rec = {'ann_raw': ann or '', 'lof': lof, 'nmd': nmd}
            if best:
                ef = best[1]
                rec.update({
                    'SNPEFF_IMPACT': ef[2] or '',
                    'SNPEFF_ANNOTATION': ef[1] or '',
                    'SNPEFF_GENE': ef[3] or '',
                    'SNPEFF_HGVSC': ef[9] or '',
                    'SNPEFF_HGVSP': ef[10] or ''
                })
            snpeff[key] = rec
print('SnpEff records', len(snpeff), file=sys.stderr)

# 2) ANNOVAR multianno.txt
annovar = collections.defaultdict(list)
with open(ANNOVAR_TXT) as f:
    hdr = next(f).rstrip('\n').split('\t')
    idx = {k: i for i, k in enumerate(hdr)}
    for line in f:
        a = line.rstrip('\n').split('\t')
        if len(a) < 10: continue
        chrom = a[idx['Chr']]
        pos = a[idx['Start']]
        ref = a[idx['Ref']].upper()
        alt = a[idx['Alt']].upper()
        # Otherinfo6 is original VCF ID; Otherinfo8 is original ALT field
        vid = a[idx['Otherinfo6']] if 'Otherinfo6' in idx and len(a) > idx['Otherinfo6'] else ''
        row = {
            'func': a[idx['Func.refGene']],
            'gene': a[idx['Gene.refGene']],
            'gene_detail': a[idx['GeneDetail.refGene']],
            'exonic_func': a[idx['ExonicFunc.refGene']],
            'aa_change': a[idx['AAChange.refGene']],
        }
        annovar[(chrom, pos, ref, alt)].append(row)
        if vid:
            annovar[('ID', vid)].append(row)
print('ANNOVAR unique allele keys', len(annovar), file=sys.stderr)

# 3) current BCF header
proc = subprocess.run(['bcftools', 'view', '-h', BCF], capture_output=True, text=True, check=True)
header_lines = proc.stdout.splitlines()
new_headers = []
if 'ANN' in snpeff_headers:
    new_headers.append(snpeff_headers['ANN'])
else:
    new_headers.append('##INFO=<ID=ANN,Number=.,Type=String,Description="Functional annotations from SnpEff 5.4c">')
new_headers += [x for k, x in snpeff_headers.items() if k != 'ANN']
new_headers += [
    '##INFO=<ID=SNPEFF_IMPACT,Number=1,Type=String,Description="Most severe SnpEff Annotation_Impact">',
    '##INFO=<ID=SNPEFF_ANNOTATION,Number=1,Type=String,Description="SnpEff Annotation term">',
    '##INFO=<ID=SNPEFF_GENE,Number=1,Type=String,Description="SnpEff Gene_Name">',
    '##INFO=<ID=SNPEFF_HGVSC,Number=1,Type=String,Description="SnpEff HGVS.c">',
    '##INFO=<ID=SNPEFF_HGVSP,Number=1,Type=String,Description="SnpEff HGVS.p">',
    '##INFO=<ID=ANNOVAR_FUNC,Number=1,Type=String,Description="ANNOVAR Func.refGene">',
    '##INFO=<ID=ANNOVAR_GENE,Number=1,Type=String,Description="ANNOVAR Gene.refGene">',
    '##INFO=<ID=ANNOVAR_GENE_DETAIL,Number=1,Type=String,Description="ANNOVAR GeneDetail.refGene">',
    '##INFO=<ID=ANNOVAR_EXONIC_FUNC,Number=1,Type=String,Description="ANNOVAR ExonicFunc.refGene">',
    '##INFO=<ID=ANNOVAR_AA_CHANGE,Number=1,Type=String,Description="ANNOVAR AAChange.refGene">'
]
out_header = []
for line in header_lines:
    if line.startswith('#CHROM'):
        out_header.extend(new_headers)
    out_header.append(line)

# 4) iterate records
proc = subprocess.run(['bcftools', 'view', '-Ov', BCF], capture_output=True, text=True, check=True)
# streaming would be better but 6984 records small; still use Popen for memory safety
import io
n=0; matched_snpeff=0; matched_annovar=0; missing_snpeff=[]; missing_annovar=[]
with open(OUT_VCF, 'w') as out:
    out.write('\n'.join(out_header) + '\n')
    p = subprocess.Popen(['bcftools', 'view', '-Ov', BCF], stdout=subprocess.PIPE, text=True)
    for line in p.stdout:
        if line.startswith('#'): continue
        a = line.rstrip('\n').split('\t')
        chrom, pos, _id, ref, alt, info = a[0], a[1], a[2], a[3], a[4], a[7]
        key = (chrom, pos, ref, alt)
        n += 1
        add = []
        sr = snpeff.get(key)
        if sr:
            matched_snpeff += 1
            if sr.get('ann_raw'): add.append('ANN=' + sr['ann_raw'])
            for fld in ['LOF', 'NMD']:
                v = sr.get(fld.lower())
                if v: add.append(fld + '=' + v)
            for fld in ['SNPEFF_IMPACT','SNPEFF_ANNOTATION','SNPEFF_GENE','SNPEFF_HGVSC','SNPEFF_HGVSP']:
                v = sr.get(fld)
                if v: add.append(fld + '=' + sanitize(v))
        else:
            missing_snpeff.append(key)
        # ANNOVAR for each alt
        alts = alt.split(',')
        rows = []
        if _id and _id != '.':
            rows = list(annovar.get(('ID', _id), []))
        if not rows:
            for al in alts:
                rows.extend(annovar.get((chrom, pos, ref, al.upper()), []))
        if rows:
            matched_annovar += 1
            funcs = []
            genes = []
            details = []
            exfuncs = []
            aachanges = []
            for r in rows:
                for target, val in [(funcs, r['func']), (details, r['gene_detail']), (exfuncs, r['exonic_func']), (aachanges, r['aa_change'])]:
                    if val and val != '.' and val not in target:
                        target.append(val)
                g = clean_gene(r['gene'])
                if g and g not in genes: genes.append(g)
            if funcs: add.append('ANNOVAR_FUNC=' + sanitize('|'.join(funcs)))
            if genes: add.append('ANNOVAR_GENE=' + sanitize('|'.join(genes)))
            if details: add.append('ANNOVAR_GENE_DETAIL=' + sanitize('|'.join(details)))
            if exfuncs: add.append('ANNOVAR_EXONIC_FUNC=' + sanitize('|'.join(exfuncs)))
            if aachanges: add.append('ANNOVAR_AA_CHANGE=' + sanitize('|'.join(aachanges)))
        else:
            missing_annovar.append(key)
        newinfo = info + (';' + ';'.join(add) if info and add else (';'.join(add) if add else ''))
        a[7] = newinfo
        out.write('\t'.join(a) + '\n')
    rc = p.wait()
    if rc != 0: raise SystemExit('bcftools view failed')
stats = {'records': n, 'matched_snpeff': matched_snpeff, 'matched_annovar': matched_annovar, 'missing_snpeff': len(missing_snpeff), 'missing_annovar': len(missing_annovar), 'missing_snpeff_sample': missing_snpeff[:5], 'missing_annovar_sample': missing_annovar[:5], 'out': OUT_VCF}
print(json.dumps(stats, indent=2))
json.dump(stats, open('/tmp/ricevarmap_annot/merge_stats.json','w'), indent=2)
