import {
  appInit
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
import "./chunk-IOMSXWGE.js";
import {
  copyMerge,
  getCompInit
} from "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/dictionary.js
var MassDict = class _MassDict {
  static type = "tree";
  constructor(opts) {
    this.type = _MassDict.type;
    this.dom = {
      holder: opts.holder.style("padding", "20px").attr("data-testid", "sjpp-dictionary-tree"),
      header: opts.header
    };
  }
  async init(appState) {
    const config = appState.plots.find((p) => p.id === this.id) || {};
    const opts = {
      vocabApi: this.app.vocabApi,
      holder: this.dom.holder,
      state: this.getState(appState),
      tree: {
        click_term: (_term) => {
          const term = _term.term || _term;
          const _config = Object.assign({}, config?.spawnConfig, {
            chartType: term.type == "survival" ? "survival" : "summary",
            term: _term.term ? _term : { term }
          });
          this.app.dispatch({
            type: "plot_create",
            config: _config
          });
          this.app.dispatch({
            type: "plot_delete",
            id: this.id
          });
        }
      }
    };
    if (config?.tree?.usecase) {
      opts.tree.usecase = config.tree.usecase;
    }
    this.dom.holder.style("position", "relative");
    const loadingDiv = this.dom.holder.append("div").attr("class", "sjpp-loading-overlay").style("display", "");
    loadingDiv.append("div").attr("class", "sjpp-spinner");
    try {
      this.tree = await appInit(opts);
    } finally {
      loadingDiv.remove();
    }
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id) || {};
    const tree = { usecase: { target: "dictionary" } };
    if (config?.tree?.usecase?.specialCase) {
      tree.usecase.specialCase = config.tree.usecase.specialCase;
    }
    return {
      tree,
      vocab: appState.vocab,
      activeCohort: appState.activeCohort,
      termfilter: appState.termfilter,
      selectdTerms: appState.selectedTerms,
      customTerms: appState.customTerms
    };
  }
  main() {
    if (this.dom.header) this.dom.header.text("Data Variables");
    this.tree.dispatch({
      type: "app_refresh",
      state: this.state
    });
  }
};
var dictInit = getCompInit(MassDict);
var componentInit = dictInit;
function getPlotConfig(opts, app) {
  const config = { hidePlotFilter: true };
  return copyMerge(config, opts);
}
export {
  componentInit,
  dictInit,
  getPlotConfig
};
//# sourceMappingURL=dictionary-A74Z3IG2.js.map
