import {
  DMR_SCAN_ELEMENT_TYPE
} from "./chunk-2DGBNLMN.js";

// plots/gsea/settings/defaults.ts
function isDmrScanRanking(opts) {
  return opts?.elementType === DMR_SCAN_ELEMENT_TYPE || opts?.gsea_params?.daRequest?.element_type === DMR_SCAN_ELEMENT_TYPE;
}
function getDefaultGseaSettings(overrides = {}, opts = {}) {
  const defaults = {
    fdr_cutoff: 0.05,
    num_permutations: 1e3,
    top_genesets: 40,
    pathway: opts?.gsea_params?.pathway ?? void 0,
    geneset_name: null,
    min_gene_set_size_cutoff: 0,
    /* 500 only for a DMR scan's gene-body ranking, where blitzgsea's null fit is unstable above it.
    The server enforces that ceiling on the library before the fit (genesetEnrichment.ts); this
    default only keeps the table's own size filter consistent with it, and daRequest may not be
    known yet when defaults are first built. Every other caller keeps 20,000, because lowering it
    for them would silently drop large GO and Reactome sets from analyses that have always shown
    them. */
    max_gene_set_size_cutoff: isDmrScanRanking(opts) ? 500 : 2e4,
    filter_non_coding_genes: true,
    fdr_or_top: "top",
    gsea_method: "blitzgsea"
  };
  if (JSON.parse(sessionStorage.getItem("optionalFeatures") || "{}")?.gsea_test) {
    defaults.gsea_method = "cerno";
  }
  return Object.assign(defaults, overrides);
}

export {
  getDefaultGseaSettings
};
//# sourceMappingURL=chunk-YRLAQDT5.js.map
