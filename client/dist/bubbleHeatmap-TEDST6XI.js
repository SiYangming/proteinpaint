import {
  DotSizeScale,
  PlotBase,
  addGeneSearchbox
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
import {
  dofetch3
} from "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import "./chunk-IOMSXWGE.js";
import {
  copyMerge,
  getCompInit
} from "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import {
  linear,
  sqrt
} from "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/bubbleHeatmap.ts
var defaultConfig = { chartType: "bubbleHeatmap" };
var CELL_W = 92;
var CELL_H = 64;
var ROW_LABEL_W = 170;
var COL_LABEL_H = 92;
var SITE_DOT_R = 5;
var SITE_DOT_SP = 13;
var CELL_PAD = 8;
var MIN_DOT_R = 8;
var MAX_DOT_R = 20;
var NEG_LOG_FDR_CAP = 10;
var BubbleHeatmap = class _BubbleHeatmap extends PlotBase {
  constructor(opts, api) {
    super(opts, api);
    this.currentIsoform = "";
    this.useAdjusted = false;
    this.type = _BubbleHeatmap.type;
    this.components = {};
  }
  static {
    this.type = "bubbleHeatmap";
  }
  async init() {
    const holder = this.opts.holder.append("div").style("padding", "10px");
    this.dom = {
      holder,
      body: holder.append("div"),
      tip: new Menu({ padding: "" }),
      header: this.opts.header
    };
    if (this.dom.header) this.dom.header.html("Bubble Heatmap");
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) throw `No plot with id='${this.id}' found`;
    return { config };
  }
  async main() {
    const gene = this.state.config?.gene;
    if (!gene) throw new Error("bubbleHeatmap: gene is missing");
    if (this.dom.header) this.dom.header.text(`Bubble Heatmap: ${gene}`);
    const body = {
      genome: this.app.opts.state.vocab.genome,
      dslabel: this.app.opts.state.vocab.dslabel,
      gene
    };
    const data = await dofetch3("termdb/bubbleHeatmap", { body });
    if (data.error) throw data.error;
    this.data = data;
    this.dom.body.selectAll("*").remove();
    const isoformIds = Object.keys(data.isoforms);
    if (isoformIds.length === 0) {
      this.dom.body.append("div").style("padding", "20px").style("color", "#666").text(`No data found for gene "${gene}" in any (assay, cohort) DAPfile.`);
      return;
    }
    this.useAdjusted = !!data.proteinReferenceAssay;
    this.currentIsoform = isoformIds[0];
    const isoBlock = this.dom.body.append("div").style("margin-bottom", "12px");
    isoBlock.append("span").style("font-weight", "bold").text("Isoform: ");
    if (isoformIds.length > 1) {
      const sel = isoBlock.append("select").style("margin-left", "5px").style("padding", "3px 6px").on("change", () => {
        this.currentIsoform = sel.node().value;
        this.renderGrid();
      });
      sel.selectAll("option").data(isoformIds).enter().append("option").attr("value", (d) => d).text((d) => `${data.isoforms[d].gene_name} \u2014 ${d}`);
    } else {
      isoBlock.append("span").style("margin-left", "5px").text(`${data.isoforms[this.currentIsoform].gene_name} \u2014 ${this.currentIsoform}`);
    }
    this.gridHolder = this.dom.body.append("div");
    this.renderGrid();
  }
  renderGrid() {
    const data = this.data;
    const selectedIsoform = this.currentIsoform;
    const useAdjusted = this.useAdjusted;
    const refAssay = data.proteinReferenceAssay;
    const threshold = data.fdrThreshold;
    this.gridHolder.selectAll("*").remove();
    const container = this.gridHolder.append("div").style("display", "flex").style("gap", "24px").style("align-items", "flex-start").style("flex-wrap", "wrap");
    const isoformData = data.isoforms[selectedIsoform];
    if (!isoformData) return;
    const assays = data.assays;
    const cohorts = data.cohorts;
    const nRows = assays.length;
    const nCols = cohorts.length;
    const ptmAssays = new Set(data.ptmAssays || []);
    const isPTMassay = (assay) => ptmAssays.has(assay);
    const valueOf = (s) => this.valueFor(s, useAdjusted);
    const negLogFdr = (fdr) => fdr > 0 ? Math.min(-Math.log10(fdr), NEG_LOG_FDR_CAP) : NEG_LOG_FDR_CAP;
    const slotIndex = /* @__PURE__ */ new Map();
    const assaySlotCount = /* @__PURE__ */ new Map();
    let maxAbs = 0;
    const thresholdNegLog = negLogFdr(threshold);
    let maxNegLog = thresholdNegLog;
    for (const assay of assays) {
      const ptm = isPTMassay(assay);
      const rawSum = /* @__PURE__ */ new Map();
      const rawN = /* @__PURE__ */ new Map();
      const significantSomewhere = /* @__PURE__ */ new Set();
      for (const cohort of cohorts) {
        const cell = isoformData.data[assay]?.[cohort];
        if (!cell) continue;
        if (ptm) {
          for (const s of cell.sites) {
            if (s.significant) {
              const v = Math.abs(valueOf(s));
              if (v > maxAbs) maxAbs = v;
            }
            rawSum.set(s.id, (rawSum.get(s.id) ?? 0) + s.log2FC);
            rawN.set(s.id, (rawN.get(s.id) ?? 0) + 1);
            if (s.significant) significantSomewhere.add(s.id);
          }
        } else {
          const s = cell.sites[0];
          if (!s) continue;
          const v = Math.abs(valueOf(s));
          if (v > maxAbs) maxAbs = v;
          const nl = negLogFdr(s.fdr);
          if (nl > maxNegLog) maxNegLog = nl;
        }
      }
      if (ptm) {
        const meanRaw = (id) => rawSum.get(id) / rawN.get(id);
        const ordered = [...significantSomewhere].sort((a, b) => meanRaw(b) - meanRaw(a));
        ordered.forEach((id, i) => slotIndex.set(`${assay}|${id}`, i));
        assaySlotCount.set(assay, ordered.length);
      } else {
        assaySlotCount.set(assay, 1);
      }
    }
    if (maxAbs === 0) maxAbs = 1;
    if (maxNegLog <= thresholdNegLog) maxNegLog = thresholdNegLog + 1;
    const colorScale = linear().domain([-maxAbs, 0, maxAbs]).range(["#2166ac", "#f7f7f7", "#b2182b"]).clamp(true);
    const sizeScale = sqrt().domain([thresholdNegLog, maxNegLog]).range([MIN_DOT_R, MAX_DOT_R]).clamp(true);
    const layout = assays.map((assay) => {
      const m = assaySlotCount.get(assay);
      const subCols = Math.max(1, Math.min(m, Math.floor((CELL_W - 2 * CELL_PAD) / SITE_DOT_SP)));
      const rows = Math.ceil(m / subCols);
      return { subCols, rows, height: Math.max(CELL_H, rows * SITE_DOT_SP + 2 * CELL_PAD) };
    });
    const rowY = [];
    let yAcc = COL_LABEL_H;
    for (let r = 0; r < nRows; r++) {
      rowY[r] = yAcc;
      yAcc += layout[r].height;
    }
    const gridW = ROW_LABEL_W + nCols * CELL_W + 20;
    const gridH = yAcc + 20;
    const svg = container.append("svg").attr("width", gridW).attr("height", gridH).style("flex", "0 0 auto");
    const grid = svg.append("g");
    for (let c = 0; c < nCols; c++) {
      const cx = ROW_LABEL_W + c * CELL_W + CELL_W / 2;
      grid.append("text").attr("x", cx).attr("y", COL_LABEL_H - 10).attr("text-anchor", "start").attr("font-size", "12px").attr("font-weight", "bold").attr("transform", `rotate(-35 ${cx} ${COL_LABEL_H - 10})`).text(cohorts[c]);
    }
    for (let r = 0; r < nRows; r++) {
      const cy = rowY[r] + layout[r].height / 2;
      const m = assaySlotCount.get(assays[r]);
      const lbl = grid.append("text").attr("x", ROW_LABEL_W - 10).attr("y", cy).attr("text-anchor", "end").attr("dominant-baseline", "central").attr("font-size", "12px").attr("font-weight", "bold");
      lbl.append("tspan").text(assays[r]);
      lbl.append("tspan").attr("x", ROW_LABEL_W - 10).attr("dy", "1.3em").attr("font-weight", "normal").attr("font-size", "10px").attr("fill", "#888").text(m > 1 ? `${m} sites` : "");
    }
    for (let r = 0; r < nRows; r++) {
      const assay = assays[r];
      const ptm = isPTMassay(assay);
      const { subCols, height } = layout[r];
      for (let c = 0; c < nCols; c++) {
        const x0 = ROW_LABEL_W + c * CELL_W;
        const y0 = rowY[r];
        grid.append("rect").attr("x", x0).attr("y", y0).attr("width", CELL_W).attr("height", height).attr("fill", "none").attr("stroke", "#eee").attr("stroke-width", 1);
        const cell = isoformData.data[assay]?.[cohorts[c]];
        if (!cell || !cell.sites.length) continue;
        const addDot = (s, cx, cy, radius) => {
          return grid.append("circle").attr("cx", cx).attr("cy", cy).attr("r", radius).attr("fill", colorScale(valueOf(s))).attr("stroke", "#888").attr("stroke-width", 0.8).style("opacity", s.significant ? 1 : 0.35).on(
            "mouseover",
            (event) => this.showSiteTip(
              event,
              isoformData.gene_name,
              selectedIsoform,
              assay,
              cohorts[c],
              s,
              useAdjusted,
              refAssay
            )
          ).on("mouseout", () => this.dom.tip.hide());
        };
        if (!ptm) {
          const s = cell.sites[0];
          const cx = x0 + CELL_W / 2;
          const cy = y0 + height / 2;
          addDot(s, cx, cy, sizeScale(negLogFdr(s.fdr)));
          continue;
        }
        const blockW = subCols * SITE_DOT_SP;
        const blockH = layout[r].rows * SITE_DOT_SP;
        const startX = x0 + (CELL_W - blockW) / 2 + SITE_DOT_SP / 2;
        const startY = y0 + (height - blockH) / 2 + SITE_DOT_SP / 2;
        for (const s of cell.sites) {
          if (!s.significant) continue;
          const slot = slotIndex.get(`${assay}|${s.id}`);
          const cx = startX + slot % subCols * SITE_DOT_SP;
          const cy = startY + Math.floor(slot / subCols) * SITE_DOT_SP;
          addDot(s, cx, cy, SITE_DOT_R);
        }
      }
    }
    this.renderLegend(container, colorScale, maxAbs, threshold, useAdjusted, refAssay, maxNegLog);
  }
  fmtFdr(v) {
    return v >= 1e-4 ? v.toFixed(4) : v.toExponential(2);
  }
  /** true when the protein-adjusted value should be shown instead of raw log2FC */
  showsAdjusted(s, useAdjusted) {
    return !!(useAdjusted && s.adjustedAvailable && s.adjustedLog2FC != null);
  }
  /** value encoded by color: protein-adjusted when requested & available, else raw */
  valueFor(s, useAdjusted) {
    return this.showsAdjusted(s, useAdjusted) ? s.adjustedLog2FC : s.log2FC;
  }
  showSiteTip(event, geneName, isoform, assay, cohort, s, useAdjusted, refAssay) {
    this.dom.tip.clear().show(event.clientX, event.clientY);
    const t = this.dom.tip.d.append("div").style("padding", "8px").style("font-size", "13px");
    t.append("div").style("font-weight", "bold").style("margin-bottom", "4px").text(`${geneName} \u2014 ${isoform}`);
    t.append("div").text(`Assay: ${assay}`);
    t.append("div").text(`Sample set: ${cohort}`);
    const isPTM = (this.data.ptmAssays || []).includes(assay);
    t.append("div").text(`${isPTM ? "Site" : "Protein"}: ${s.id}`);
    t.append("div").text(`raw log\u2082FC: ${s.log2FC.toFixed(3)}`);
    if (s.adjustedAvailable) {
      t.append("div").text(`protein log\u2082FC: ${s.proteinLog2FC.toFixed(3)}`);
      t.append("div").text(`adjusted log\u2082FC: ${s.adjustedLog2FC.toFixed(3)}`);
    } else if (refAssay && isPTM) {
      t.append("div").style("color", "#999").text("adjusted: n/a (protein not measured)");
    }
    t.append("div").text(`FDR: ${this.fmtFdr(s.fdr)}`);
    const shown = this.showsAdjusted(s, useAdjusted) ? "adjusted" : "raw";
    t.append("div").style("color", "#666").style("margin-top", "4px").text(`Color = ${shown} log\u2082FC.`);
  }
  renderLegend(container, colorScale, maxAbs, threshold, useAdjusted, refAssay, maxNegLog) {
    const legend = container.append("div").style("display", "flex").style("flex-direction", "column").style("gap", "16px").style("padding", "8px 0").style("min-width", "180px").style("max-width", "260px");
    const colorBlock = legend.append("div");
    colorBlock.append("div").style("font-weight", "bold").style("font-size", "13px").style("margin-bottom", "6px").text(useAdjusted && refAssay ? "log\u2082FC (PTM-adjusted)" : "log\u2082FC");
    const cW = 22;
    const cH = 130;
    const cSvg = colorBlock.append("svg").attr("width", cW + 60).attr("height", cH + 16);
    const gid = `bh-grad-${this.id}`;
    const grad = cSvg.append("defs").append("linearGradient").attr("id", gid).attr("x1", "0").attr("y1", "0").attr("x2", "0").attr("y2", "1");
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      grad.append("stop").attr("offset", `${t * 100}%`).attr("stop-color", colorScale(maxAbs * (1 - 2 * t)));
    }
    cSvg.append("rect").attr("x", 0).attr("y", 8).attr("width", cW).attr("height", cH).style("fill", `url(#${gid})`).attr("stroke", "#999");
    const cScale = linear().domain([maxAbs, -maxAbs]).range([8, cH + 8]);
    for (const tick of [maxAbs, maxAbs / 2, 0, -maxAbs / 2, -maxAbs]) {
      const y = cScale(tick);
      cSvg.append("line").attr("x1", cW).attr("y1", y).attr("x2", cW + 5).attr("y2", y).attr("stroke", "#666");
      cSvg.append("text").attr("x", cW + 8).attr("y", y).attr("dominant-baseline", "central").attr("font-size", "10px").text(tick.toFixed(2));
    }
    const sizeBlock = legend.append("div");
    sizeBlock.append("div").style("font-weight", "bold").style("font-size", "13px").style("margin-bottom", "6px").text("Non-PTM dot size: significance (\u2212log\u2081\u2080 FDR)");
    const sSvg = sizeBlock.append("svg");
    const sG = sSvg.append("g");
    new DotSizeScale({
      g: sG,
      inputMin: 0,
      inputMax: MAX_DOT_R * 2,
      minRadius: MIN_DOT_R,
      maxRadius: MAX_DOT_R,
      // capped to match the size scale's domain min (thresholdNegLog in renderGrid)
      minLabel: Number(Math.min(-Math.log10(threshold), NEG_LOG_FDR_CAP).toFixed(1)),
      maxLabel: Number(maxNegLog.toFixed(1))
    });
    const sPad = 4;
    const sBox = sG.node().getBBox();
    sG.attr("transform", `translate(${sPad - sBox.x}, ${sPad - sBox.y})`);
    sSvg.attr("width", Math.ceil(sBox.width + 2 * sPad)).attr("height", Math.ceil(sBox.height + 2 * sPad));
    if (refAssay) {
      const adjLabel = legend.append("div").append("label").style("display", "flex").style("align-items", "center").style("gap", "6px").style("cursor", "pointer").style("font-size", "13px").style("font-weight", "bold").attr(
        "title",
        `When checked, the PTM assays have the ${refAssay} log\u2082FC subtracted; other assays are shown unchanged.`
      );
      const adjCb = adjLabel.append("input").attr("type", "checkbox").property("checked", this.useAdjusted).on("change", () => {
        this.useAdjusted = adjCb.property("checked");
        this.renderGrid();
      });
      adjLabel.append("span").style("font-weight", "normal").text("Adjust PTM for total protein abundance");
    }
    const notes = legend.append("div").style("font-size", "11px").style("color", "#666").style("line-height", "1.5").style("max-width", "240px").style("overflow-wrap", "break-word");
    notes.append("div").text(
      `Color = log\u2082FC. Dot size = significance, \u2212log\u2081\u2080 FDR (non-PTM rows); the smallest size marks the FDR < ${threshold} cutoff. Non-significant dots are faded.`
    );
    notes.append("div").style("margin-top", "4px").text(
      "PTM rows: one fixed-size dot per site significant in that cohort, positions stable across cohorts; non-significant sites are not shown."
    );
    notes.append("div").style("margin-top", "4px").text(
      "A slot stays empty where the site is not significant in that cohort, the assay was not performed, or the protein was not detected."
    );
    if (refAssay) {
      notes.append("div").style("margin-top", "4px").text(`Adjusted log\u2082FC = a PTM site's log\u2082FC \u2212 ${refAssay} log\u2082FC (PTM assays only).`);
    }
  }
};
var componentInit = getCompInit(BubbleHeatmap);
async function getPlotConfig(opts) {
  const config = structuredClone(defaultConfig);
  if (!opts.gene) throw new Error("bubbleHeatmap requires opts.gene");
  return copyMerge(config, opts);
}
function makeChartBtnMenu(holder, chartsInstance) {
  const row = holder.append("div").style("padding", "5px");
  row.append("span").style("font-weight", "bold").text("Enter a gene name:");
  const geneSearch = addGeneSearchbox({
    row,
    genome: chartsInstance.app.opts.genome,
    tip: new Menu({ padding: "0px" }),
    searchOnly: "gene",
    callback: async () => {
      if (!geneSearch.geneSymbol) throw new Error("A valid gene selection is required");
      chartsInstance.dom.tip.hide();
      chartsInstance.app.dispatch({
        type: "plot_create",
        config: {
          chartType: "bubbleHeatmap",
          gene: geneSearch.geneSymbol
        }
      });
    }
  });
}
export {
  componentInit,
  getPlotConfig,
  makeChartBtnMenu
};
//# sourceMappingURL=bubbleHeatmap-TEDST6XI.js.map
