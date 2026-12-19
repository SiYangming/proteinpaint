import {
  renderGeomap
} from "./chunk-H6M7VJMU.js";
import "./chunk-ION2P2MV.js";
import "./chunk-CZBJV2PQ.js";
import {
  PlotBase
} from "./chunk-ACEQJICQ.js";
import "./chunk-WRT7GM5V.js";
import {
  Menu
} from "./chunk-AHPCXZV3.js";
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
//# sourceMappingURL=Geomap-4D67BDAS.js.map
