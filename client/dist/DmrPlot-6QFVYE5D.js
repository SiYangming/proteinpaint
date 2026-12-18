import {
  DmrViewModel
} from "./chunk-65KGERFQ.js";
import {
  PlotBase,
  startElapsedTimer,
  table2col
} from "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import {
  dofetch3,
  formatElapsedTime
} from "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import {
  HYPER_COLOR,
  HYPO_COLOR
} from "./chunk-IOMSXWGE.js";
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

// plots/dmr/settings/defaults.ts
function getDefaultDMRSettings(opts) {
  const overrides = opts.settings || {};
  const dm = opts?.app?.vocabApi?.termdbConfig?.queries?.dnaMethylation;
  const chr = opts?.coordinateOverride?.chr;
  const elementScale = dm?.regionAnalysis == "element" || Array.isArray(dm?.cpgChroms) && !!chr && !dm.cpgChroms.includes(chr);
  const defaults = {
    blockWidth: 800,
    pad: elementScale ? 1e5 : 2e3,
    lambda: elementScale ? 5e4 : 1e3,
    C: 2,
    fdr_cutoff: 0.05,
    colors: {
      group1: "#3b5ee6",
      group2: "#c04e00",
      hyper: HYPER_COLOR,
      hypo: HYPO_COLOR
    },
    maxLoessRegion: 25e4,
    minProbesForCi: 10,
    dotRadius: 4,
    maxRegionSize: 5e6,
    minDeltaBeta: 0
  };
  if (overrides.colors) {
    Object.assign(defaults.colors, overrides.colors);
    delete overrides.colors;
  }
  return Object.assign(defaults, overrides);
}

// plots/dmr/model/DmrModel.ts
var DmrModel = class {
  constructor(config, vocab) {
    this.config = config;
    this.vocab = vocab;
  }
  async fetchDmr(chr, start, stop, signal) {
    const { group1, group2, settings } = this.config;
    const { genome, dslabel } = this.vocab;
    return dofetch3("termdb/dmr", {
      signal,
      body: {
        genome,
        dslabel,
        chr,
        start,
        stop,
        group1,
        group2,
        lambda: settings.dmr.lambda,
        C: settings.dmr.C,
        fdr_cutoff: settings.dmr.fdr_cutoff,
        group1Name: this.config.group1Name,
        group2Name: this.config.group2Name,
        blockWidth: settings.dmr.blockWidth,
        devicePixelRatio: typeof window !== "undefined" ? window.devicePixelRatio : 1,
        maxLoessRegion: settings.dmr.maxLoessRegion,
        colors: settings.dmr.colors,
        scanChromosomes: this.config.scanChromosomes,
        tw: this.config.tw,
        tw2: this.config.tw2,
        filter: this.config.filter,
        minCpgs: this.config.minCpgs,
        yAxis: this.config.yAxis,
        filter0: this.config.filter0
      }
    });
  }
};

