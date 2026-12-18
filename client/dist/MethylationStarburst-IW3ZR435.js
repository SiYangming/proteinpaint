import {
  launchMethylationBrowser
} from "./chunk-4A7BVF76.js";
import {
  getDefaultVolcanoSettings
} from "./chunk-LKZPCZUQ.js";
import {
  DataPointInteractions,
  PlotBase,
  addGeneSearchbox,
  axisstyle,
  getCombinedTermFilter,
  getIsoformTerm,
  sampleLevelGroups,
  sendsConfounders,
  startElapsedTimer,
  table2col,
  withOthersGroup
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
import {
  stripAccessionVersion
} from "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import {
  DMR_SCAN_ELEMENT_TYPE,
  STARBURST_COLORS,
  axisBottom,
  axisLeft
} from "./chunk-IOMSXWGE.js";
import {
  copyMerge,
  getCompInit
} from "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import {
  linear
} from "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/methylationStarburst/view.ts
var regionLabels = {
  promoter: "Core promoter (TSS \u22122 kb to +500 bp)",
  body: "Transcript body"
};
function rank(v) {
  const order = v.map((_, i) => i).sort((a, b) => v[a] - v[b]);
  const r = new Array(v.length);
  for (let i = 0; i < order.length; ) {
    let j = i;
    while (j + 1 < order.length && v[order[j + 1]] == v[order[i]]) j++;
    for (let k = i; k <= j; k++) r[order[k]] = (i + j) / 2 + 1;
    i = j + 1;
  }
  return r;
}
function spearman(x, y) {
  const n = x.length;
  if (n < 3) return null;
  const rx = rank(x);
  const ry = rank(y);
  const m = (n + 1) / 2;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (rx[i] - m) * (ry[i] - m);
    sxx += (rx[i] - m) ** 2;
    syy += (ry[i] - m) ** 2;
  }
  return sxx && syy ? sxy / Math.sqrt(sxx * syy) : null;
}
function quadrants(db, fc, q, c) {
  const n = { hyperUp: 0, hyperDown: 0, hypoUp: 0, hypoDown: 0 };
  for (let i = 0; i < db.length; i++) {
    if (!(Math.abs(db[i]) > c.minDeltaBeta && q[i] < c.maxQ) || fc[i] == 0) continue;
    n[db[i] > 0 ? fc[i] > 0 ? "hyperUp" : "hyperDown" : fc[i] > 0 ? "hypoUp" : "hypoDown"]++;
  }
  const cells = [n.hyperUp, n.hypoDown, n.hyperDown, n.hypoUp];
  if (cells.every((v) => v == 0)) return { n };
  const [a, d, b, c2] = cells.some((v) => v == 0) ? cells.map((v) => v + 0.5) : cells;
  const lor = Math.log(a * d / (b * c2));
  const se = Math.sqrt(1 / a + 1 / b + 1 / c2 + 1 / d);
  return { n, or: Math.exp(lor), lo: Math.exp(lor - 1.96 * se), hi: Math.exp(lor + 1.96 * se) };
}
function passes(db, q, c) {
  return Math.abs(db) > c.minDeltaBeta && q < c.maxQ;
}
function limit(v) {
  return v.reduce((m, x) => Math.max(m, Math.abs(x)), 0) * 1.05 || 1;
}
var fmt = (v, d = 3) => {
  if (v == null) return "\u2014";
  const t = Math.abs(v).toFixed(d);
  return Number(t) == 0 ? t : (v > 0 ? "+" : "\u2212") + t;
};
var fmtQ = (q) => q < 1e-4 ? q.toExponential(1) : q.toPrecision(2);
var circlePath = (r) => `M${r},0 A${r},${r} 0 1,1 ${-r},0 A${r},${r} 0 1,1 ${r},0 Z`;
function drawStarburst(holder, data, cutoffs, groups, tip, getActions, highlight = [], H = 300) {
  const W = 300;
  const AXIS_OFFSET = 20;
  const m = { top: 84, left: 100, bottom: 110, gap: 80 };
  const regions = ["promoter", "body"];
  const allDb = regions.flatMap((r) => data[r].filter((v) => v != null));
  const x = linear().domain([-limit(allDb), limit(allDb)]).range([0, W]).nice();
  const transcriptsOf = /* @__PURE__ */ new Map();
  for (const gn of data.genes) transcriptsOf.set(gn, (transcriptsOf.get(gn) || 0) + 1);
  const yl = limit(data.log2fc);
  const y = linear().domain([-yl, yl]).range([H, 0]).nice();
  const radius = (pass) => pass ? 2.5 : 1.5;
  const svg = holder.append("svg").attr("data-testid", "sjpp-methylationStarburst-svg").style("display", "block").attr("width", m.left + 2 * W + m.gap + 30).attr("height", m.top + H + m.bottom + 30);
  const interactions = [];
  regions.forEach((region, k) => {
    const idx = data.genes.map((_, i) => i).filter((i) => data[region][i] != null);
    const db = idx.map((i) => data[region][i]);
    const fc = idx.map((i) => data.log2fc[i]);
    const q = idx.map((i) => data.q[i]);
    const rho = spearman(db, fc);
    const quad = quadrants(db, fc, q, cutoffs);
    const g = svg.append("g").attr("data-testid", `sjpp-methylationStarburst-${region}`).attr("transform", `translate(${m.left + k * (W + m.gap)},${m.top})`);
    g.append("text").attr("y", -66).attr("font-weight", "bold").attr("font-size", 13).text(regionLabels[region]);
    const stats = g.append("text").attr("data-testid", "sjpp-methylationStarburst-stats").attr("y", -50).attr("font-size", 11).attr("fill", "#555");
    stats.append("tspan").text(`${idx.length.toLocaleString()} transcripts \xB7 \u03C1 = ${fmt(rho, 2)}`);
    if (quad.or)
      stats.append("tspan").attr("x", 0).attr("dy", 14).text(`same-direction OR ${quad.or.toFixed(2)} (${quad.lo.toFixed(2)}\u2013${quad.hi.toFixed(2)})`);
    const guide = (x1, y1, x2, y2, dash) => g.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2).attr("stroke", "#ccc").attr("stroke-dasharray", dash || null);
    guide(0, y(0), W, y(0));
    guide(x(0), 0, x(0), H);
    for (const c of [-cutoffs.minDeltaBeta, cutoffs.minDeltaBeta]) guide(x(c), 0, x(c), H, "4,3");
    const dpr = window.devicePixelRatio || 1;
    const canvas = document.createElement("canvas");
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    const order = idx.map((_, j) => j).sort((a, b) => +passes(db[a], q[a], cutoffs) - +passes(db[b], q[b], cutoffs));
    for (const j of order) {
      const pass = passes(db[j], q[j], cutoffs);
      ctx.globalAlpha = pass ? 0.9 : 0.35;
      ctx.fillStyle = pass ? db[j] > 0 == fc[j] > 0 ? STARBURST_COLORS.same : STARBURST_COLORS.opposite : STARBURST_COLORS.below;
      ctx.beginPath();
      ctx.arc(x(db[j]), y(fc[j]), radius(pass), 0, 2 * Math.PI);
      ctx.fill();
    }
    g.append("image").attr("class", "sjpp-methylationStarburst-dots").attr("width", W).attr("height", H).attr("href", canvas.toDataURL());
    const corner = (label, count, color, right, top) => {
      const t = g.append("g").attr("class", "sjpp-methylationStarburst-count").attr("transform", `translate(${right ? W : 0},${top ? -8 : H + 98})`);
      t.append("circle").attr("cx", right ? -4 : 4).attr("cy", -4).attr("r", 4).attr("fill", color);
      t.append("text").attr("x", right ? -12 : 12).attr("text-anchor", right ? "end" : "start").attr("font-size", 11).attr("stroke", "white").attr("stroke-width", 3).attr("stroke-linejoin", "round").attr("paint-order", "stroke").text(`${label} ${count.toLocaleString()}`);
    };
    corner("hypo, up", quad.n.hypoUp, STARBURST_COLORS.opposite, false, true);
    corner("hyper, up", quad.n.hyperUp, STARBURST_COLORS.same, true, true);
    corner("hypo, down", quad.n.hypoDown, STARBURST_COLORS.same, false, false);
    corner("hyper, down", quad.n.hyperDown, STARBURST_COLORS.opposite, true, false);
    for (const gene of highlight) {
      const js = idx.map((i, j2) => data.genes[i] == gene || data.isoforms[i] == gene ? j2 : -1).filter((j2) => j2 != -1);
      if (!js.length) continue;
      const h = g.append("g").attr("class", "sjpp-methylationStarburst-highlight");
      for (const j2 of js)
        h.append("circle").attr("cx", x(db[j2])).attr("cy", y(fc[j2])).attr("r", 4).attr("fill", "none").attr("stroke", "#000");
      const j = js.reduce((a, b) => Math.hypot(db[b], fc[b]) > Math.hypot(db[a], fc[a]) ? b : a);
      const [cx, cy] = [x(db[j]), y(fc[j])];
      const right = cx < W - 60;
      h.append("text").attr("x", cx + (right ? 7 : -7)).attr("y", cy + (cy < 24 ? 16 : 4)).attr("text-anchor", right ? "start" : "end").attr("font-size", 11).attr("font-style", "italic").attr("stroke", "white").attr("stroke-width", 3).attr("paint-order", "stroke").text(js.length > 1 ? `${gene} (${js.length})` : gene);
    }
    for (const [axis, at] of [
      [axisBottom(x).ticks(5), `translate(0,${H + AXIS_OFFSET})`],
      [axisLeft(y).ticks(6), `translate(${-AXIS_OFFSET},0)`]
    ])
      axisstyle({ axis: g.append("g").attr("transform", at).call(axis), color: "black", showline: true });
    g.append("text").attr("x", W / 2).attr("y", H + AXIS_OFFSET + 50).attr("text-anchor", "middle").text(`\u0394\u03B2 (${groups[1]} \u2212 ${groups[0]})`);
    if (k == 0) {
      const yl2 = g.append("text").attr("transform", `translate(${-AXIS_OFFSET - 47},${H / 2}) rotate(-90)`).attr("text-anchor", "middle");
      yl2.append("tspan").text("log");
      yl2.append("tspan").attr("baseline-shift", "sub").attr("font-size", "0.7em").text("2");
      yl2.append("tspan").text(`(fold-change, ${groups[1]} / ${groups[0]})`);
    }
    const hoverLayer = g.append("g").style("pointer-events", "none");
    const cover = g.append("rect").attr("data-testid", "sjpp-methylationStarburst-hit").attr("width", W).attr("height", H).attr("fill", "transparent").style("pointer-events", "all").style("cursor", "default");
    const other = region == "promoter" ? "body" : "promoter";
    const info = (pt, holder2) => {
      const i = pt.i;
      const table = table2col({ holder: holder2 });
      table.addRow("Gene", data.genes[i]);
      table.addRow("Isoform", data.isoforms[i]);
      const n = transcriptsOf.get(data.genes[i]) || 1;
      if (n > 1) table.addRow("Transcripts of the gene", String(n));
      table.addRow(`\u0394\u03B2, ${region}`, fmt(data[region][i]));
      table.addRow(`\u0394\u03B2, ${other}`, fmt(data[other][i]));
      table.addRow("log2 fold change", fmt(data.log2fc[i], 2));
      table.addRow("DE q", fmtQ(data.q[i]));
    };
    const dpi = new DataPointInteractions({
      cover,
      hoverLayer,
      hoverTip: tip,
      points: idx.map((i, j) => {
        return { i, x: x(db[j]), y: y(fc[j]), r: radius(passes(db[j], q[j], cutoffs)) };
      }),
      getX: (pt) => pt.x,
      getY: (pt) => pt.y,
      hitRadius: 5,
      // 1 px out from the point's edge, so the ring sits right around it
      toHoverSpec: (pt) => ({ path: circlePath(pt.r + 1), transform: `translate(${pt.x},${pt.y})`, strokeWidth: 1 }),
      itemNoun: "transcript",
      renderSingleHoverTooltip: (pt, holder2) => {
        info(pt, holder2);
        holder2.append("div").style("font-size", "0.8em").style("opacity", 0.7).style("padding", "2px 4px").text("Click for options");
      },
      buildMultiHitTableData: (pts) => ({
        columns: [
          { label: "Gene" },
          { label: "Isoform" },
          { label: `\u0394\u03B2, ${region}` },
          { label: "log2 fold change" },
          { label: "DE q" }
        ],
        rows: pts.map((pt) => [
          { value: data.genes[pt.i] },
          { value: data.isoforms[pt.i] },
          { value: fmt(data[region][pt.i]) },
          { value: fmt(data.log2fc[pt.i], 2) },
          { value: fmtQ(data.q[pt.i]) }
        ])
      }),
      getActions: (pt) => getActions(pt.i),
      renderSingleHitInfo: info,
      getRowKey: (pt) => String(pt.i)
    });
    dpi.attach();
    interactions.push(dpi);
  });
  const lg = svg.append("g").attr("transform", `translate(${m.left},${m.top + H + m.bottom + 14})`);
  let lx = 0;
  for (const [c, label] of [
    [STARBURST_COLORS.same, "Same direction"],
    [STARBURST_COLORS.opposite, "Opposite direction"],
    [STARBURST_COLORS.below, `Below cutoffs (|\u0394\u03B2| \u2264 ${cutoffs.minDeltaBeta} or DE q \u2265 ${cutoffs.maxQ})`]
  ]) {
    lg.append("circle").attr("cx", lx + 4).attr("cy", -4).attr("r", 4).attr("fill", c);
    const t = lg.append("text").attr("x", lx + 12).attr("font-size", 11).text(label);
    lx += 12 + (t.node()?.getComputedTextLength?.() || label.length * 6) + 18;
  }
  return { svg, plotTop: m.top, destroy: () => interactions.forEach((d) => d.destroy()) };
}

