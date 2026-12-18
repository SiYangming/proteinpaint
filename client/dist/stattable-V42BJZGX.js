import {
  PlotBase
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

// plots/stattable.js
var TdbStatTable = class _TdbStatTable extends PlotBase {
  static type = "stattable";
  constructor(opts, api) {
    super(opts, api);
    this.type = _TdbStatTable.type;
  }
  async init() {
    this.dom = {
      div: this.opts.holder.append("div").style("margin", "10px")
    };
    setRenderers(this);
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) {
      throw `No plot with id='${this.id}' found. Did you set this.id before this.api = getComponentApi(this)?`;
    }
    return {
      activeCohort: appState.activeCohort,
      termfilter: appState.termfilter,
      config: {
        term: config.term,
        term0: config.term0,
        term2: config.term2,
        settings: {
          common: config.settings.common,
          barchart: config.settings.barchart
        }
      },
      filter: appState.termfilter.filter
    };
  }
  async main() {
    try {
      this.config = structuredClone(this.state.config);
      if (this.state.isVisible) {
        const reqOpts = this.getDataRequestOpts();
        const data = await this.vocabApi.getNestedChartSeriesData(reqOpts);
        this.app.vocabApi.syncTermData(this.state.config, data);
      }
      if (!this.state.isVisible || !this.data || !this.data.boxplot) {
        this.dom.div.style("display", "none");
        return;
      }
      this.render(this.data);
    } catch (e) {
      throw e;
    }
  }
  // creates an opts object for the vocabApi.getNestedChartsData()
  getDataRequestOpts() {
    const c = this.config;
    const opts = { term: c.term, filter: this.state.termfilter.filter };
    if (c.term2) opts.term2 = c.term2;
    if (c.term0) opts.term0 = c.term0;
    return opts;
  }
};
function setRenderers(self) {
  self.render = function(data) {
    self.dom.div.style("display", "block").selectAll("*").remove();
    let exposed_data = "";
    const sd = data.boxplot.sd ? " (" + data.boxplot.sd.toFixed(2) + ") " : "";
    let rows = "";
    if (Number.isFinite(data.boxplot.min)) {
      rows += "<tr><td>Minimum</td><td>" + data.boxplot.min.toFixed(2) + "</td></tr>";
    }
    if (Number.isFinite(data.boxplot.max)) {
      rows += "<tr><td>Maximum</td><td>" + data.boxplot.max.toFixed(2) + "</td></tr>";
    }
    rows += "<tr><td>Mean (SD)</td><td>" + data.boxplot.mean.toFixed(2) + sd + "</td></tr>";
    if ("p50" in data.boxplot) {
      rows += "<tr><td>Median (IQR)</td><td>" + data.boxplot.p50.toFixed(2) + " (" + data.boxplot.iqr.toFixed(2) + ") </td></tr><tr><td>5th Percentile</td><td>" + data.boxplot.p05.toFixed(2) + "</td></tr><tr><td>25th Percentile</td><td>" + data.boxplot.p25.toFixed(2) + "</td></tr><tr><td>75th Percentile</td><td>" + data.boxplot.p75.toFixed(2) + "</td></tr><tr><td>95th Percentile</td><td>" + data.boxplot.p95.toFixed(2) + "</td></tr>";
    }
    self.dom.div.html("<table><tr><th></th><th>Value</th></tr>" + exposed_data + rows + "</table>");
    self.dom.div.selectAll("td, th, table").style("border", "1px solid black").style("padding", "0").style("border-collapse", "collapse");
    self.dom.div.selectAll("th, td").style("padding", "2px 10px");
  };
}
var statTableInit = getCompInit(TdbStatTable);
export {
  statTableInit
};
//# sourceMappingURL=stattable-V42BJZGX.js.map