// plots/dmr/view/DmrView.ts
var DmrView = class {
  constructor(dom) {
    this.dom = dom;
  }
  async renderBlock(viewData, genomeObj, settings, chr, start, stop, onCoordinateChange) {
    const { Block } = await import("./block-6L77HXPY.js");
    return new Block({
      holder: this.dom.holder,
      genome: genomeObj,
      chr,
      start,
      stop,
      tklst: viewData.tklst,
      nobox: true,
      width: settings.blockWidth,
      onCoordinateChange
    });
  }
  updateTracks(viewData, blockInstance) {
    for (const tk of blockInstance.tklst) {
      const updated = viewData.tklst.find((t) => t.name === tk.name);
      if (!updated) continue;
      if (tk.type === "bedj" && updated.bedItems) {
        tk.bedItems = updated.bedItems;
        blockInstance.tk_load(tk);
      } else if (tk.type === "bigwig" && updated.imgData) {
        tk.imgData = updated.imgData;
        blockInstance.tk_load(tk);
      }
    }
  }
  updateLegend(blockInstance, legendRows) {
    if (!blockInstance?.legend?.holder) return;
    const labels = ["Per-CpG Means", "DMR", "Sig. CpGs"];
    blockInstance.legend.holder.selectAll("tr").filter((_d, i, nodes) => {
      const td = nodes[i].querySelector("td");
      return td && labels.includes(td.textContent);
    }).remove();
    this.renderLegend(blockInstance, legendRows);
  }
  renderLegend(blockInstance, legendRows) {
    if (!blockInstance?.legend?.holder) return;
    const { legendcolor, vpad } = blockInstance.legend;
    for (const row of legendRows) {
      const tr = blockInstance.legend.holder.append("tr");
      tr.append("td").text(row.label).attr("style", `padding-right:10px;text-align:right;color:#555;border-right:solid 1px ${legendcolor}`);
      const td = tr.append("td");
      for (const entry of row.items) {
        const item = td.append("div").attr("style", `display:inline-block;white-space:nowrap;padding:${vpad} 20px ${vpad} 0`);
        if (entry.style === "shaded") {
          item.append("div").attr(
            "style",
            `display:inline-block;width:18px;height:10px;background:${entry.color}20;border-top:2px solid ${entry.color};margin-right:5px;vertical-align:middle;border-radius:1px`
          );
        } else if (entry.style === "dashed") {
          item.append("div").attr(
            "style",
            `display:inline-block;width:18px;height:0;border-top:2px dashed ${entry.color};margin-right:5px;vertical-align:middle`
          );
        } else {
          item.append("div").attr(
            "style",
            `display:inline-block;width:12px;height:12px;background:${entry.color};margin-right:5px;border-radius:2px;vertical-align:middle`
          );
        }
        item.append("div").attr("style", "display:inline-block;color:#555;font-size:.8em").text(entry.text);
      }
    }
  }
  renderDiagnostics(diagnostic, dmrs, fdr_cutoff) {
    const panel = this.dom.diagnosticPanel;
    panel.selectAll("*").remove();
    panel.style("display", "block");
    const { probes } = diagnostic;
    const toggle = panel.append("div").attr("style", "cursor:default;font-size:12px;color:#888;padding:2px 0");
    const statsContent = panel.append("div").style("display", "none");
    let expanded = false;
    toggle.text("+ Diagnostic details").on("click", () => {
      expanded = !expanded;
      toggle.text((expanded ? "\u2212 " : "+ ") + "Diagnostic details");
      statsContent.style("display", expanded ? "block" : "none");
    });
    const spacings = diagnostic.probe_spacings;
    const medianSpacing = spacings.length ? spacings.slice().sort((a, b) => a - b)[Math.floor(spacings.length / 2)] : 0;
    const maxGap = spacings.length ? Math.max(...spacings) : 0;
    const gapsOver1kb = spacings.filter((s) => s > 1e3).length;
    const density = probes.positions.length > 1 ? probes.positions.length / ((probes.positions[probes.positions.length - 1] - probes.positions[0]) / 1e3) : 0;
    const sigFdrCount = probes.sig.filter(Boolean).length;
    const minDeltaBeta = 0.05;
    const sigDualCount = probes.sig.filter((s, i) => {
      if (!s) return false;
      const m1 = probes.mean_group1[i];
      const m2 = probes.mean_group2[i];
      if (m1 == null || m2 == null) return false;
      return Math.abs(m2 - m1) >= minDeltaBeta;
    }).length;
    const t = table2col({ holder: statsContent, disableScroll: true });
    for (const [k, v] of [
      ["Probes in region", String(probes.positions.length)],
      ["FDR significant", `${sigFdrCount} (FDR < ${fdr_cutoff})`],
      ["FDR + effect size", `${sigDualCount} (FDR < ${fdr_cutoff} & |\u0394\u03B2| \u2265 ${minDeltaBeta})`],
      ["Probe density", `${density.toFixed(1)} probes/kb`],
      ["Median spacing", `${medianSpacing.toFixed(0)} bp`],
      ["Max gap", `${maxGap.toFixed(0)} bp`],
      ["Gaps > 1kb", String(gapsOver1kb)],
      ["DMRs called", String(dmrs.length)],
      ...diagnostic.total_probes_analyzed ? [["Probes analyzed (genome-wide)", diagnostic.total_probes_analyzed.toLocaleString()]] : [],
      ...diagnostic.elapsed_ms != null ? [["Analysis time", formatElapsedTime(diagnostic.elapsed_ms)]] : [],
      ...diagnostic.peak_memory_mb != null ? [["Peak memory", `${diagnostic.peak_memory_mb.toFixed(1)} MB`]] : []
    ]) {
      t.addRow(k, v);
    }
  }
  showOverlay() {
    this.dom.loadingOverlay.style("display", "");
  }
  hideOverlay() {
    this.dom.loadingOverlay.style("display", "none");
  }
  clearDiagnostics() {
    this.dom.diagnosticPanel.selectAll("*").remove();
    this.dom.diagnosticPanel.style("display", "none");
  }
  /** The view model's notes, one line each, under the plot */
  showNotes(notes) {
    this.dom.note.selectAll("*").remove();
    for (const text of notes)
      this.dom.note.append("div").attr("class", "sjpp-dmr-note").style("color", "#666").style("font-size", ".85em").style("padding", "4px 0").style("max-width", "900px").text(text);
  }
};

