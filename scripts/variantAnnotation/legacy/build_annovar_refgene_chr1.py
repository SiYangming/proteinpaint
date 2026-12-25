#!/usr/bin/env python3
import gzip, subprocess, os, json, time

B = '/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1'
GFF = B + '/input/ref/chr1.gff3'
FA_GZ = B + '/input/ref/OsIRGSP1058.gz'
OUTDIR = B + '/work/annovar_db'
os.makedirs(OUTDIR, exist_ok=True)
t0 = time.time()

# parse GFF3 for chr1
genes = {}
txs = {}
with open(GFF) as f:
    for line in f:
        if not line or line.startswith('#'):
            continue
        a = line.rstrip('\n').split('\t')
        if len(a) < 9:
            continue
        chrom, source, ftype, start, end, score, strand, phase, attrs = a
        if chrom != 'chr1':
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
        elif ftype in ('mRNA', 'transcript', 'ncRNA'):
            tid = attr.get('ID') or attr.get('transcript_id') or attr.get('Name')
            parent = attr.get('Parent') or attr.get('gene_id')
            if not tid:
                continue
            # keep simple id after colon
            txs[tid] = {'gene': parent or tid, 'chrom': chrom, 'strand': strand,
                        'exons': [], 'cds': []}
        elif ftype == 'exon':
            parents = (attr.get('Parent') or '').split(',')
            for p in parents:
                if p in txs:
                    txs[p]['exons'].append((s, e))
        elif ftype == 'CDS':
            parents = (attr.get('Parent') or '').split(',')
            for p in parents:
                if p in txs:
                    txs[p]['cds'].append((s, e))

# read chr1 genome
seqs = {}
with subprocess.Popen(['zcat', FA_GZ], stdout=subprocess.PIPE, text=True) as proc:
    name = None
    buf = []
    for line in proc.stdout:
        if line.startswith('>'):
            if name is not None:
                seqs[name] = ''.join(buf)
            name = line[1:].split()[0]
            buf = []
        else:
            if name == 'chr1':
                buf.append(line.strip())
    if name is not None:
        seqs[name] = ''.join(buf)
chr1 = seqs.get('chr1', '')
print('chr1_len', len(chr1), 'txs', len(txs), 'genes', len(genes), flush=True)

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
    # names: strip 'transcript:'/'gene:' prefixes for ANNOVAR/UCSC style
    name = tid.split(':', 1)[-1]
    gene_id = t['gene']
    gene_name = genes.get(gene_id, {}).get('name', gene_id)
    # if gene name is gene:Os... strip prefix
    gene_name = gene_name.split(':', 1)[-1]
    line = '\t'.join([
        '0', name, t['chrom'], t['strand'], str(tx_start), str(tx_end),
        str(cds_start), str(cds_end), str(len(exons)), exon_starts, exon_ends,
        '0', gene_name, cds_stat, cds_stat, exon_frames
    ])
    refgene_lines.append(line)
    # transcript sequence
    if t['strand'] == '-':
        seq = ''.join(rc(chr1[s - 1:e]) for s, e in reversed(exons))
    else:
        seq = ''.join(chr1[s - 1:e] for s, e in exons)
    mrna_lines.append('>' + name)
    mrna_lines.append(seq)

with open(OUTDIR + '/OsIRGSP1058_refGene.txt', 'w') as f:
    f.write('#bin\tname\tchrom\tstrand\ttxStart\ttxEnd\tcdsStart\tcdsEnd\texonCount\texonStarts\texonEnds\tscore\tname2\tcdsStartStat\tcdsEndStat\texonFrames\n')
    f.write('\n'.join(refgene_lines) + '\n')
with open(OUTDIR + '/OsIRGSP1058_refGeneMrna.fa', 'w') as f:
    f.write('\n'.join(mrna_lines) + '\n')
print(json.dumps({
    'elapsed_sec': round(time.time() - t0, 2),
    'refgene_tx': len(refgene_lines),
    'skipped_no_exon': skipped,
    'refgene_bytes': os.path.getsize(OUTDIR + '/OsIRGSP1058_refGene.txt'),
    'mrna_bytes': os.path.getsize(OUTDIR + '/OsIRGSP1058_refGeneMrna.fa'),
    'chr1_len': len(chr1)
}, indent=2))
