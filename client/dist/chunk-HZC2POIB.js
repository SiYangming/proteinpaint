import {
  addGeneSearchbox,
  isoformSelect,
  pickCollectionFraction,
  sayerror
} from "./chunk-WUBUTTA3.js";
import {
  Menu
} from "./chunk-OTH5U3FT.js";
import {
  dofetch3
} from "./chunk-Q5FTV2XM.js";
import {
  ISOFORM_EXPRESSION,
  getColors
} from "./chunk-IOMSXWGE.js";

// termdb/handlers/isoformExpression.ts
var SearchHandler = class {
  constructor() {
    this.currentGene = null;
  }
  init(opts) {
    this.callback = opts.callback;
    this.app = opts.app;
    this.termCollectionSelectionMode = opts.termCollectionSelectionMode;
    const holder = opts.holder.append("div").style("padding", "10px 0px");
    this.dom = {
      errDiv: holder.append("div").style("margin", "5px 0px").style("display", "none")
    };
    const geneSearch = addGeneSearchbox({
      tip: new Menu({ padding: "0px" }),
      genome: opts.genomeObj,
      row: holder,
      searchOnly: "gene",
      callback: async () => {
        try {
          this.dom.errDiv.style("display", "none");
          if (!geneSearch.geneSymbol) throw new Error("No gene selected");
          if (geneSearch.geneSymbol === this.currentGene) return;
          this.currentGene = geneSearch.geneSymbol;
          if (this.dom.isoformDiv) this.dom.isoformDiv.remove();
          this.dom.isoformDiv = holder.append("div");
          await this.showIsoforms(geneSearch.geneSymbol, opts.genomeObj);
        } catch (e) {
          this.dom.errDiv.style("display", "block");
          sayerror(this.dom.errDiv, "Error: " + (e instanceof Error ? e.message : String(e)));
        }
      }
    });
  }
  async showIsoforms(gene, genomeObj) {
    if (!gene) throw new Error("No gene selected");
    const data = await dofetch3("genelookup", { body: { genome: genomeObj.name, input: gene, deep: 1 } });
    if (!data.gmlst?.length) throw new Error(`No isoforms found for ${gene}`);
    const enstCandidates = data.gmlst.filter((gm) => gm.isoform?.startsWith("ENST"));
    if (enstCandidates.length === 0) throw new Error(`No Ensembl transcript isoforms found for ${gene}`);
    const { available } = await dofetch3("termdb/isoformAvailability", {
      body: {
        genome: genomeObj.name,
        dslabel: this.app.vocabApi.vocab.dslabel,
        isoforms: enstCandidates.map((gm) => gm.isoform)
      }
    });
    const availableSet = new Set(available || []);
    const enstModels = enstCandidates.filter((gm) => availableSet.has(gm.isoform));
    if (enstModels.length === 0) throw new Error(`No isoforms with data found for ${gene}`);
    if (gene !== this.currentGene) return;
    const div = this.dom.isoformDiv;
    div.append("div").style("margin-bottom", "8px").style("opacity", 0.65).text(`${gene} \u2014 select isoform(s):`);
    isoformSelect({
      holder: div,
      allgm: enstModels,
      multiSelect: true,
      // a single checked isoform yields an individual term, 2+ yield a collection
      getSubmitLabel: (selectedCount) => selectedCount === 1 ? "Select One Isoform" : `Create Collection (${selectedCount})`,
      onMultiSelect: (selected) => {
        if (selected.length === 1) {
          this.selectIsoform(selected[0].isoform, gene);
        } else {
          this.selectCollection(selected, gene);
        }
      }
    });
  }
  getUnit() {
    return this.app.vocabApi.termdbConfig.queries.isoformExpression?.unit || "TPM";
  }
  selectIsoform(isoform, gene) {
    const name = `${isoform} ${this.getUnit()}`;
    this.callback({ isoform, gene, name, type: ISOFORM_EXPRESSION });
  }
  selectCollection(gms, gene) {
    const unit = this.getUnit();
    const termlst = gms.map((gm) => ({
      id: gm.isoform,
      name: gm.isoform,
      type: ISOFORM_EXPRESSION,
      isoform: gm.isoform
    }));
    const colorScale = getColors(termlst.length);
    const term = {
      type: "termCollection",
      isCustom: true,
      memberType: "numeric",
      name: `${gene} Isoforms (${unit})`,
      termlst,
      propsByTermId: Object.fromEntries(termlst.map((term2) => [term2.id, { color: colorScale(term2.id) }])),
      isleaf: true
    };
    if (this.termCollectionSelectionMode === "fraction") {
      if (!this.dom?.isoformDiv) throw new Error("isoform result holder is missing");
      this.dom.fractionDiv?.remove();
      this.dom.fractionDiv = this.dom.isoformDiv.append("div").style("margin-top", "10px");
      pickCollectionFraction({
        holder: this.dom.fractionDiv,
        term,
        callback: (tw) => this.callback(tw)
      });
      return;
    }
    this.callback(term);
  }
};
function filterIsoforms(gmlst, availableItems) {
  const itemSet = new Set(availableItems);
  return gmlst.filter((gm) => gm.isoform?.startsWith("ENST") && (itemSet.size === 0 || itemSet.has(gm.isoform)));
}

export {
  SearchHandler,
  filterIsoforms
};
//# sourceMappingURL=chunk-HZC2POIB.js.map
