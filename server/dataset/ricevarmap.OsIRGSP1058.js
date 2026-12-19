const rvmclass = {
  Common: {
    color: "#43ac6a",
    label: "Common",
    textcolor: "white",
    desc: "Allele frequency >= 5% in the rice4k 4000-accession panel."
  },
  Low_frequency: {
    color: "#5bc0de",
    label: "Low frequency",
    textcolor: "white",
    desc: "Allele frequency 1%-5% in the rice4k 4000-accession panel."
  },
  Rare: {
    color: "#e99002",
    label: "Rare",
    textcolor: "white",
    desc: "Allele frequency < 1% in the rice4k 4000-accession panel."
  }
};
const vepimpact = {
  HIGH: {
    color: "#f04124",
    label: "HIGH",
    textcolor: "white",
    desc: "High impact consequence (e.g. stop_gained, frameshift, splice donor/acceptor)."
  },
  MODERATE: {
    color: "#e99002",
    label: "MODERATE",
    textcolor: "white",
    desc: "Moderate impact consequence (e.g. missense, in-frame indel)."
  },
  LOW: {
    color: "#5bc0de",
    label: "LOW",
    textcolor: "white",
    desc: "Low impact consequence (e.g. synonymous)."
  },
  MODIFIER: {
    color: "#ccc",
    label: "MODIFIER",
    desc: "Modifier consequence (non-coding, regulatory, intronic or intergenic)."
  }
};
var ricevarmap_OsIRGSP1058_default = {
  isMds3: true,
  dsinfo: [
    { k: "Source", v: "<a href=http://ricevarmap.ncpgr.cn/ target=_blank>RiceVarMap</a>" },
    { k: "Data type", v: "SNV/Indel" },
    { k: "Genome", v: "Oryza sativa IRGSP-1.0" },
    { k: "Panel", v: "rice4k (4000 rice accessions), chr1-chr2 subset" },
    { k: "Functional annotation", v: "Ensembl VEP 116.3 (GFF3, IRGSP-1.0)" }
  ],
  genome: "OsIRGSP1058",
  queries: {
    snvindel: {
      forTrack: true,
      byrange: {
        bcffile: "OsIRGSP1058/ricevarmap.OsIRGSP1058.bcf.gz",
        infoFields: [
          {
            name: "Allele frequency class",
            key: "RVM_CLASS",
            categories: rvmclass
          },
          {
            name: "RiceVarMap_AF",
            key: "RiceVarMap_AF"
          },
          {
            name: "VEP impact",
            key: "VEP_IMPACT",
            categories: vepimpact
          },
          {
            name: "VEP consequence",
            key: "VEP_CONSEQ"
          },
          {
            name: "VEP gene",
            key: "VEP_GENE"
          },
          {
            name: "Protein change (HGVSp)",
            key: "VEP_HGVSP"
          },
          {
            name: "Coding change (HGVSc)",
            key: "VEP_HGVSC"
          },
          {
            name: "Protein position",
            key: "VEP_PROTEIN_POSITION"
          }
        ]
      }
    }
  }
};
export {
  ricevarmap_OsIRGSP1058_default as default
};
