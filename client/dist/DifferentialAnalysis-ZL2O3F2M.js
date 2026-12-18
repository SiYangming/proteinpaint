import {
  getDefaultGseaSettings
} from "./chunk-F2GC6YUW.js";
import {
  getDefaultVolcanoSettings,
  validateVolcanoSettings
} from "./chunk-LKZPCZUQ.js";
import {
  DATermTypes,
  PlotBase,
  Tabs,
  enabledTermTypes,
  findVolcanoHandler,
  formatHeaderText
} from "./chunk-WUBUTTA3.js";
import {
  importPlot
} from "./chunk-QDZDBASA.js";
import {
  Menu
} from "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import {
  termType2label
} from "./chunk-X342RRJA.js";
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

// plots/diffAnalysis/view/DiffAnalysisView.ts
var DiffAnalysisView = class {
  constructor(app, config, dom) {
    this.app = app;
    this.config = config;
    this.dom = dom;
    setRenderers(this);
    this.tabsData = this.getTabsOptions(this);
    this.tabs = new Tabs({ holder: this.dom.tabsDiv, tabs: this.tabsData });
    this.tabs.main();
  }
  update(plotConfig) {
    const activeTabIndex = this.tabsData.findIndex((tab) => tab.id == plotConfig.childType);
    this.tabs.update(activeTabIndex);
  }
};
function setRenderers(self) {
  self.getTabsOptions = (self2) => {
    const tabs = [
      {
        active: self2.config.childType === "volcano",
        id: "volcano",
        label: "Volcano",
        isVisible: () => true,
        // isVisible: () => self.config.termType === TermTypes.GENE_EXPRESSION,
        getPlotConfig: () => {
          return {
            childType: "volcano"
          };
        },
        callback: self2.tabCallback
      },
      {
        active: self2.config.childType === "gsea",
        id: "gsea",
        label: "Gene Set Enrichment Analysis",
        /* GSEA ranks the analysis' rows as genes, so a data type whose rows are not genes, such as
        splicing clusters, offers none. One with no volcano handler has no analysis to rank,
        and is left to fail in the volcano, as it did before handlers. Hidden too when the server
        cannot run any GSEA method. */
        isVisible: () => {
          const unavailable = self2.app.vocabApi?.termdbConfig?.unavailable || [];
          if (["blitzgsea", "cerno"].every((m) => unavailable.includes(m))) return false;
          return findVolcanoHandler(self2.config.termType)?.gsea ?? true;
        },
        // isVisible: () => self.config.termType === TermTypes.GENE_EXPRESSION,
        getPlotConfig: () => {
          return {
            childType: "gsea"
          };
        },
        callback: self2.tabCallback
      }
    ];
    return tabs;
  };
  self.tabCallback = async (event, tab) => {
    if (!event || !tab || !tab.id) return;
    const plotConfig = tab.getPlotConfig();
    await self.app.dispatch({
      type: "plot_edit",
      id: self.config.id,
      config: plotConfig
    });
  };
}