// plots/dmr/DmrPlot.ts
var LOADING_TEXT = "Running DMR analysis\u2026 A comparison not yet cached first runs DMRcate over the whole genome, which can take minutes.";
var DmrPlot = class _DmrPlot extends PlotBase {
  constructor(opts, api) {
    super(opts, api);
    this.type = _DmrPlot.type;
    this.blockInstance = null;
    this.analyzedRegion = null;
    /** counts the requests that showed the loading text; see showLoading() */
    this.loadingRequest = 0;
    const wrapper = opts.holder.append("div").style("position", "relative");
    const loadingOverlay = wrapper.append("div").attr("class", "sjpp-spinner").style("display", "none").style("position", "absolute").style("z-index", "10").style("background-color", "rgba(255,255,255,0.65)");
    this.dom = {
      header: opts?.header,
      holder: wrapper.append("div"),
      loadingOverlay,
      error: opts.holder.append("div"),
      note: opts.holder.append("div"),
      loading: opts.holder.append("div").style("display", "none"),
      diagnosticPanel: opts.holder.append("div").style("display", "none")
    };
    this.view = new DmrView(this.dom);
  }
  static {
    this.type = "dmr";
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) throw new Error(`No plot with id='${this.id}' found`);
    return { config };
  }
  async init(appState) {
    const { config } = this.getState(appState);
    validateConfig(config);
    if (this.dom.header) this.dom.header.text(config.headerText || "DMR Analysis");
    this.genomeObj = this.app.opts.genome;
    this.model = new DmrModel(config, this.app.vocabApi.vocab);
  }
  async main() {
    const config = this.state.config;
    this.model = new DmrModel(config, this.app.vocabApi.vocab);
    const c = config.coordinateOverride;
    if (!c) return;
    const pad = config.settings.dmr.pad;
    const chr = c.chr;
    const start = Math.max(0, Number(c.start) - pad);
    const stop = Number(c.stop) + pad;
    const a = this.analyzedRegion;
    const coordsChanged = a && (chr !== a.chr || start !== a.start || stop !== a.stop);
    if (a && coordsChanged) {
      this.view.showOverlay();
      const hideLoading = this.showLoading();
      try {
        checkRegionSize(stop - start, config.settings.dmr.maxRegionSize);
        const dmrResult = await this.model.fetchDmr(chr, start, stop, this.api?.getAbortSignal());
        if ("error" in dmrResult) throw new Error(dmrResult.error);
        this.analyzedRegion = { chr, start, stop };
        const blkRegion = this.blockInstance?.rglst?.[0];
        const viewStart = blkRegion?.start ?? start;
        const viewStop = blkRegion?.stop ?? stop;
        const vm = new DmrViewModel(dmrResult, config, this.genomeObj, chr, viewStart, viewStop);
        this.view.updateTracks(vm.viewData, this.blockInstance);
        this.view.updateLegend(this.blockInstance, vm.viewData.legendRows);
        this.view.showNotes(vm.viewData.notes);
        this.view.clearDiagnostics();
        if (vm.viewData.diagnostic)
          this.view.renderDiagnostics(vm.viewData.diagnostic, vm.viewData.dmrs, config.settings.dmr.fdr_cutoff);
      } catch (e) {
        if (this.app.isAbortError(e)) return;
        this.view.hideOverlay();
        throw e;
      } finally {
        hideLoading();
      }
      this.view.hideOverlay();
    } else {
      this.dom.holder.selectAll("*").remove();
      const hideLoading = this.showLoading();
      this.blockInstance = null;
      try {
        checkRegionSize(stop - start, config.settings.dmr.maxRegionSize);
        const dmrResult = await this.model.fetchDmr(chr, start, stop, this.api?.getAbortSignal());
        if ("error" in dmrResult) throw new Error(dmrResult.error);
        this.analyzedRegion = { chr, start, stop };
        const vm = new DmrViewModel(dmrResult, config, this.genomeObj, chr, start, stop);
        this.blockInstance = await this.view.renderBlock(
          vm.viewData,
          this.genomeObj,
          config.settings.dmr,
          chr,
          start,
          stop,
          (rglst) => this.onBlockCoordinateChange(rglst)
        );
        this.view.renderLegend(this.blockInstance, vm.viewData.legendRows);
        this.view.showNotes(vm.viewData.notes);
        if (vm.viewData.diagnostic)
          this.view.renderDiagnostics(vm.viewData.diagnostic, vm.viewData.dmrs, config.settings.dmr.fdr_cutoff);
      } catch (e) {
        if (this.app.isAbortError(e)) return;
        throw e;
      } finally {
        hideLoading();
      }
    }
  }
  /** Shows the loading text with its elapsed timer. The returned cleanup stops this request's timer and hides the text
   * only when no newer request has shown it since: an aborted request ending late must not hide a newer one's. */
  showLoading() {
    const request = ++this.loadingRequest;
    this.dom.loading.style("display", "block");
    const stopTimer = startElapsedTimer(this.dom.loading, LOADING_TEXT);
    return () => {
      stopTimer();
      if (request == this.loadingRequest) this.dom.loading.style("display", "none");
    };
  }
  onBlockCoordinateChange(rglst) {
    if (!this.analyzedRegion || !rglst.length) return;
    const r = rglst[0];
    if (r.start >= r.stop || r.start < 0) return;
    const a = this.analyzedRegion;
    if (r.chr === a.chr && r.start === a.start && r.stop === a.stop) return;
    this.app.dispatch({
      type: "plot_edit",
      id: this.id,
      config: { coordinateOverride: { chr: r.chr, start: r.start, stop: r.stop } }
    });
  }
};
var componentInit = getCompInit(DmrPlot);
function getPlotConfig(opts, app) {
  validateConfig(opts);
  const config = {
    settings: {
      // app is passed through so the defaults can tell a CpG-level dataset from an
      // element-level one; opts alone does not carry termdbConfig
      dmr: getDefaultDMRSettings({ ...opts, app })
    }
  };
  return copyMerge(config, opts);
}
function validateConfig(opts) {
  if (!opts.coordinateOverride) throw new Error("coordinateOverride (chr/start/stop) is required for DMR plot");
  if (!opts.group1) throw new Error("group1 is required for DMR plot");
  if (!opts.group2) throw new Error("group2 is required for DMR plot");
}
function checkRegionSize(span, maxRegionSize) {
  if (span > maxRegionSize) {
    const mbLimit = (maxRegionSize / 1e6).toFixed(0);
    const mbSpan = (span / 1e6).toFixed(1);
    throw new Error(`Region too large for DMR analysis (${mbSpan} Mb). Maximum is ${mbLimit} Mb.`);
  }
}
export {
  componentInit,
  getPlotConfig
};
//# sourceMappingURL=DmrPlot-6QFVYE5D.js.map
