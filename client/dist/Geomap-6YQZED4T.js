import {
  renderGeomap
} from "./chunk-74GGDQRW.js";
import {
  PlotBase
} from "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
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

// plots/geomap/Geomap.ts
var Geomap = class _Geomap extends PlotBase {
  static {
    this.type = "geomap";
  }
  constructor(opts, api) {
    super(opts, api);
    this.type = _Geomap.type;
    const holder = opts.holder.append("div").style("padding", "10px");
    this.dom = {
      holder,
      header: opts.header,
      controls: opts.controls,
      tip: new Menu({ padding: "9px 11px" })
    };
    if (this.dom.header) this.dom.header.html("Site Map");
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) throw `No plot with id='${this.id}' found`;
    return { config };
  }
  reactsTo(action) {
    if (action.type.startsWith("plot_")) return action.id === this.id;
    return true;
  }
  async main() {
    const geomap = this.state.config.geomap;
    renderGeomap(this.dom.holder, geomap, this.dom.tip);
  }
};
var componentInit = getCompInit(Geomap);
async function getPlotConfig(opts, app) {
  const fromDs = app?.vocabApi?.termdbConfig?.geomap;
  const config = {
    chartType: "geomap",
    // the map is not filtered by dictionary terms, so hide the per-plot filter UI
    hidePlotFilter: true,
    geomap: fromDs ? structuredClone(fromDs) : { sites: [] }
  };
  return copyMerge(config, opts);
}
export {
  componentInit,
  getPlotConfig
};
//# sourceMappingURL=Geomap-6YQZED4T.js.map
