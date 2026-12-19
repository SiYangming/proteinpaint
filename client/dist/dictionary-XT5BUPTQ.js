import {
  appInit
} from "./chunk-ACEQJICQ.js";
import "./chunk-WRT7GM5V.js";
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
import "./chunk-2DGBNLMN.js";
import {
  copyMerge,
  getCompInit
} from "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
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
//# sourceMappingURL=dictionary-XT5BUPTQ.js.map
