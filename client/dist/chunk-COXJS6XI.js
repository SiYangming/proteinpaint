import {
  sayerror
} from "./chunk-WUBUTTA3.js";
import {
  TermTypeGroups
} from "./chunk-IOMSXWGE.js";

// termdb/handlers/singleCellCellType.ts
var SearchHandler = class {
  async init(opts) {
    this.validateOpts(opts);
    this.callback = opts.callback;
    this.app = opts.app;
    const holder = opts.holder.append("div").style("padding", "10px 0px");
    const scctTerms = opts.app.vocabApi.termdbConfig?.termType2terms?.[TermTypeGroups.SINGLECELL_CELLTYPE];
    if (!scctTerms?.length) {
      sayerror(
        holder,
        `termType2terms[${TermTypeGroups.SINGLECELL_CELLTYPE}]:[] is required in termdbConfig for singleCellCellType handler`
      );
      return;
    }
    const usecaseConfig = opts.usecase?.specialCase?.config;
    const plots = usecaseConfig?.sample?.plots;
    const isMeta = usecaseConfig?.sample?.isMetaResult;
    const filtered = plots ? scctTerms.filter((t) => plots.includes(t.plot)) : usecaseConfig?.name ? scctTerms.filter((t) => t.plot === usecaseConfig.name) : scctTerms;
    const getLabel = (t) => isMeta || plots?.length == 1 ? t.name : `${t.name} (${t.plot})`;
    const filteredTerms = new Set(
      plots || !usecaseConfig?.name ? filtered.map((t) => ({ ...t, label: getLabel(t) })) : filtered
    );
    for (const t of Array.from(filteredTerms)) {
      holder.append("div").classed("termdiv", true).style("padding", "0px 5px").append("div").classed("termlabel sja_filter_tag_btn sja_tree_click_term ts_pill", true).style("display", "inline-block").style("padding", "5px 8px").style("margin", "1px 0px").style("border-radius", "6px").text(t.label || t.name).on("click", () => {
        const term = this.makeTerm(t, usecaseConfig);
        this.callback(term);
      });
    }
  }
  makeTerm(_term, usecaseConfig) {
    const term = { ..._term };
    if (!term.sample && usecaseConfig?.sample) term.sample = usecaseConfig.sample;
    return term;
  }
  validateOpts(opts) {
    if (opts.callback == null) throw new Error("callback is required");
    if (opts.app == null) throw new Error("app is required");
    if (opts.holder == null) throw new Error("holder is required");
    if (opts.usecase == null) throw new Error("usecase is required");
    if (!opts.app.vocabApi.termdbConfig?.termType2terms)
      throw new Error("termType2terms is required in termdbConfig for singleCellCellType handler");
  }
};

export {
  SearchHandler
};
//# sourceMappingURL=chunk-COXJS6XI.js.map
