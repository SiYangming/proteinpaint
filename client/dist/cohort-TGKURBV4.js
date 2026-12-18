import {
  appInit,
  vocabInit
} from "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import {
  TermTypes
} from "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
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
//# sourceMappingURL=cohort-TGKURBV4.js.map
