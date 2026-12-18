import { vepinfo, dtsnvindel, mclassnonstandard } from "./common.js";
function parse_CSQ(str, header, m) {
  if (!header) {
    return null;
  }
  for (const thisannotation of str.split(",")) {
    const lst = thisannotation.replace(/&/g, ",").split("|");
    const o = {};
    for (let i = 0; i < header.length; i++) {
      if (lst[i]) {
        o[header[i].name] = lst[i];
      }
    }
    if (!o.Allele) {
      continue;
    }
    let allele = null;
    for (const a of m.mlst || m.alleles) {
      if (a.allele_original == o.Allele) {
        allele = a;
        break;
      }
    }
    if (!allele) {
      if (o.Allele == "-") {
        if (m.mlst) {
          if (m.mlst.length == 1) {
            allele = m.mlst[0];
          }
        } else if (m.alleles) {
          if (m.alleles.length == 1) {
            allele = m.alleles[0];
          }
        }
      } else {
        for (const a of m.mlst || m.alleles) {
          if (a.allele_original.substr(1) == o.Allele) {
            allele = a;
            break;
          }
        }
      }
      if (!allele) {
        continue;
      }
    }
    if (!allele.csq) {
      allele.csq = [];
    }
    allele.csq.push(o);
    o._gene = o.SYMBOL || o.Gene;
    if (o.Feature_type && o.Feature_type == "Transcript") {
      o._isoform = o.Feature.split(".")[0];
    } else {
      o._isoform = o._gene;
    }
    if (o.Consequence) {
      const [dt, cls, rank] = vepinfo(o.Consequence);
      o._dt = dt;
      o._class = cls;
      o._csqrank = rank;
    } else {
      o._dt = dtsnvindel;
      o._class = mclassnonstandard;
    }
    if (o.HGVSp) {
      o._mname = decodeURIComponent(o.HGVSp.substr(o.HGVSp.indexOf(":") + 1));
    } else if (o.Protein_position && o.Amino_acids) {
      o._mname = decodeURIComponent(o.Protein_position + o.Amino_acids);
    } else if (o.HGVSc) {
      o._mname = o.HGVSc.substr(o.HGVSc.indexOf(":") + 1);
    } else if (o.Existing_variation) {
      o._name = o.Existing_variation;
    }
  }
  return true;
}
export {
  parse_CSQ
};
//# sourceMappingURL=vcf.csq.js.map
