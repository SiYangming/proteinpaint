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
const snpeffimpact = {
  HIGH: {
    color: "#f04124",
    label: "HIGH",
    textcolor: "white",
    desc: "SnpEff high impact (e.g. stop_gained, frameshift, splice donor/acceptor)."
  },
  MODERATE: {
    color: "#e99002",
    label: "MODERATE",
    textcolor: "white",
    desc: "SnpEff moderate impact (e.g. missense, in-frame indel)."
  },
  LOW: {
    color: "#5bc0de",
    label: "LOW",
    textcolor: "white",
    desc: "SnpEff low impact (e.g. synonymous)."
  },
  MODIFIER: {
    color: "#ccc",
    label: "MODIFIER",
    desc: "SnpEff modifier (non-coding, regulatory, intronic or intergenic)."
  }
};
const annovarf = {
  exonic: { color: "#d9534f", label: "exonic", textcolor: "white", desc: "Variant overlaps an exon." },
  splicing: { color: "#f0ad4e", label: "splicing", textcolor: "white", desc: "Variant is within 2 bp of a splice site." },
  UTR5: { color: "#5bc0de", label: "UTR5", textcolor: "white", desc: "Variant is in a gene's 5' UTR." },
  UTR3: { color: "#5bc0de", label: "UTR3", textcolor: "white", desc: "Variant is in a gene's 3' UTR." },
  intronic: { color: "#777", label: "intronic", textcolor: "white", desc: "Variant is in an intron." },
  upstream: { color: "#8e6bbf", label: "upstream", desc: "Variant is within 1 kb upstream of a gene." },
  downstream: { color: "#8e6bbf", label: "downstream", desc: "Variant is within 1 kb downstream of a gene." },
  intergenic: { color: "#ccc", label: "intergenic", desc: "Variant is intergenic." }
};
const annovarexonic = {
  "nonsynonymous SNV": { color: "#f04124", label: "nonsynonymous SNV", textcolor: "white", desc: "Nonsynonymous SNV." },
  "synonymous SNV": { color: "#5bc0de", label: "synonymous SNV", textcolor: "white", desc: "Synonymous SNV." },
  "frameshift insertion": { color: "#c9302c", label: "frameshift insertion", textcolor: "white", desc: "Frameshift insertion." },
  "frameshift deletion": { color: "#c9302c", label: "frameshift deletion", textcolor: "white", desc: "Frameshift deletion." },
  "nonframeshift insertion": { color: "#e99002", label: "nonframeshift insertion", textcolor: "white", desc: "Non-frameshift insertion." },
  "nonframeshift deletion": { color: "#e99002", label: "nonframeshift deletion", textcolor: "white", desc: "Non-frameshift deletion." },
  stopgain: { color: "#8e2a24", label: "stopgain", textcolor: "white", desc: "Nonsense SNV introducing a stop codon." },
  startloss: { color: "#8e2a24", label: "startloss", textcolor: "white", desc: "SNV abolishing the start codon." },
  stoploss: { color: "#8e2a24", label: "stoploss", textcolor: "white", desc: "SNV removing the stop codon." }
};
const eqltdirection = {
  positive: { color: "#2e7d32", label: "Positive effect", textcolor: "white", desc: "The stronger allele increases target-gene expression (beta > 0)." },
  negative: { color: "#c62828", label: "Negative effect", textcolor: "white", desc: "The stronger allele decreases target-gene expression (beta < 0)." },
  zero: { color: "#ccc", label: "Zero effect", desc: "Estimated eQTL effect size is zero." }
};
var ricevarmap_OsIRGSP1058_default = {
  isMds3: true,
  dsinfo: [
    { k: "Source", v: "<a href=http://ricevarmap.ncpgr.cn/ target=_blank>RiceVarMap</a>" },
    { k: "Data type", v: "SNV/Indel" },
    { k: "Genome", v: "Oryza sativa IRGSP-1.0" },
    { k: "Panel", v: "rice4k (4000 rice accessions), chr1-chr2 subset" },
    { k: "Functional annotation", v: "Ensembl VEP 116.3 (GFF3, IRGSP-1.0) + SnpEff 5.4c + ANNOVAR (chr1-chr2 refGene)" },
    { k: "eQTL effect", v: "HZAU 333 native MatrixEQTL cis-eQTL beta / t-stat / p-value" }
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
          },
          {
            name: "SnpEff impact",
            key: "SNPEFF_IMPACT",
            categories: snpeffimpact
          },
          {
            name: "SnpEff annotation",
            key: "SNPEFF_ANNOTATION"
          },
          {
            name: "SnpEff gene",
            key: "SNPEFF_GENE"
          },
          {
            name: "SnpEff protein change",
            key: "SNPEFF_HGVSP"
          },
          {
            name: "SnpEff coding change",
            key: "SNPEFF_HGVSC"
          },
          {
            name: "ANNOVAR function",
            key: "ANNOVAR_FUNC",
            categories: annovarf
          },
          {
            name: "ANNOVAR exonic function",
            key: "ANNOVAR_EXONIC_FUNC",
            categories: annovarexonic
          },
          {
            name: "ANNOVAR gene",
            key: "ANNOVAR_GENE"
          },
          {
            name: "ANNOVAR gene detail",
            key: "ANNOVAR_GENE_DETAIL"
          },
          {
            name: "ANNOVAR AA change",
            key: "ANNOVAR_AA_CHANGE"
          },
          { name: "VEP allele", key: "VEP_ALLELE" },
          { name: "VEP symbol", key: "VEP_SYMBOL" },
          { name: "VEP gene ID", key: "VEP_GENE_ID" },
          { name: "VEP feature type", key: "VEP_FEATURE_TYPE" },
          { name: "VEP biotype", key: "VEP_BIOTYPE" },
          { name: "VEP exon", key: "VEP_EXON" },
          { name: "VEP intron", key: "VEP_INTRON" },
          { name: "VEP cDNA position", key: "VEP_CDNA_POSITION" },
          { name: "VEP CDS position", key: "VEP_CDS_POSITION" },
          { name: "VEP codons", key: "VEP_CODONS" },
          { name: "VEP existing variation", key: "VEP_EXISTING_VARIATION" },
          { name: "VEP distance", key: "VEP_DISTANCE" },
          { name: "VEP strand", key: "VEP_STRAND" },
          { name: "VEP flags", key: "VEP_FLAGS" },
          { name: "VEP symbol source", key: "VEP_SYMBOL_SOURCE" },
          { name: "VEP HGNC ID", key: "VEP_HGNC_ID" },
          { name: "VEP source", key: "VEP_SOURCE" },
          { name: "VEP HGVS offset", key: "VEP_HGVS_OFFSET" },
          { name: "VEP all consequences", key: "VEP_ALL_CONSEQ" },
          { name: "VEP all genes", key: "VEP_ALL_GENES" },
          { name: "VEP all transcripts", key: "VEP_ALL_TRANSCRIPTS" },
          { name: "SnpEff gene ID", key: "SNPEFF_GENE_ID" },
          { name: "SnpEff feature type", key: "SNPEFF_FEATURE_TYPE" },
          { name: "SnpEff transcript", key: "SNPEFF_TRANSCRIPT" },
          { name: "SnpEff biotype", key: "SNPEFF_BIOTYPE" },
          { name: "SnpEff rank", key: "SNPEFF_RANK" },
          { name: "SnpEff cDNA position", key: "SNPEFF_CDNA_POS" },
          { name: "SnpEff CDS position", key: "SNPEFF_CDS_POS" },
          { name: "SnpEff AA position", key: "SNPEFF_AA_POS" },
          { name: "SnpEff distance", key: "SNPEFF_DISTANCE" },
          { name: "SnpEff errors/warnings", key: "SNPEFF_ERROR" },
          { name: "SnpEff LOF", key: "SNPEFF_LOF" },
          { name: "SnpEff NMD", key: "SNPEFF_NMD" },
          { name: "eQTL target gene", key: "EQTL_GENE" },
          { name: "eQTL effect beta", key: "EQTL_BETA" },
          { name: "eQTL t-statistic", key: "EQTL_TSTAT" },
          { name: "eQTL p-value", key: "EQTL_PVALUE" },
          { name: "eQTL FDR", key: "EQTL_FDR" },
          { name: "eQTL effect direction", key: "EQTL_DIRECTION", categories: eqltdirection },
          { name: "eQTL pair count", key: "EQTL_PAIR_COUNT" },
          { name: "eQTL all genes", key: "EQTL_ALL_GENES" },
          { name: "eQTL all betas", key: "EQTL_ALL_BETAS" },
          { name: "eQTL all t-statistics", key: "EQTL_ALL_TSTATS" },
          { name: "eQTL all p-values", key: "EQTL_ALL_PVALUES" },
          { name: "eQTL all FDRs", key: "EQTL_ALL_FDRS" }
        ]
      }
    }
  }
};
export {
  ricevarmap_OsIRGSP1058_default as default
};
