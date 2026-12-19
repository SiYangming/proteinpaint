function genomic2gm(pos, gm, tempoff = 0) {
  const rev = gm.strand == "-";
  const cd = {};
  if (pos < gm.start) {
    if (rev) {
      cd.atdownstream = { off: gm.start - pos };
      cd.rnapos = gm.rnalen;
      if (gm.cdslen) {
        cd.aapos = gm.cdslen / 3;
      }
    } else {
      cd.atupstream = { off: gm.start - pos };
      cd.rnapos = 0;
      if (gm.cdslen) {
        cd.aapos = 0;
      }
    }
    return cd;
  }
  if (pos >= gm.stop) {
    if (rev) {
      cd.atupstream = { off: pos - gm.stop + 1 };
      cd.rnapos = 0;
      if (gm.cdslen) {
        cd.aapos = 0;
      }
    } else {
      cd.atdownstream = { off: pos - gm.stop + 1 };
      cd.rnapos = gm.rnalen;
      if (gm.cdslen) {
        cd.aapos = gm.cdslen / 3;
      }
    }
    return cd;
  }
  if (pos >= gm.start && pos < gm.stop) {
    for (let i = 0; i < gm.exon.length; i++) {
      const e = gm.exon[i];
      if (rev) {
        if (e[1] + tempoff <= pos) {
          cd.atexon = i + 1;
          cd.atintron = i;
          break;
        }
        if (e[0] - tempoff <= pos) {
          cd.atexon = i + 1;
          break;
        }
      } else {
        if (e[0] - tempoff > pos) {
          cd.atexon = i + 1;
          cd.atintron = i;
          break;
        }
        if (e[1] + tempoff > pos) {
          cd.atexon = i + 1;
          break;
        }
      }
    }
  }
  let rnapos = 0;
  for (const e of gm.exon) {
    if (rev) {
      if (pos >= e[1]) {
        rnapos += 0.5;
        break;
      }
      if (pos < e[0]) {
        rnapos += e[1] - e[0];
        continue;
      }
      rnapos += e[1] - pos;
      break;
    } else {
      if (pos < e[0]) {
        rnapos += 0.5;
        break;
      }
      if (pos >= e[1]) {
        rnapos += e[1] - e[0];
        continue;
      }
      rnapos += pos - e[0] + 1;
      break;
    }
  }
  cd.rnapos = rnapos;
  if (gm.coding) {
    let utr5len = 0;
    if (gm.utr5) {
      utr5len = gm.utr5.reduce((i, j) => i + j[1] - j[0], 0);
    }
    let utr3len = 0;
    if (gm.utr3) {
      utr3len = gm.utr3.reduce((i, j) => i + j[1] - j[0], 0);
    }
    if (rnapos <= utr5len) {
      cd.aapos = 0;
    } else if (rnapos > utr5len + gm.cdslen) {
      cd.aapos = gm.cdslen / 3;
    } else {
      cd.aapos = Math.ceil((rnapos - utr5len) / 3);
    }
    if (pos < gm.codingstart) {
      let bpoff = 0;
      if (rev) {
        if (gm.utr3) {
          for (const i of gm.utr3) {
            bpoff += Math.max(i[1], pos) - Math.max(i[0], pos);
          }
          cd.atutr3 = {
            total: utr3len,
            off: bpoff
          };
        }
      } else {
        if (gm.utr5) {
          for (const i of gm.utr5) {
            bpoff += Math.min(i[1], pos) - Math.min(i[0], pos);
          }
          cd.atutr5 = {
            total: utr5len,
            off: bpoff
          };
        }
      }
    } else if (pos > gm.codingstop) {
      let bpoff = 0;
      if (rev) {
        if (gm.utr5) {
          for (const i of gm.utr5) {
            bpoff += Math.max(i[1], pos) - Math.max(i[0], pos);
          }
          cd.atutr5 = {
            total: utr5len,
            off: bpoff
          };
        }
      } else {
        if (gm.utr3) {
          for (const i of gm.utr3) {
            bpoff += Math.min(i[1], pos) - Math.min(i[0], pos);
          }
          cd.atutr3 = {
            total: utr3len,
            off: bpoff
          };
        }
      }
    }
  }
  return cd;
}
function aa2gmcoord(aa, gm) {
  if (!Number.isInteger(aa)) return null;
  if (!gm.coding) return null;
  let cds = 0;
  for (const e of gm.coding) {
    if (cds + e[1] - e[0] >= (aa - 1) * 3) {
      if (gm.strand == "+") {
        return e[0] + (aa - 1) * 3 - cds;
      }
      return e[1] - 1 - ((aa - 1) * 3 - cds);
    }
    cds += e[1] - e[0];
  }
  if (gm.strand == "+") return gm.codingstop;
  return gm.codingstart;
}
function rna2gmcoord(pos, gm) {
  if (!Number.isFinite(pos)) return null;
  if (!gm.exon) return null;
  let cum = 0;
  for (const e of gm.exon) {
    if (cum + e[1] - e[0] >= pos) {
      if (gm.strand == "+") {
        return e[0] + pos - cum;
      }
      return e[1] - 1 - pos + cum;
    }
    cum += e[1] - e[0];
  }
  if (gm.strand == "+") return gm.stop;
  return gm.start;
}
export {
  aa2gmcoord,
  genomic2gm,
  rna2gmcoord
};
//# sourceMappingURL=gmcoord.js.map
