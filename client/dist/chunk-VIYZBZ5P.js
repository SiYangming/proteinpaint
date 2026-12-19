import {
  addGeneSearchbox,
  first_genetrack_tolist,
  getTermSampleTypes,
  makeDNAMethRegionTerm,
  mayRenderSampleTypeRow,
  sayerror
} from "./chunk-ACEQJICQ.js";
import {
  Menu
} from "./chunk-AHPCXZV3.js";

// termdb/handlers/dnaMethylation.ts
var SearchHandler = class {
  init(opts) {
    this.opts = opts;
    this.callback = opts.callback;
    this.app = opts.app;
    const holder = opts.holder.append("div").style("margin", "10px 0px");
    this.dom = {};
    this.sampleTypeSelect = mayRenderSampleTypeRow(holder.append("div"), this.query, this.app.vocabApi.termdbConfig);
    this.dom.errDiv = holder.append("div").style("margin", "5px 0px").style("display", "none");
    this.dom.geneSearchDiv = holder.append("div");
    this.dom.blockDiv = holder.append("div").style("display", "none").style("margin", "15px 4px");
    const geneSearch = addGeneSearchbox({
      tip: new Menu({ padding: "0px" }),
      genome: opts.genomeObj,
      row: this.dom.geneSearchDiv,
      callback: async () => {
        try {
          this.dom.errDiv.style("display", "none");
          await this.handleGeneSearch(geneSearch);
        } catch (e) {
          this.dom.errDiv.style("display", "block");
          sayerror(this.dom.errDiv, "Error: " + (e.message || e));
          if (e.stack) console.log(e.stack);
        }
      }
    });
  }
  async handleGeneSearch(geneSearch) {
    if (geneSearch.geneSymbol) {
      const { chr, start, stop } = geneSearch;
      this.blockInstance = await embedRegionPicker({
        holder: this.dom.blockDiv,
        genomeObj: this.opts.genomeObj,
        chr,
        start,
        stop,
        debug: this.opts.debug,
        onSubmit: async (region) => {
          const term = this.makeTerm(region);
          if (term) await this.callback(term);
        }
      });
    } else if (geneSearch.chr && Number.isInteger(geneSearch.start) && Number.isInteger(geneSearch.stop)) {
      const { chr } = geneSearch;
      let { start, stop } = geneSearch;
      if (geneSearch.actualposition?.len <= 1) {
        start = geneSearch.actualposition.position;
        stop = start + 1;
      }
      const term = this.makeTerm({ chr, start, stop });
      if (term) await this.callback(term);
    } else {
      throw new Error("invalid gene search input");
    }
  }
  makeTerm(opts) {
    return makeMethylationRegionTerm(this.sampleTypeSelect, this.app.vocabApi, opts);
  }
  get query() {
    return this.app.vocabApi.termdbConfig?.queries.dnaMethylation;
  }
};
async function embedRegionPicker(opts) {
  const { holder, genomeObj, chr, start, stop } = opts;
  if (!chr || !Number.isInteger(start) || !Number.isInteger(stop)) throw new Error("unable to retrieve gene coordinate");
  holder.selectAll("*").remove();
  holder.style("display", "block");
  holder.append("div").style("opacity", 0.6).text("Navigate genome browser to desired region");
  const arg = {
    holder,
    genome: genomeObj,
    // genome obj
    chr,
    start,
    stop,
    tklst: [],
    nobox: true,
    width: 500,
    hidegenelegend: true,
    debugmode: opts.debug
  };
  first_genetrack_tolist(genomeObj, arg.tklst);
  const _ = await import("./block-KF6WWLMG.js");
  const blockInstance = new _.Block(arg);
  holder.append("div").attr("data-testid", "sjpp-dnaMethylation-submitDiv").style("margin", "10px 0px").append("button").style("border", "none").style("border-radius", "20px").style("padding", "10px 15px").text("Submit Region").on("click", async () => {
    const { chr: chr2, start: start2, stop: stop2 } = blockInstance.rglst[0];
    await opts.onSubmit({ chr: chr2, start: start2, stop: stop2 });
  });
  return blockInstance;
}
function makeMethylationRegionTerm(sampleTypeSelect, vocabApi, region) {
  const query = vocabApi.termdbConfig?.queries.dnaMethylation;
  const termSampleTypes = getTermSampleTypes(sampleTypeSelect, query, vocabApi.termdbConfig);
  if (!termSampleTypes) return;
  return makeDNAMethRegionTerm(region, vocabApi, termSampleTypes);
}

export {
  SearchHandler,
  embedRegionPicker,
  makeMethylationRegionTerm
};
//# sourceMappingURL=chunk-VIYZBZ5P.js.map
