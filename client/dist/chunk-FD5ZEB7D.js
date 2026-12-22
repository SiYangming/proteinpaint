import {
  addGeneSearchbox,
  getSCGEunit,
  getSampleAssayInfo
} from "./chunk-DG5GNQSU.js";
import {
  Menu
} from "./chunk-AHPCXZV3.js";
import {
  SINGLECELL_GENE_EXPRESSION
} from "./chunk-2DGBNLMN.js";

// termdb/handlers/singleCellGeneExpression.ts
var SearchHandler = class {
  async init(opts) {
    this.validateOpts(opts);
    this.callback = opts.callback;
    this.app = opts.app;
    const sample = opts.usecase?.specialCase?.config?.sample;
    const { genes: geneList } = await getSampleAssayInfo(this.app.vocabApi, sample);
    const holder = opts.holder.append("div").style("padding", "10px 0px");
    const geneSearch = addGeneSearchbox({
      tip: new Menu({ padding: "0px" }),
      genome: opts.genomeObj,
      geneList,
      row: holder,
      searchOnly: "gene",
      callback: () => this.selectGene(geneSearch.geneSymbol, sample)
    });
  }
  /**TODO: scge tw handler will validate that a sample is included. Need to resolve issue
   * with sample info not included.*/
  async selectGene(gene, sample) {
    if (!gene) throw new Error("No gene selected");
    const unit = getSCGEunit(this.app.vocabApi);
    const name = `${gene} ${unit}`;
    this.callback({ gene, name, type: SINGLECELL_GENE_EXPRESSION, sample });
  }
  validateOpts(opts) {
    if (opts.callback == null) throw new Error("callback is required");
    if (opts.app == null) throw new Error("app is required");
    if (opts.holder == null) throw new Error("holder is required");
    if (opts.genomeObj == null) throw new Error("genomeObj is required");
    if (opts.usecase == null) throw new Error("usecase is required");
    if (!opts.usecase?.specialCase?.config?.sample) {
      throw new Error("usecase.specialCase.config.sample is required for singleCellGeneExpression handler");
    }
  }
};

export {
  SearchHandler
};
//# sourceMappingURL=chunk-FD5ZEB7D.js.map
