import {
  appInit
} from "./chunk-DG5GNQSU.js";
import {
  TermTypes
} from "./chunk-2DGBNLMN.js";

// termdb/handlers/ssGSEA.ts
var SearchHandler = class {
  async init(opts) {
    this.callback = opts.callback;
    this.app = opts.app;
    const genesetDbName = Object.keys(opts.genomeObj.termdbs || {})[0];
    if (!genesetDbName) throw "genesetDbName missing";
    await appInit({
      holder: opts.holder,
      state: {
        dslabel: genesetDbName,
        genome: opts.genomeObj.name,
        nav: { header_mode: "search_only" }
      },
      tree: {
        click_term: (term) => {
          this.callback({ id: term.id, type: TermTypes.SSGSEA, name: term.name });
        }
      }
    });
    opts.holder.select("input.tree_search").attr("data-testid", "sjpp-ssgsea-search");
  }
};

export {
  SearchHandler
};
//# sourceMappingURL=chunk-7GADE3LT.js.map
