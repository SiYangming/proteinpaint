/*
RiceVarMap dataset for Oryza sativa IRGSP-1.0 (OsIRGSP1058).

The BCF is a subset of the rice4k 4000-accession genotype resource. Allele
frequency is calculated from the rice4k panel and grouped into categorical
classes for display and filtering.
*/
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

var ricevarmap_OsIRGSP1058_default = {
  isMds3: true,
  dsinfo: [
    { k: "Source", v: "<a href=http://ricevarmap.ncpgr.cn/ target=_blank>RiceVarMap</a>" },
    { k: "Data type", v: "SNV/Indel" },
    { k: "Genome", v: "Oryza sativa IRGSP-1.0" },
    { k: "Panel", v: "rice4k (4000 rice accessions), chr1-chr2 subset" }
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
          }
        ]
      }
    }
  }
};

export { ricevarmap_OsIRGSP1058_default as default };
