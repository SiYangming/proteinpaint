import {
  SunburstChart,
  getPlotConfig
} from "./chunk-NEFTZDSW.js";
import {
  DEFAULT_RINGS,
  LINK,
  TEXT_DARK
} from "./chunk-J7VXPUOB.js";
import "./chunk-WUBUTTA3.js";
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
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/sunburst/aboutSunburst.ts
var AboutSunburst = class {
  constructor(holder, app, onOpen) {
    this.app = app;
    this.onOpen = onOpen;
    const div = holder.append("div").attr("data-testid", "sjpp-about-sunburst").style("white-space", "normal");
    this.chart = new SunburstChart({
      holder: div,
      app,
      // the Rings box and the stats close to the chart, 12px from it on both sides
      gap: 6,
      // a plot of the selection is shown in the plots tab, as the About tab's launch items are
      beforeLaunch: () => app.dispatch({ type: "tab_set", activeTab: 1 })
    });
  }
  /** draw the counts of the app state's filter, unless they are shown already */
  async update(appState) {
    const termfilter = appState.termfilter;
    const sig = JSON.stringify(termfilter);
    if (sig == this.filterShown) return;
    this.filterShown = sig;
    this.ringsLoaded ??= getPlotConfig({}, this.app).then((config) => {
      this.twLst = config.twLst;
      this.renderRings();
      return config.twLst;
    });
    let twLst;
    try {
      twLst = await this.ringsLoaded;
    } catch (e) {
      this.ringsLoaded = void 0;
      this.filterShown = void 0;
      this.chart.dom.errdiv.style("display", "").text(e?.message || String(e));
      return;
    }
    this.chart.renderer.setRings(appState.termdbConfig?.sunburst?.visibleRings ?? DEFAULT_RINGS);
    const drawn = await this.chart.update({
      genome: appState.vocab.genome,
      dslabel: appState.vocab.dslabel,
      twLst,
      termfilter,
      colors: appState.termdbConfig?.sunburst?.colors
    });
    if (drawn === false && this.filterShown == sig) this.filterShown = void 0;
  }
  /** one line per ring with its term name, then the link to the full chart */
  renderRings() {
    for (const [i, tw] of this.twLst.entries()) {
      this.chart.ringLine(i).append("div").style("font-size", ".9em").style("color", TEXT_DARK).style("overflow", "hidden").style("white-space", "nowrap").style("text-overflow", "ellipsis").attr("title", tw.term.name).text(tw.term.name);
    }
    this.chart.dom.rings.body.append("div").attr("data-testid", "sjpp-about-sunburst-open").attr("role", "button").style("margin-top", "10px").style("font-size", ".85em").style("color", LINK).style("cursor", "pointer").text("Edit rings in the full chart \u203A").attr("tabindex", 0).on("click", this.onOpen).on("keydown", (event) => {
      if (event.key == "Enter" || event.key == " ") {
        event.preventDefault();
        this.onOpen();
      }
    });
    this.chart.markShownRings();
  }
};
export {
  AboutSunburst
};
//# sourceMappingURL=aboutSunburst-2ZWZPPYD.js.map
