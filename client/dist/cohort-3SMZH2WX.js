import {
  appInit,
  vocabInit
} from "./chunk-DG5GNQSU.js";
import "./chunk-FTRQE7MV.js";
import "./chunk-AHPCXZV3.js";
import "./chunk-BJT3DRV6.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-QCLZ5DUA.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-O3WSBXEW.js";
import "./chunk-PTSFZXIV.js";
import {
  TermTypes
} from "./chunk-2DGBNLMN.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
import "./chunk-HS5PO5ZQ.js";

// termdb/handlers/cohort.ts
var SearchHandler = class {
  init(opts) {
    this.callback = opts.callback;
    this.app = opts.app;
    const holder = opts.holder.append("div").style("padding", "10px 0px");
    const cohorts = this.app.vocabApi.app?.opts?.opts?.cohorts0;
    if (!cohorts?.length) return;
    const terms = cohorts.map((cohort) => {
      const term = {
        id: cohort.id,
        name: cohort.name,
        type: TermTypes.COHORT,
        filter0: cohort.filter,
        isleaf: true,
        parent_id: null
      };
      return term;
    });
    const vocabApi = vocabInit({ vocab: { terms } });
    appInit({
      holder,
      vocabApi,
      state: {
        nav: { header_mode: "hide_search" }
      },
      tree: {
        click_term: (term) => {
          this.callback(term);
        }
      }
    });
  }
};
export {
  SearchHandler
};
//# sourceMappingURL=cohort-3SMZH2WX.js.map