// plots/methylationStarburst/MethylationStarburst.ts
var defaultSettings = { minDeltaBeta: 0.05, maxQ: 0.05 };
var MethylationStarburst = class _MethylationStarburst extends PlotBase {
  constructor(opts, api) {
    super(opts, api);
    this.type = _MethylationStarburst.type;
    this.tip = new Menu({ padding: "5px" });
    /** the gene search's own menu, made once rather than on every render */
    this.searchTip = new Menu({ padding: "0px" });
    this.dom = {
      header: opts.header,
      holder: opts.holder.append("div").attr("data-testid", "sjpp-methylationStarburst").style("padding", "10px")
    };
  }
  static {
    this.type = "methylationStarburst";
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) throw new Error(`No plot with id='${this.id}' found`);
    const embedded = !!this.opts.embedded;
    const volcano = config.settings?.volcano || {};
    return {
      embedded,
      // embedded, only beside the volcano of a DMR scan, once its button is clicked
      show: !embedded || volcano.elementType == DMR_SCAN_ELEMENT_TYPE && !!config.settings?.methylationStarburst?.open,
      groups: config.tw.q.groups,
      // embedded, the confounding factors that the scan sent: its samples with no value of one are left out here too
      matchConfounders: embedded && sendsConfounders(volcano, this.app.vocabApi.termdbConfig) ? config.confounderTws : void 0,
      term: config.tw.term,
      filter: config.filter,
      excludeSexChr: !!(embedded ? volcano.excludeSexChr : config.excludeSexChr),
      // embedded, its plots take the volcano's height: a height edit redraws it, from the cached data
      volcanoHeight: embedded ? volcano.height : void 0,
      settings: { ...defaultSettings, ...config.settings?.methylationStarburst },
      // with the sample filter of the volcano it was opened from, when that has one
      termfilter: getCombinedTermFilter(appState, config.filter)
    };
  }
  async main() {
    const state = this.state;
    (state.embedded ? this.opts.holder : this.dom.holder).property("hidden", !state.show);
    if (!state.show) {
      this.opts.volcanoPlot?.()?.svg.style("margin-top", null);
      return;
    }
    const groups = withOthersGroup(state.groups, state.termfilter);
    const names = groups.map((g) => g.name);
    const title = `Methylation and expression by isoform: ${names[1]} vs ${names[0]}`;
    if (this.dom.header) this.dom.header.text(title);
    const de = getDefaultVolcanoSettings({}, { termType: "isoformExpression" });
    de.method = this.app.vocabApi.termdbConfig?.queries?.isoformExpressionCount?.defaultMethod || "wilcoxon";
    const { genome, dslabel } = this.app.vocabApi.vocab;
    const body = {
      genome,
      dslabel,
      // only to select samples, as the scan did: not factors of the DE run
      samplelst: { groups, ...state.matchConfounders?.length ? { matchConfounders: state.matchConfounders } : {} },
      excludeSexChr: state.excludeSexChr,
      // an isoform volcano run with this method and these filters is the same cached run
      method: de.method,
      min_count: de.minCount,
      min_total_count: de.minTotalCount,
      cpm_cutoff: de.cpmCutoff,
      filter: state.termfilter?.filter,
      filter0: state.termfilter?.filter0
    };
    const key = JSON.stringify(body);
    if (key != this.dataKey) {
      this.dom.holder.selectAll("*").remove();
      if (!this.dom.header) this.dom.holder.append("div").style("font-weight", "bold").text(title);
      const wait = this.dom.holder.append("div").attr("data-testid", "sjpp-methylationStarburst-wait").style("min-inline-size", "36em").style("padding-block", "20px").style("opacity", 0.75);
      const stopTimer = startElapsedTimer(
        wait,
        "Computing promoter and body methylation and expression for every transcript. A first run takes a few minutes."
      );
      let data;
      try {
        data = await dofetch3("termdb/methylationStarburst", { signal: this.api?.getAbortSignal(), body });
      } finally {
        stopTimer();
      }
      if ("error" in data) throw new Error(data.error);
      this.data = data;
      this.dataKey = key;
    }
    this.dom.holder.selectAll("*").remove();
    if (!this.dom.header) this.dom.holder.append("div").style("font-weight", "bold").text(title);
    const s = state.settings;
    this.renderControls(s);
    this.destroyInteractions?.();
    const drawn = drawStarburst(
      this.dom.holder,
      this.data,
      s,
      names,
      this.tip,
      (i) => this.getActions(i, groups),
      s.highlightGenes,
      this.opts.volcanoPlot?.()?.plot.height
    );
    this.dom.svg = drawn.svg;
    this.alignWithVolcano(drawn.svg, drawn.plotTop);
    this.destroyInteractions = drawn.destroy;
    this.dom.holder.append("div").style("font-size", "0.8em").style("opacity", 0.7).text(
      `${this.data.sampleSize1} vs ${this.data.sampleSize2} samples with methylation and expression; isoform DE by ${this.data.deMethod || "the volcano default"}. Each point is a transcript, its own core promoter and body against its own expression change. Click a point for its options.`
    );
  }
  /* Embedded, the starburst's plots and the volcano's start at the same height: whichever is higher on the page is
  pushed down by the difference. Measured, because the starburst's title and controls above its plots wrap with
  the width. */
  alignWithVolcano(svg, plotTop) {
    const v = this.opts.volcanoPlot?.();
    if (!v) return;
    v.svg.style("margin-top", null);
    svg.style("margin-top", null);
    const volcanoTop = v.svg.node().getBoundingClientRect().top + v.plot.y;
    const starburstTop = svg.node().getBoundingClientRect().top + plotTop;
    const d = Math.round(starburstTop - volcanoTop);
    if (d > 0) v.svg.style("margin-top", `${d}px`);
    else if (d < 0) svg.style("margin-top", `${-d}px`);
  }
  /** this plot's settings, which embedded are the volcano's config too */
  editSettings(s) {
    return this.app.dispatch({ type: "plot_edit", id: this.id, config: { settings: { methylationStarburst: s } } });
  }
  renderControls(s) {
    const div = this.dom.holder.append("div").style("margin-bottom", "8px").style("font-size", "0.9em");
    const num = (label, key, step) => {
      const l = div.append("label").style("margin-right", "15px").text(label + " ");
      l.append("input").attr("type", "number").attr("data-testid", `sjpp-methylationStarburst-${key}`).attr("step", step).attr("min", 0).style("width", "60px").property("value", s[key]).on("change", (event) => {
        const v = Number(event.target.value);
        if (Number.isFinite(v) && v >= 0) this.editSettings({ [key]: v });
      });
    };
    num("|\u0394\u03B2| >", "minDeltaBeta", 0.01);
    num("DE q <", "maxQ", 0.01);
    this.renderGeneFinder(div);
  }
  /* Genes to ring and name, found with the portal's gene search and kept in the plot settings, each removable. A
  gene's transcripts are many points, which this is the way to find among tens of thousands. */
  renderGeneFinder(div) {
    const pinned = this.state.settings.highlightGenes || [];
    const edit = (highlightGenes) => this.editSettings({ highlightGenes });
    const row = div.append("span").style("margin-right", "15px").style("display", "inline-block");
    row.append("span").text("Highlight gene or transcript ");
    const searchRow = row.append("span").style("display", "inline-block");
    const msg = row.append("span").style("margin-left", "6px").style("color", "#b00");
    const inPlot = new Set(this.data?.genes || []);
    const search = addGeneSearchbox({
      tip: this.searchTip,
      genome: this.app.opts.genome,
      row: searchRow,
      searchOnly: "gene",
      // a transcript id is taken too, see below
      placeholder: "Gene or transcript",
      hideHelp: true,
      focusOff: true,
      testid: "sjpp-methylationStarburst-findGene",
      callback: () => {
        const gene = search.geneSymbol;
        if (!gene) return;
        if (!inPlot.has(gene)) {
          msg.text(`${gene} is not in this plot`);
          return;
        }
        msg.text("");
        if (!pinned.includes(gene)) edit([...pinned, gene]);
      }
    });
    const isoformOf = new Map((this.data?.isoforms || []).map((id) => [stripAccessionVersion(id).toUpperCase(), id]));
    row.node().addEventListener(
      "keyup",
      (event) => {
        if (event.key != "Enter" || event.isComposing) return;
        const typed = String(event.target.value || "").trim();
        const id = isoformOf.get(stripAccessionVersion(typed).toUpperCase());
        if (!id) return;
        event.stopPropagation();
        event.target.value = "";
        this.searchTip.hide();
        msg.text("");
        if (!pinned.includes(id)) edit([...pinned, id]);
      },
      true
    );
    for (const gene of pinned)
      row.append("button").attr("type", "button").attr("aria-label", `Remove ${gene}`).style("margin-left", "4px").style("font-size", "0.9em").text(`${gene} \xD7`).on("click", () => edit(pinned.filter((gn) => gn != gene)));
  }
  /* What a click on a point offers, in a menu that stays until dismissed: the methylation track of its gene, and the
  transcript's own expression by the two groups, as the isoform volcano's rows offer */
  getActions(i, groups) {
    const gene = this.data.genes[i];
    const isoform = this.data.isoforms[i];
    const actions = [{ label: `Methylation track of ${gene}`, onClick: () => void this.launchLocus(gene, groups) }];
    const termdbConfig = this.app.vocabApi.termdbConfig;
    if (!termdbConfig?.queries?.isoformExpression) return actions;
    const { filter, term } = this.state;
    const summary = (childType) => this.app.dispatch({
      type: "plot_create",
      config: {
        chartType: "summary",
        childType,
        // the plot-local filter that the starburst's own DE and methylation runs apply
        filter,
        term: { q: { mode: "continuous" }, term: getIsoformTerm({ gene_name: isoform, gene }, termdbConfig) },
        term2: {
          q: { groups: sampleLevelGroups(groups, termdbConfig), type: "custom-samplelst" },
          term
        }
      }
    });
    return [
      ...actions,
      { label: "Isoform expression: violin", onClick: () => void summary("violin") },
      { label: "Isoform expression: box plot", onClick: () => void summary("boxplot") }
    ];
  }
  /* the gene's per-patient methylation and expression, with this plot's groups as the strip; in a volcano of a DMR
  scan, with the scan's DMRs */
  launchLocus(gene, groups) {
    const { filter, term } = this.state;
    return launchMethylationBrowser(
      this.app,
      { gene },
      { q: { groups, type: "custom-samplelst" }, term },
      this.opts.volcanoPlot?.()?.dmrFile,
      filter
    );
  }
  /** remove the body-mounted menus: the click menus of the plot's points and the tooltip */
  destroy() {
    this.destroyInteractions?.();
    this.tip.destroy();
    this.searchTip.destroy();
  }
  getChartImages() {
    const out = [];
    if (this.dom.svg && !this.dom.svg.empty())
      out.push({ name: "Methylation and expression by isoform", svg: this.dom.svg });
    return out;
  }
};
var componentInit = getCompInit(MethylationStarburst);
function getPlotConfig(opts) {
  if (opts.tw?.q?.groups?.length != 2) throw new Error("two sample groups are required for the starburst plot");
  return copyMerge({ hidePlotFilter: true, settings: { methylationStarburst: { ...defaultSettings } } }, opts);
}
export {
  componentInit,
  getPlotConfig
};
//# sourceMappingURL=MethylationStarburst-IW3ZR435.js.map
