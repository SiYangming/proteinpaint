#!/usr/bin/env python3
import gzip, subprocess, os, json, time, re

B = os.environ.get('RICEVARMAP_BASE', '/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1')
GFF = B + '/input/ref/chr1_2.sorted.gff3.gz'
FA_GZ = B + '/input/ref/OsIRGSP1058.gz'
OUTDIR = B + '/work/annovar_db_chr1_2'
os.makedirs(OUTDIR, exist_ok=True)
t0 = time.time()
CHROMS = {'chr1', 'chr2'}

genes = {}
txs = {}
exon_by_parent = {}
cds_by_parent = {}
with gzip.open(GFF, 'rt') as f:
    for line in f:
        if not line or line.startswith('#'):
            continue
        a = line.rstrip('\n').split('\t')
        if len(a) < 9:
            continue
        chrom, source, ftype, start, end, score, strand, phase, attrs = a
        if chrom not in CHROMS:
            continue
        s, e = int(start), int(end)
        attr = {}
        for p in attrs.split(';'):
            if '=' in p:
                k, v = p.split('=', 1)
                attr[k] = v
        if ftype == 'gene':
            gid = attr.get('ID') or attr.get('gene_id') or attr.get('Name')
            if gid:
                genes[gid] = {'start': s, 'end': e, 'strand': strand, 'name': attr.get('Name') or gid}
        elif ftype in ('mRNA', 'transcript', 'ncRNA', 'lnc_RNA', 'rRNA', 'tRNA', 'snRNA', 'snoRNA', 'pre_miRNA', 'RNase_MRP_RNA', 'SRP_RNA'):
            tid = attr.get('ID') or attr.get('transcript_id') or attr.get('Name')
            parent = attr.get('Parent') or attr.get('gene_id')
            if not tid:
                continue
            txs[tid] = {'gene': parent or tid, 'chrom': chrom, 'strand': strand, 'exons': [], 'cds': []}
        elif ftype == 'exon':
            for p in (attr.get('Parent') or '').split(','):
                exon_by_parent.setdefault(p, []).append((s, e))
        elif ftype == 'CDS':
            for p in (attr.get('Parent') or '').split(','):
                cds_by_parent.setdefault(p, []).append((s, e))

# GFF is coordinate-sorted, so first/early exons can appear before their mRNA line.
# Attach exon/CDS records only after all transcript records have been collected.
for tid, t in txs.items():
    t['exons'] = exon_by_parent.get(tid, [])
    t['cds'] = cds_by_parent.get(tid, [])

seqs = {}
with subprocess.Popen(['zcat', FA_GZ], stdout=subprocess.PIPE, text=True) as proc:
    name = None; buf = []
    for line in proc.stdout:
        if line.startswith('>'):
            if name in CHROMS:
                seqs[name] = ''.join(buf)
            name = line[1:].split()[0]; buf = []
        elif name in CHROMS:
            buf.append(line.strip())
    if name in CHROMS:
        seqs[name] = ''.join(buf)
for c in sorted(seqs):
    print(c, 'len', len(seqs[c]), flush=True)
print('txs', len(txs), 'genes', len(genes), flush=True)

comp = str.maketrans('ACGTNacgtn', 'TGCANtgcan')
def rc(s):
    return s.translate(comp)[::-1]

refgene_lines = []
mrna_lines = []
skipped = 0
for tid, t in txs.items():
    exons = sorted(set(t['exons']))
    if not exons:
        skipped += 1
        continue
    cds = sorted(set(t['cds']))
    tx_start = exons[0][0] - 1
    tx_end = max(e for s, e in exons)
    if cds:
        cds_start = cds[0][0] - 1
        cds_end = max(e for s, e in cds)
        cds_stat = 'cmpl'
    else:
        cds_start = tx_start
        cds_end = tx_end
        cds_stat = 'none'
    exon_starts = ','.join(str(s - 1) for s, e in exons) + ','
    exon_ends = ','.join(str(e) for s, e in exons) + ','
    exon_frames = ','.join('-1' for _ in exons) + ','
    name = tid.split(':', 1)[-1]
    name = re.sub(r'[^A-Za-z0-9_.]', '.', name)
    gene_id = t['gene']
    gene_name = genes.get(gene_id, {}).get('name', gene_id)
    gene_name = gene_name.split(':', 1)[-1]
    gene_name = re.sub(r'[^A-Za-z0-9_.]', '_', gene_name)
    line = '\t'.join([
        '0', name, t['chrom'], t['strand'], str(tx_start), str(tx_end),
        str(cds_start), str(cds_end), str(len(exons)), exon_starts, exon_ends,
        '0', gene_name, cds_stat, cds_stat, exon_frames
    ])
    refgene_lines.append(line)
    seq = seqs.get(t['chrom'], '')
    if not seq:
        skipped += 1
        continue
    if t['strand'] == '-':
        mseq = ''.join(rc(seq[s - 1:e]) for s, e in reversed(exons))
    else:
        mseq = ''.join(seq[s - 1:e] for s, e in exons)
    mseq = mseq.replace('N', 'A').replace('n', 'A')
    chrom_num = t['chrom'].replace('chr', '')
    mrna_lines.append(f'>{name}#{chrom_num}#{tx_start}')
    mrna_lines.append(mseq)

refgene_lines.sort(key=lambda l: (l.split('\t')[2], int(l.split('\t')[4]), l.split('\t')[1]))
with open(OUTDIR + '/OsIRGSP1058_refGene.txt', 'w') as f:
    f.write('\n'.join(refgene_lines) + '\n')
with open(OUTDIR + '/OsIRGSP1058_refGeneMrna.fa', 'w') as f:
    f.write('\n'.join(mrna_lines) + '\n')
print(json.dumps({
    'elapsed_sec': round(time.time() - t0, 2),
    'refgene_tx': len(refgene_lines),
    'skipped': skipped,
    'refgene_bytes': os.path.getsize(OUTDIR + '/OsIRGSP1058_refGene.txt'),
    'mrna_bytes': os.path.getsize(OUTDIR + '/OsIRGSP1058_refGeneMrna.fa'),
    'chrom_lens': {k: len(v) for k, v in seqs.items()}
}, indent=2), flush=True)