// plots/diffAnalysis/DifferentialAnalysis.ts
var { SINGLECELL_CELLTYPE } = DATermTypes;
var DifferentialAnalysis = class _DifferentialAnalysis extends PlotBase {
  static {
    this.type = "differentialAnalysis";
  }
  constructor(opts, api) {
    super(opts, api);
    this.type = _DifferentialAnalysis.type;
    this.components = {
      plots: {}
    };
    this.termType = opts.termType;
    const holder = opts.holder.classed("sjpp-diff-analysis-main", true);
    const controls = opts.controls ? holder : holder.append("div");
    const div = holder.append("div").style("padding", "5px").style("display", "inline-block").style("vertical-align", "top");
    const errdiv = div.append("div").attr("class", "sja_errorbar").style("display", "none");
    const tabsDiv = div.append("div").attr("id", "sjpp-diff-analysis-tabs").style("display", "inline-block");
    const plots = div.append("div").attr("id", "sjpp-diff-analysis-tabs-content");
    this.dom = {
      controls: controls.style("display", "inline-block"),
      div,
      errdiv,
      tabsDiv,
      plots,
      tip: new Menu({ padding: "" })
    };
    if (opts.header) this.dom.header = opts.header;
    this.plotsControlsDiv = {};
    this.plotsDiv = {};
    if (opts.parentId) this.parentId = opts.parentId;
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) {
      throw new Error(
        `No plot with id='${this.id}' found. Did you set this.id before this.api = getComponentApi(this)?`
      );
    }
    return {
      config
    };
  }
  reactsTo(action) {
    if (action.type.startsWith("plot_")) {
      return action.id === this.id || action.id == this.parentId;
    }
    if (action.type.startsWith("filter")) return true;
    if (action.type.startsWith("cohort")) return true;
    if (action.type == "app_refresh") return true;
  }
  async init(appState) {
    const state = this.getState(appState);
    const config = structuredClone(state.config);
    this.plotTabs = new DiffAnalysisView(this.app, config, this.dom);
    if (this.dom.header) {
      const text = config?.headerText || (config.tw?.term?.name ?? "");
      const typeStr = termType2label(config.termType).toUpperCase();
      formatHeaderText({
        header: this.dom.header,
        chartType: `DIFFERENTIAL ${typeStr} ANALYSIS`,
        text
      });
    }
  }
  async setComponent(config) {
    this.plotsControlsDiv[config.childType] = this.dom.controls.append("div");
    this.plotsDiv[config.childType] = this.dom.plots.append("div");
    const opts = {
      app: this.app,
      holder: this.plotsDiv[config.childType],
      id: this.id,
      parent: this.api,
      controls: this.plotsControlsDiv[config.childType],
      termType: config.termType,
      /* the volcano hides the tabs when its analysis fails: the other tabs (GSEA) are run off
      that analysis, and there is nothing to switch to */
      showTabs: (show) => this.dom.tabsDiv.style("display", show ? "inline-block" : "none")
    };
    const _ = await importPlot(config.childType, `unsupported childType='${config.childType}'`);
    this.components.plots[config.childType] = await _.componentInit(opts);
  }
  async main() {
    const config = structuredClone(this.state.config);
    if (config.chartType != this.type) return;
    if (!this.components.plots[config.childType]) await this.setComponent(config);
    for (const childType in this.components.plots) {
      const chart = this.components.plots[childType];
      if (chart.type != config.childType) {
        this.plotsDiv[chart.type].style("display", "none");
        this.plotsControlsDiv[chart.type].style("display", "none");
      }
    }
    this.plotsDiv[config.childType].style("display", "");
    this.plotsControlsDiv[config.childType].style("display", "");
    if (this.plotTabs) this.plotTabs.update(config);
  }
};
var DiffAnalysisInit = getCompInit(DifferentialAnalysis);
var componentInit = DiffAnalysisInit;
function getPlotConfig(opts, app) {
  if (!opts.termType) throw new Error(".termType is required");
  if (!enabledTermTypes.has(opts.termType))
    throw new Error(`termType = '${opts.termType}' not supported by Differential Analysis`);
  const config = {
    chartType: "differentialAnalysis",
    childType: "volcano",
    termType: opts.termType,
    settings: {},
    highlightedData: opts.highlightedData || [],
    hidePlotFilter: true
    //TODO: Support filtering and reactivity in child plots
  };
  if (opts?.tw?.term?.name && opts.headerText)
    throw new Error("Cannot provide both tw.term.name and headerText. Please choose one to use as the plot title.");
  if (opts.termType == SINGLECELL_CELLTYPE) {
    Object.assign(config, {
      categoryName: opts.categoryName || "",
      termId: opts.termId || "",
      sample: opts.sample || { sID: "", eID: "" }
    });
  }
  config.settings.volcano = getDefaultVolcanoSettings(opts.overrides, { ...opts, app: opts.app || app });
  config.settings.gsea = getDefaultGseaSettings(opts.overrides, {
    ...opts,
    elementType: opts.settings?.volcano?.elementType || config.settings.volcano.elementType
  });
  validateVolcanoSettings(config, opts);
  return copyMerge(config, opts);
}
export {
  DiffAnalysisInit,
  componentInit,
  getPlotConfig
};
//# sourceMappingURL=DifferentialAnalysis-ZL2O3F2M.js.map
