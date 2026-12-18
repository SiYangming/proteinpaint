import {
  initLocusHeatmapRows,
  renderLocusHeatmap
} from "./chunk-VPTR5Z4J.js";
import {
  legend_newrow
} from "./chunk-TWAXFI6R.js";
import "./chunk-V2OJLJSK.js";
import "./chunk-CHZW26V2.js";
import {
  addGeneSearchbox,
  axisstyle,
  makeDNAMethRegionTerm,
  table2col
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
import {
  HYPER_COLOR,
  HYPO_COLOR,
  RdBu_default,
  Tableau10_default,
  axisTop,
  kernelDensityEstimator,
  kernelEpanechnikov
} from "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import {
  linear
} from "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import {
  lab2 as lab,
  rgb
} from "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// ../shared/utils/dist/src/rankSum.js
function rankSumP(a, b) {
  const n1 = a.length, n2 = b.length, n = n1 + n2;
  if (!n1 || !n2) return null;
  const all = [...a.map((v) => ({ v, g: 0 })), ...b.map((v) => ({ v, g: 1 }))].sort((x, y) => x.v - y.v);
  let r1 = 0, ties = 0;
  for (let i = 0; i < n; ) {
    let j = i;
    while (j + 1 < n && all[j + 1].v == all[i].v) j++;
    const rank = (i + j + 2) / 2, t = j - i + 1;
    for (let k = i; k <= j; k++) if (all[k].g == 0) r1 += rank;
    ties += t * t * t - t;
    i = j + 1;
  }
  const u = r1 - n1 * (n1 + 1) / 2;
  const sd = Math.sqrt(n1 * n2 / 12 * (n + 1 - ties / (n * (n - 1))));
  if (!(sd > 0)) return null;
  const z = Math.max(0, Math.abs(u - n1 * n2 / 2) - 0.5) / sd;
  return Math.min(1, 2 * normalUpper(z));
}
function normalUpper(z) {
  const x = z / Math.SQRT2;
  const t = 1 / (1 + 0.5 * x);
  const r = t * Math.exp(
    -x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))
  );
  return r / 2;
}
function bh(p) {
  const idx = p.map((v, i) => i).filter((i) => p[i] !== null);
  idx.sort((a, b) => p[b] - p[a]);
  const q = p.map(() => null);
  let running = 1;
  idx.forEach((i, r) => {
    running = Math.min(running, p[i] * idx.length / (idx.length - r));
    q[i] = running;
  });
  return q;
}

// dnameth/usagePlot.ts
var grid = Array.from({ length: 101 }, (_, i) => i / 100);
function sharesOf(a, group, k) {
  return a.parts.shares.filter((s, j) => s.length && a.groupOf[j] === group).map((s) => s[k]);
}
function drawShareViolins(g, o) {
  o.groups.forEach((gr, i) => {
    const row = g.append("g").attr("transform", `translate(0,${i * (o.h + 2)})`);
    const values = [...gr.values].sort((p, q) => p - q);
    if (!values.length) return;
    const mid = o.h / 2;
    const all = shareDensity(values);
    const first = all.findIndex((d) => d[1] > 0), last = all.length - 1 - [...all].reverse().findIndex((d) => d[1] > 0);
    const density = all.slice(Math.max(0, first - 1), last + 2);
    const top = Math.max(...density.map((d) => d[1])) || 1;
    const y = (d) => d / top * (o.h / 2);
    const path = density.map(([v, d], j) => `${j ? "L" : "M"}${o.x(v)},${mid - y(d)}`).join("") + [...density].reverse().map(([v, d]) => `L${o.x(v)},${mid + y(d)}`).join("") + "Z";
    row.append("path").attr("d", path).attr("fill", gr.color).attr("fill-opacity", 0.25).attr("stroke", gr.color);
    values.forEach(
      (v, j) => row.append("circle").attr("cx", o.x(v)).attr("cy", 2 + j * 0.618034 % 1 * (o.h - 4)).attr("r", 1.2).attr("fill", gr.color).attr("fill-opacity", 0.6)
    );
    const m = values.length >> 1;
    const median = values.length % 2 ? values[m] : (values[m - 1] + values[m]) / 2;
    row.append("line").attr("x1", o.x(median)).attr("x2", o.x(median)).attr("y1", 0).attr("y2", o.h).attr("stroke", "#000").attr("stroke-width", 1.5);
  });
}
function shareDensity(values) {
  const n = values.length;
  const mean = values.reduce((a, b) => a + b, 0) / n;
  const sd = Math.sqrt(values.reduce((a, v) => a + (v - mean) ** 2, 0) / Math.max(1, n - 1));
  const iqr = values[Math.floor(3 * n / 4)] - values[Math.floor(n / 4)];
  const spread = Math.min(sd, iqr / 1.34) || sd;
  const bw = Math.max(0.02, 0.9 * spread * n ** -0.2);
  return kernelDensityEstimator(kernelEpanechnikov(bw), grid)(values);
}
function qText(q) {
  return q < 1e-3 ? q.toExponential(1) : q.toFixed(3);
}

// dnameth/tk.ts
var groupColors = ["#1b9e77", "#d95f02", "#7570b3", "#e7298a"];
var betaColor = (b) => RdBu_default(1 - b);
var missingColor = "#bbb";
var maxIsoformParts = 5;
var otherIsoformColor = "#ccc";
var noShareColor = "#eee";
var annotationColors = ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd", "#8c564b", "#e377c2", "#17becf"];
var minIsoformTotal = 1;
var minGroupMakeups = 5;
var minRankedShare = 0.01;
var startSiteMerge = 300;
async function loadTk(tk, block) {
  block.tkcloakon(tk);
  const loadId = tk.loadId = (tk.loadId || 0) + 1;
  let error, height = 40;
  try {
    if (!tk.dslabel) throw new Error("tk.dslabel is required");
    if (!tk.tip) init(tk, block);
    tk.tklabel.text(tk.gene ? `${tk.gene} methylation` : "Methylation");
    tk.leftLabelMaxwidth = tk.tklabel.node().getBBox().width;
    const rs = block.rglst.slice(block.startidx, block.stopidx + 1);
    const data = await dofetch3("termdb/methylationLocus", {
      body: {
        genome: block.genome.name,
        dslabel: tk.dslabel,
        gene: tk.gene,
        // one span over the view; in a view of exons only, the introns between them are read too
        region: {
          chr: rs[0].chr,
          start: Math.min(...rs.map((r) => r.start)),
          stop: Math.max(...rs.map((r) => r.stop))
        },
        nbins: Math.max(1, Math.min(300, Math.floor(block.width / (tk.minColWidth || 8)))),
        filter: tk.filter,
        filter0: tk.filter0,
        sampleTypes: tk.sampleTypes,
        groupTw: tk.groupTw,
        annotationTw: tk.gene ? tk.annotationTw : void 0
      }
    });
    if (loadId != tk.loadId) return;
    if ("error" in data) throw new Error(data.error);
    if (!data.bins.length) throw new Error("No CpG in view range");
    tk.data = data;
    const dmrs = await loadDmrs(tk, block, data);
    if (loadId != tk.loadId) return;
    tk.dmrs = dmrs;
    height = render(tk, block);
  } catch (e) {
    if (loadId != tk.loadId) return;
    error = e.message || e;
    delete tk.data;
    delete tk.sortOptions;
    renderLocusHeatmap(tk, block, { rows: [], cols: [], color: betaColor, missingColor });
  }
  tk.height_main = tk.toppad + height + tk.bottompad;
  block.tkcloakoff(tk, { error });
  block.block_setheight();
  block.setllabel();
  tk.callbackOnRender?.(tk, block);
}
async function loadDmrs(tk, block, data) {
  if (!tk.dmrFile || data.groups?.length != 2) return;
  try {
    const res = await dofetch3("tkbedj", {
      method: "POST",
      body: JSON.stringify({
        genome: block.genome.name,
        file: tk.dmrFile,
        isCache: true,
        getdata: true,
        rglst: [data.region]
      })
    });
    if (res.error) return;
    const dmrs = [];
    for (const i of res.items || []) {
      const m = i.delta_beta === void 0 ? /^Δβ ([-+]?[\d.]+), (\d+) CpGs/.exec(i.name || "") : null;
      const delta = i.delta_beta ?? (m ? Number(m[1]) : void 0);
      const nCpg = i.no_cpgs ?? (m ? Number(m[2]) : void 0);
      if (delta !== void 0 && nCpg !== void 0)
        dmrs.push({ start: i.start, stop: i.stop, hyper: i.category == "hyper", delta, nCpg });
    }
    return dmrs;
  } catch (_e) {
    return;
  }
}
function init(tk, block) {
  initLocusHeatmapRows(tk);
  tk.tip = new Menu({ padding: "5px" });
  tk.geneTip = new Menu({ padding: "0px", parent_menu: tk.tkconfigtip.d.node() });
  tk.config_handle = block.maketkconfighandle(tk).on("click", () => configMenu(tk, block));
  if (block.legend) {
    const [tr, td] = legend_newrow(block, "Methylation");
    tk.tr_legend = tr;
    tk.legendTd = td;
  }
}
function configMenu(tk, block) {
  block.showtkconfigtip(tk);
  const div = tk.tkconfigtip.d.append("div").style("padding", "10px");
  const row1 = div.append("div").style("margin-bottom", "10px");
  row1.append("span").text("Gene for expression ");
  const setGene = (gene) => {
    tk.gene = gene;
    tk.tkconfigtip.hide();
    loadTk(tk, block);
  };
  const result = addGeneSearchbox({
    tip: tk.geneTip,
    genome: block.genome,
    row: row1,
    searchOnly: "gene",
    geneSymbol: tk.gene,
    placeholder: "none",
    hideHelp: true,
    // the box also calls back for the gene it is filled with
    callback: () => {
      if (result.geneSymbol != tk.gene) setGene(result.geneSymbol);
    },
    emptyInputCallback: () => setGene()
  });
  const row2 = div.append("div");
  row2.append("span").text("Sort samples by ");
  const select = row2.append("select").on("change", (event) => {
    tk.sortBy = event.target.value;
    tk.tkconfigtip.hide();
    if (tk.data) render(tk, block);
    tk.callbackOnRender?.(tk, block);
  });
  for (const o of tk.sortOptions || [])
    select.append("option").attr("value", o.key).property("selected", o.key == tk.sortBy).text(o.label);
  if (!tk.massApp || !tk.gene) return;
  const row3 = div.append("div").style("margin-top", "10px");
  row3.append("span").text("Annotate rows by ");
  const pick = row3.append("div");
  const setAnnotation = (tw) => {
    tk.annotationTw = tw;
    tk.tkconfigtip.hide();
    loadTk(tk, block);
  };
  if (tk.annotationTw) {
    row3.insert("span", "div").style("font-weight", "bold").text(tk.annotationTw.term.name + " ");
    row3.insert("button", "div").attr("type", "button").text("Remove").on("click", () => setAnnotation());
  }
  pickTerm(tk, pick, (t) => {
    const term = t.term || t;
    if (term.type == "categorical" || term.type == "condition") setAnnotation({ term, q: { type: "values" } });
    else if (term.type == "integer" || term.type == "float") setAnnotation({ term, q: { mode: "continuous" } });
    else pick.append("div").style("color", "#c00").text("Choose a categorical or numeric variable");
  });
}
async function pickTerm(tk, holder, callback) {
  const termdb = await import("./app-F6PQ6KYQ.js");
  const state = tk.massApp.getState();
  termdb.appInit({
    holder: holder.append("div"),
    vocabApi: tk.massApp.vocabApi,
    state: {
      vocab: state.vocab,
      activeCohort: state.activeCohort,
      nav: { header_mode: "search_only" },
      tree: { usecase: { target: "summary", detail: "term2" } }
    },
    tree: { click_term: callback }
  });
}
function annotationOf(tk, data) {
  const tw = tk.annotationTw;
  if (!tw || !data.samples.some((s) => s.annotation !== void 0)) return;
  const term = tw.term;
  const label = term.name || "Annotation";
  if (term.type == "integer" || term.type == "float") {
    const v = data.samples.map((s) => Number(s.annotation)).filter(Number.isFinite);
    const lo = Math.min(...v), span = Math.max(...v) - lo || 1;
    return {
      label,
      legend: [[`${label}, lowest to highest`, "#555"]],
      rank: (s) => Number.isFinite(Number(s.annotation)) ? Number(s.annotation) : Infinity,
      text: (s) => s.annotation === void 0 ? "no value" : String(s.annotation),
      column: (rows) => ({
        label,
        colors: rows.map(() => "#555"),
        widths: rows.map(
          (s) => Number.isFinite(Number(s.annotation)) ? 0.05 + 0.95 * (Number(s.annotation) - lo) / span : 0
        )
      })
    };
  }
  const keys = Object.keys(term.values || {});
  for (const s of data.samples)
    if (s.annotation !== void 0 && !keys.includes(String(s.annotation))) keys.push(String(s.annotation));
  const seen = keys.filter((k) => data.samples.some((s) => String(s.annotation) == k));
  const colorOf = (k) => term.values?.[k]?.color || annotationColors[keys.indexOf(k) % annotationColors.length];
  const labelOf = (k) => term.values?.[k]?.label || k;
  return {
    label,
    legend: seen.map((k) => [labelOf(k), colorOf(k)]),
    rank: (s) => s.annotation === void 0 ? Infinity : keys.indexOf(String(s.annotation)),
    text: (s) => s.annotation === void 0 ? "no value" : labelOf(String(s.annotation)),
    column: (rows) => ({
      label,
      colors: rows.map((s) => s.annotation === void 0 ? "#fff" : colorOf(String(s.annotation)))
    })
  };
}
function render(tk, block) {
  const data = tk.data;
  const { samples, region, unit, groups = [] } = data;
  const hasGene = !!data.gene;
  const bins = block.rglst[block.startidx].reverse ? [...data.bins].reverse() : data.bins;
  const values = tk.groupTw?.term?.values || {};
  const groupColor = (g) => values[g]?.color || groupColors[groups.indexOf(g)] || "#888";
  const series = getSeries(data, groupColor);
  const twoGroups = groups.length == 2;
  const exprLabel = `${tk.gene} ${unit}`;
  const annotation = annotationOf(tk, data);
  const isoforms = isoformParts(data);
  const usage = isoforms ? isoformUsage(isoforms.shares, samples, groups, isoforms.q) : void 0;
  const starts = isoforms ? startSiteShares(data) : void 0;
  tk.sortOptions = [
    ...hasGene ? [{ key: "expression", label: exprLabel }] : [],
    ...groups.length ? [{ key: "group", label: "Group" }] : [],
    { key: "beta", label: "Mean \u03B2 in view" },
    ...annotation ? [{ key: "annotation", label: `${groups.length ? "Group, then " : ""}${annotation.label}` }] : [],
    // an isoform apart, not the rest of them
    ...(isoforms?.ids || []).map((id) => ({
      key: `share:${id}`,
      label: `${groups.length ? "Group, then share" : "Share"} of ${id}`
    })),
    // a start site, the isoforms that start there together; as the start-site usage of a link scan
    ...(starts?.sites || []).map((site) => ({
      key: `start:${site.pos}`,
      label: `${groups.length ? "Group, then use" : "Use"} of the start site at ${data.region.chr}:${site.pos + 1} (${site.isoforms.length == 1 ? site.isoforms[0] : `${site.isoforms.length} isoforms`})`
    }))
  ];
  if (!tk.sortOptions.some((o) => o.key == tk.sortBy)) tk.sortBy = tk.sortOptions[0].key;
  const idx = samples.map((_, j) => j);
  if (tk.sortBy == "group") {
    const gi = (j) => samples[j].group === void 0 ? groups.length : groups.indexOf(samples[j].group);
    idx.sort((a, b) => gi(a) - gi(b));
  } else if (tk.sortBy == "beta") {
    const mean = samples.map((_, j) => meanOf(bins.map((b) => b.beta[j])) ?? -1);
    idx.sort((a, b) => mean[a] - mean[b]);
  } else if (tk.sortBy.startsWith("share:") && isoforms) {
    const k = isoforms.ids.indexOf(tk.sortBy.slice(6));
    const share = (j) => isoforms.shares[j][k] ?? -1;
    const gi = (j) => samples[j].group === void 0 ? groups.length : groups.indexOf(samples[j].group);
    idx.sort((a, b) => gi(a) - gi(b) || share(b) - share(a));
  } else if (tk.sortBy.startsWith("start:") && starts) {
    const k = starts.sites.findIndex((s) => `start:${s.pos}` == tk.sortBy);
    const share = (j) => starts.shares[j][k] ?? -1;
    const gi = (j) => samples[j].group === void 0 ? groups.length : groups.indexOf(samples[j].group);
    idx.sort((a, b) => gi(a) - gi(b) || share(b) - share(a));
  } else if (tk.sortBy == "annotation" && annotation) {
    const gi = (j) => samples[j].group === void 0 ? groups.length : groups.indexOf(samples[j].group);
    idx.sort((a, b) => gi(a) - gi(b) || annotation.rank(samples[a]) - annotation.rank(samples[b]));
  }
  const stats = [];
  const means = series.map((sr) => bins.map((b) => seriesMean(b, sr)));
  stats.push({
    label: "Mean \u03B2",
    domain: [0, 1],
    lines: series.map((sr, k) => ({ color: sr.color, values: means[k] })),
    ...twoGroups ? { fill: { values: [means[0], means[1]], colors: [HYPO_COLOR, HYPER_COLOR] } } : {}
  });
  if (hasGene) {
    const within = groups.length > 0;
    const r = bins.map((b) => within ? { rho: b.rhoWithin, q: b.qWithin } : { rho: b.rho, q: b.q });
    const top = Math.max(0.25, Math.ceil(Math.max(...r.map((x) => Math.abs(x.rho ?? 0))) * 4) / 4);
    stats.push({
      label: within ? `\u03C1 with ${unit}, within groups` : `\u03C1 with ${unit}`,
      domain: [-top, top],
      // one neutral color, so that color means methylation only
      bars: r.map((x) => x.rho === void 0 ? null : { v: x.rho, color: "#333", opacity: x.q < 0.05 ? 0.85 : 0.3 })
    });
  }
  const dmrs = twoGroups ? tk.dmrs || [] : [];
  const dmrOf = bins.map(
    (b) => dmrs.filter((d) => d.start <= b.stop && d.stop >= b.start).sort((x, y) => Math.abs(y.delta) - Math.abs(x.delta))[0]
  );
  const viewDmrs = dmrs.filter((d) => d.stop >= region.start && d.start <= region.stop);
  const sizes = viewDmrs.map((d) => Math.abs(d.delta));
  tk.dmrDeltaRange = sizes.length ? [Math.min(...sizes), Math.max(...sizes)] : [0, 0.1];
  tk.dmrSigns = [...new Set(viewDmrs.map((d) => Math.sign(d.delta)))].filter((s) => s);
  const dmrFill = dmrColor(tk.dmrDeltaRange[0], tk.dmrDeltaRange[1]);
  const reverse = !!block.rglst[block.startidx].reverse;
  const xAt = (pos) => {
    if (pos <= region.start) return reverse ? block.width : 0;
    if (pos >= region.stop) return reverse ? 0 : block.width;
    return block.seekcoord(region.chr, pos)[0]?.x;
  };
  const intervals = tk.dmrs && twoGroups ? {
    label: "DMRs",
    items: viewDmrs.map((d) => ({
      x0: xAt(d.start) ?? 0,
      x1: xAt(d.stop) ?? 0,
      color: dmrFill(d.delta),
      stroke: d.hyper ? HYPER_COLOR : HYPO_COLOR
    })),
    onHover: (event, i) => {
      const d = viewDmrs[i];
      tk.tip.clear();
      const table = table2col({ holder: tk.tip.d });
      table.addRow("DMR", `${region.chr}:${d.start}-${d.stop}`);
      table.addRow("Direction", d.hyper ? `hyper in ${groups[1]}` : `hypo in ${groups[1]}`);
      table.addRow("Mean \u0394\u03B2", round(d.delta));
      table.addRow("CpGs", d.nCpg);
      table.addRow("Length", `${(d.stop - d.start + 1).toLocaleString()} bp`);
      tk.tip.show(event.clientX, event.clientY);
    },
    onOut: () => tk.tip.hide()
  } : void 0;
  const models = isoforms && usage ? [isoformRows(data, isoforms, usage, groupColor, xAt, tk, reverse)] : [];
  const annotations = [];
  if (hasGene) {
    const logv = idx.map((j) => Math.log2(samples[j].value + 1));
    const maxv = Math.max(...logv) || 1;
    annotations.push({ label: exprLabel, colors: idx.map(() => "#555"), widths: logv.map((v) => v / maxv) });
  }
  if (isoforms)
    annotations.push({
      label: "Isoform share",
      // a sample with no makeup, its isoforms under minIsoformTotal, is a pale row across
      parts: idx.map(
        (j) => isoforms.shares[j].length ? isoforms.shares[j].map((width, k) => ({ width, color: isoforms.colors[k] })) : [{ width: 1, color: noShareColor }]
      )
    });
  if (groups.length)
    annotations.push({
      label: "Group",
      colors: idx.map((j) => samples[j].group === void 0 ? "#fff" : groupColor(samples[j].group))
    });
  if (annotation) annotations.push(annotation.column(idx.map((j) => samples[j])));
  const nCpg = bins.reduce((n, b) => n + b.nCpg, 0);
  const canViolin = false;
  const height = renderLocusHeatmap(tk, block, {
    rows: idx.map((j) => samples[j].name),
    cols: bins.map((b) => ({
      x: block.seekcoord(region.chr, (b.start + b.stop) / 2)[0]?.x,
      values: idx.map((j) => b.beta[j])
    })),
    color: betaColor,
    missingColor,
    // sorted by group: a gap where the next group starts
    rowBreaks: tk.sortBy == "group" || (tk.sortBy.startsWith("share:") || tk.sortBy == "annotation") && groups.length ? idx.flatMap((j, i) => i && samples[j].group !== samples[idx[i - 1]].group ? [i] : []) : [],
    stats,
    annotations,
    intervals,
    models,
    note: [
      `${samples.length} samples`,
      nCpg == bins.length ? `${nCpg} CpGs` : `${bins.length} bins of ~${Math.round(nCpg / bins.length)} CpGs`
    ],
    onHover: (event, col, row) => {
      const b = bins[col];
      const x0 = block.seekcoord(region.chr, b.start)[0]?.x, x1 = block.seekcoord(region.chr, b.stop)[0]?.x;
      if (x0 !== void 0 && x1 !== void 0)
        block.cursorhlbar.attr("x", block.leftheadw + block.lpad + Math.min(x0, x1)).attr("width", Math.max(2, Math.abs(x1 - x0) + block.exonsf)).attr("y", tk.yoff + height).attr("height", Math.max(0, block.totalheight() - tk.yoff - height));
      tk.tip.clear();
      const table = table2col({ holder: tk.tip.d });
      if (row >= 0) {
        const s = samples[idx[row]];
        table.addRow("Sample", s.name);
        if (hasGene) table.addRow(exprLabel, round(s.value));
        if (s.group !== void 0) table.addRow("Group", s.group);
        if (annotation) table.addRow(annotation.label, annotation.text(s));
        if (isoforms && !isoforms.shares[idx[row]].length)
          table.addRow("Isoform share", `none: isoforms under ${minIsoformTotal} ${isoforms.unit} in all`);
        else if (isoforms)
          isoforms.labels.forEach((label, k) => {
            const share = isoforms.shares[idx[row]][k];
            if (share) table.addRow(label, `${Math.round(share * 100)}% of the isoforms' ${isoforms.unit}`);
          });
      }
      table.addRow(b.nCpg == 1 ? "CpG" : "Bin", `${region.chr}:${b.start}${b.nCpg == 1 ? "" : "-" + b.stop}`);
      if (b.nCpg > 1) table.addRow("CpGs", b.nCpg);
      if (row >= 0) table.addRow("\u03B2", b.beta[idx[row]] === null ? "too few reads" : round(b.beta[idx[row]]));
      if (hasGene && b.rhoWithin !== void 0)
        table.addRow("Spearman \u03C1, within groups", rhoText({ rho: b.rhoWithin, q: b.qWithin }));
      if (hasGene) table.addRow(groups.length ? "Spearman \u03C1, all samples" : "Spearman \u03C1", rhoText(b));
      for (const g of b.byGroup || []) table.addRow(`\u03C1 in ${g.group}`, rhoText(g));
      for (const sr of series) {
        const m = seriesMean(b, sr);
        table.addRow(`Mean \u03B2, ${sr.label}`, m === null ? "no data" : round(m));
      }
      if (twoGroups) {
        const d = diff(b, series);
        table.addRow("\u0394\u03B2", d === null ? "no data" : round(d));
      }
      const dmr = dmrOf[col];
      if (dmr) table.addRow("DMR", `${region.chr}:${dmr.start}-${dmr.stop}, \u0394\u03B2 ${round(dmr.delta)}, ${dmr.nCpg} CpGs`);
      if (canViolin) table.addRow("", "Click for a violin plot");
      tk.tip.show(event.clientX, event.clientY);
    },
    onOut: () => {
      tk.tip.hide();
      block.cursorhlbar.attr("width", 0).attr("y", 0);
    },
    onClick: (col) => {
      if (!canViolin) return;
      tk.tip.hide();
      launchViolin(tk, region.chr, bins[col]);
    }
  });
  renderLegend(tk, data, series, isoforms, usage, annotation);
  return height;
}
function isoformParts(data) {
  const ids = data.expressedIsoforms || [];
  const complete = (v) => hasMakeup(v, ids.length);
  if (ids.length < 2 || !data.samples.some((s) => complete(s.isoformValues))) return;
  if (groupMakeups(data).some((g) => g.n < minGroupMakeups)) return;
  const total = ids.map(
    (_, k) => data.samples.reduce((sum, s) => sum + (complete(s.isoformValues) ? s.isoformValues[k] : 0), 0)
  );
  const byTotal = (a, b) => total[b] - total[a];
  const test = twoGroupShareTest(data, ids, complete);
  const top = ids.map((_, k) => k).filter((k) => total[k] > 0).sort(test ? (a, b) => (test.p[a] ?? 2) - (test.p[b] ?? 2) || byTotal(a, b) : byTotal).slice(0, maxIsoformParts);
  if (!top.length) return;
  const hasOther = ids.length > top.length;
  return {
    // the isoforms shown apart, in the order of their parts; labels has the rest too
    ids: top.map((k) => ids[k]),
    labels: [...top.map((k) => ids[k]), ...hasOther ? [`${ids.length - top.length} other isoforms`] : []],
    colors: [...top.map((_, i) => Tableau10_default[i]), ...hasOther ? [otherIsoformColor] : []],
    ...test ? { q: [...top.map((k) => test.q[k]), ...hasOther ? [null] : []] } : {},
    shares: data.samples.map((s) => {
      const v = s.isoformValues;
      if (!complete(v)) return [];
      const sum = v.reduce((a, b) => a + b, 0);
      const mine = top.map((k) => v[k] / sum);
      return hasOther ? [...mine, Math.max(0, 1 - mine.reduce((a, b) => a + b, 0))] : mine;
    }),
    // the isoforms' own unit, which a dataset sets apart from the gene's
    unit: data.isoformUnit || "expression"
  };
}
function startSiteShares(data) {
  const ids = data.expressedIsoforms || [];
  const models = (data.isoforms || []).filter((g) => !data.gene || g.chr == data.gene.chr);
  const tss = new Map(models.map((g) => [g.isoform, g.strand == "-" ? g.stop - 1 : g.start]));
  const sites = [];
  for (const k of ids.map((_, k2) => k2).sort((a, b) => (tss.get(ids[a]) ?? 0) - (tss.get(ids[b]) ?? 0))) {
    const p = tss.get(ids[k]);
    if (p === void 0) continue;
    const site = sites[sites.length - 1];
    if (site && p - site.last <= startSiteMerge) {
      site.members.push(k);
      site.last = p;
    } else sites.push({ pos: p, last: p, members: [k] });
  }
  if (sites.length < 2) return;
  return {
    sites: sites.map((s) => ({ pos: s.pos, isoforms: s.members.map((k) => ids[k]) })),
    shares: data.samples.map((s) => {
      const v = s.isoformValues;
      if (!hasMakeup(v, ids.length)) return sites.map(() => null);
      const sum = v.reduce((a, b) => a + b, 0);
      return sites.map((site) => site.members.reduce((a, k) => a + v[k], 0) / sum);
    })
  };
}
function hasMakeup(v, nIsoforms) {
  return !!v && v.length == nIsoforms && v.every((x) => x !== null) && v.reduce((a, b) => a + b, 0) >= minIsoformTotal;
}
function groupMakeups(data) {
  const nIsoforms = data.expressedIsoforms?.length || 0;
  return (data.groups || []).map((name) => ({
    name,
    n: data.samples.filter((s) => s.group === name && hasMakeup(s.isoformValues, nIsoforms)).length
  }));
}
function twoGroupShareTest(data, ids, complete) {
  if (data.groups?.length != 2) return;
  const shares = data.groups.map(
    (g) => data.samples.flatMap((s) => {
      const v = s.isoformValues;
      if (s.group !== g || !complete(v)) return [];
      const sum = v.reduce((a, b) => a + b, 0);
      return [v.map((x) => x / sum)];
    })
  );
  if (shares.some((s) => !s.length)) return;
  const mean = (s, k) => s.reduce((a, x) => a + x[k], 0) / s.length;
  const p = ids.map(
    (_, k) => Math.max(mean(shares[0], k), mean(shares[1], k)) < minRankedShare ? null : rankSumP(
      shares[0].map((x) => x[k]),
      shares[1].map((x) => x[k])
    )
  );
  return { p, q: bh(p) };
}
function isoformUsage(shares, samples, groups, q) {
  if (!groups.length) return;
  const nParts = Math.max(0, ...shares.map((s) => s.length));
  if (!nParts) return;
  const of = groups.map((g) => shares.filter((s, j) => s.length && samples[j].group === g));
  const out = {
    groups: groups.map((name, i) => ({
      name,
      n: of[i].length,
      mean: Array.from(
        { length: nParts },
        (_, k) => of[i].length ? of[i].reduce((sum, s) => sum + s[k], 0) / of[i].length : 0
      )
    }))
  };
  if (groups.length == 2 && q) out.q = q;
  else if (groups.length == 2) {
    const p = Array.from(
      { length: nParts },
      (_, k) => rankSumP(
        of[0].map((s) => s[k]),
        of[1].map((s) => s[k])
      )
    );
    out.q = bh(p);
  }
  return out;
}
function dmrColor(min, max) {
  const ramp = (c) => lab(lab("#fff", c)(0.25), rgb(c).darker(0.8).formatHex());
  const hypo = ramp(HYPO_COLOR), hyper = ramp(HYPER_COLOR);
  return (delta) => {
    const t = max > min ? Math.min(1, Math.max(0, (Math.abs(delta) - min) / (max - min))) : 1;
    return (delta < 0 ? hypo : hyper)(t);
  };
}
function getSeries(data, groupColor) {
  const { samples, groups, unit } = data;
  if (groups?.length) return groups.map((g) => ({ label: g, color: groupColor(g), pick: (j) => samples[j].group === g }));
  if (!data.gene) return [{ label: "all samples", color: "#333", pick: () => true }];
  const n = samples.length;
  return [
    { label: `low ${unit}`, color: "#bbb", from: 0, to: n / 3 },
    { label: `mid ${unit}`, color: "#777", from: n / 3, to: 2 * n / 3 },
    { label: `high ${unit}`, color: "#000", from: 2 * n / 3, to: n }
  ].map((t) => ({ label: t.label, color: t.color, pick: (j) => j >= t.from && j < t.to }));
}
function meanOf(values) {
  let sum = 0, n = 0;
  for (const v of values) {
    if (v === null) continue;
    sum += v;
    n++;
  }
  return n ? sum / n : null;
}
function seriesMean(bin, s) {
  return meanOf(bin.beta.filter((_, j) => s.pick(j)));
}
function diff(bin, series) {
  const a = seriesMean(bin, series[0]), b = seriesMean(bin, series[1]);
  return a === null || b === null ? null : b - a;
}
function renderLegend(tk, data, series, isoforms, usage, annotation) {
  if (!tk.legendTd) return;
  tk.legendTd.selectAll("*").remove();
  const div = tk.legendTd.append("div").style("font-size", ".8em").style("padding", "5px");
  const item = (swatch, text) => {
    const s = div.append("span").style("margin-right", "15px").style("white-space", "nowrap");
    s.append("span").attr("style", `display:inline-block;vertical-align:middle;margin-right:4px;${swatch}`);
    s.append("span").text(text);
  };
  const stops = [0, 0.25, 0.5, 0.75, 1].map(betaColor).join(",");
  item(`width:80px;height:12px;background:linear-gradient(to right,${stops})`, "\u03B2 0 to 1");
  item(`width:12px;height:12px;background:${missingColor}`, "too few reads");
  for (const s of series) item(`width:16px;height:2px;background:${s.color}`, `mean \u03B2, ${s.label}`);
  if (data.groups?.length == 2) {
    item(`width:12px;height:12px;background:${HYPER_COLOR};opacity:.35`, `${data.groups[1]} higher`);
    item(`width:12px;height:12px;background:${HYPO_COLOR};opacity:.35`, `${data.groups[1]} lower`);
  }
  if (tk.dmrs && data.groups?.length == 2) {
    const [lo, hi] = tk.dmrDeltaRange || [0, 0.1], fill = dmrColor(lo, hi);
    const stops2 = (sign) => [0, 0.25, 0.5, 0.75, 1].map((t) => fill(sign * (lo + t * (hi - lo)))).join(",");
    const signs = tk.dmrSigns || [];
    if (!signs.length) item("", "no DMR of the scan in view");
    else
      item(
        "",
        `DMR of the scan at its length, |mean \u0394\u03B2| ${round(lo)} to ${round(hi)} (${data.groups[1]} \u2212 ${data.groups[0]}):`
      );
    if (signs.includes(-1))
      item(`width:60px;height:8px;background:linear-gradient(to right,${stops2(-1)})`, "hypomethylated");
    if (signs.includes(1))
      item(`width:60px;height:8px;background:linear-gradient(to right,${stops2(1)})`, "hypermethylated");
  }
  if (data.gene) item("width:12px;height:12px;background:#333;opacity:.3", "\u03C1 faded if q \u2265 0.05");
  if (data.gene) item("width:16px;height:6px;background:#555", `log2(${data.unit}+1)`);
  if (data.gene && data.groups?.length)
    item("", "\u03C1 within groups: each group's \u03C1, pooled, so that a difference between the groups does not make one");
  if (!isoforms && (data.expressedIsoforms?.length || 0) > 1) {
    const makeups = groupMakeups(data);
    if (makeups.some((g) => g.n < minGroupMakeups))
      item(
        "",
        `isoform shares not shown: samples whose ${tk.gene} isoforms add up to ${minIsoformTotal} ${data.isoformUnit || "expression"} or more, ${makeups.map((g) => `${g.name} ${g.n}`).join(", ")}, and ${minGroupMakeups} needed in each group`
      );
  }
  if (isoforms) {
    const starts = new Map((data.isoforms || []).map((g) => [g.isoform, g.strand == "-" ? g.stop : g.start]));
    item(
      "",
      `share of the ${isoforms.unit} of the isoforms of ${tk.gene}` + // how the isoforms shown apart were picked, as with two groups it is not by expression
      (isoforms.q ? ", the isoforms whose share differs the most between the groups (Wilcoxon p):" : ":")
    );
    isoforms.labels.forEach((label, k) => {
      const start = starts.get(label);
      item(
        `width:12px;height:12px;background:${isoforms.colors[k]}`,
        // with its start, as isoforms that start apart can differ in the methylation there
        `${label}${start === void 0 ? "" : ` (start ${data.region.chr}:${start + 1})`}` + // each group's mean share, and the test of the two
        (usage ? `: ${usage.groups.map((g) => `${Math.round(g.mean[k] * 100)}%`).join(" vs ")}` + (usage.q?.[k] == null ? "" : `, q ${qText(usage.q[k])}`) : "")
      );
    });
    if (isoforms.shares.some((x) => !x.length))
      item(
        `width:12px;height:12px;background:${noShareColor};border:1px solid #ccc;box-sizing:border-box`,
        `isoforms under ${minIsoformTotal} ${isoforms.unit} in all: no share, too little expression to split`
      );
    if (usage) {
      const box = div.append("div").style("margin-top", "4px");
      for (const g of usage.groups) {
        const row = box.append("div").style("display", "flex").style("align-items", "center").style("gap", "6px");
        const bar = row.append("div").style("display", "flex").style("width", "120px").style("height", "10px");
        g.mean.forEach(
          (m, k) => bar.append("div").style("width", `${m * 100}%`).style("background", isoforms.colors[k])
        );
        row.append("span").text(`${g.name}, mean of ${g.n} samples`);
      }
      if (usage.q)
        box.append("div").text("q: Wilcoxon rank-sum of the shares between the groups, BH across the isoforms");
    }
  }
  if (annotation) {
    item("", `${annotation.label}:`);
    for (const [label, color] of annotation.legend) item(`width:12px;height:12px;background:${color}`, label);
  }
}
function isoformRows(data, isoforms, usage, groupColor, xAt, tk, reverse = false) {
  const violinH = tk.violinHeight || 14, colW = 130, qW = 62;
  const byId = new Map((data.isoforms || []).map((g) => [g.isoform, g]));
  const groupOf = data.samples.map((s) => s.group);
  const ks = isoforms.ids.map((_, k) => k).filter((k) => byId.has(isoforms.ids[k]));
  const columns = [
    {
      title: `Share of isoform ${isoforms.unit}`,
      x: linear().domain([0, 1]).range([0, colW]),
      ticks: [0, 0.5, 1],
      format: (v) => `${v * 100}%`,
      values: (k, g) => sharesOf({ parts: isoforms, groupOf }, g, k),
      q: (k) => usage.q?.[k]
    }
  ];
  const px = (pos) => xAt(pos) ?? 0;
  return {
    label: "Isoforms",
    headerHeight: 32,
    rowHeight: usage.groups.length * (violinH + 2) + 6,
    rightWidth: columns.length * (colW + qW),
    rows: ks.map((k) => {
      const g = byId.get(isoforms.ids[k]);
      return {
        label: isoforms.ids[k],
        color: isoforms.colors[k],
        line: [px(g.start), px(g.stop)],
        exons: (g.exon || []).map(([a, b]) => [px(a), px(b)]),
        // as the gene track draws it: a noncoding transcript has no coding parts, and every exon is drawn as an UTR
        coding: (g.coding || []).map(([a, b]) => [px(a), px(b)]),
        // as it reads on screen, which a reversed view turns
        strand: g.strand == "-" != reverse ? "-" : "+"
      };
    }),
    right: (rg, i) => {
      const k = ks[i];
      columns.forEach((c, ci) => {
        const cg = rg.append("g").attr("transform", `translate(${ci * (colW + qW)},0)`);
        if (i == 0) {
          cg.append("text").attr("y", -20).attr("font-size", 10).attr("font-weight", "bold").text(c.title);
          axisstyle({
            axis: cg.append("g").attr("transform", "translate(0,-2)").call(
              axisTop(c.x).tickValues(c.ticks).tickFormat((v) => c.format(v)).tickSize(3)
            ),
            color: "#555",
            fontsize: 9
          });
        }
        drawShareViolins(cg.append("g").attr("transform", "translate(0,3)"), {
          groups: usage.groups.map((gr) => ({ color: groupColor(gr.name), values: c.values(k, gr.name) })),
          x: c.x,
          h: violinH
        });
        const q = c.q(k);
        if (q !== void 0 && q !== null)
          cg.append("text").attr("x", colW + 6).attr("y", 3 + usage.groups.length * (violinH + 2) / 2).attr("dominant-baseline", "central").attr("font-size", 10).attr("font-weight", q < 0.05 ? "bold" : "normal").text(`q ${qText(q)}`);
      });
    },
    onHover: (event, i) => {
      const k = ks[i];
      const g = byId.get(isoforms.ids[k]);
      tk.tip.clear();
      const table = table2col({ holder: tk.tip.d });
      table.addRow("Isoform", isoforms.ids[k]);
      table.addRow("Start", `${data.region.chr}:${(g.strand == "-" ? g.stop : g.start) + 1} (${g.strand})`);
      for (const gr of usage.groups)
        table.addRow(`Mean share, ${gr.name}`, `${Math.round(gr.mean[k] * 100)}% of ${gr.n} samples`);
      const q = usage.q?.[k];
      if (q !== void 0 && q !== null) table.addRow("q, share", qText(q));
      tk.tip.show(event.clientX, event.clientY);
    },
    onOut: () => tk.tip.hide()
  };
}
function launchViolin(tk, chr, bin) {
  const term2 = makeDNAMethRegionTerm({ chr, start: bin.start, stop: bin.stop }, tk.massApp.vocabApi, {
    sampleTypes: tk.sampleTypes,
    sampleTypeLabel: tk.sampleTypeLabel
  });
  tk.massApp.dispatch({
    type: "plot_create",
    config: {
      chartType: "summary",
      childType: "violin",
      term: { q: { mode: "continuous" }, term: { type: "geneExpression", gene: tk.gene, name: tk.gene } },
      term2: { q: { mode: "discrete" }, term: term2 },
      // the track's cohort: divided by its groups, which leaves out a sample in none, under the plot's own filter
      ...tk.groupTw ? { term0: structuredClone(tk.groupTw) } : {},
      filter: tk.plotFilter
    }
  });
}
function rhoText(b) {
  if (b.rho === void 0) return "not tested";
  const q = b.q;
  return `${round(b.rho)} (q ${q < 1e-16 ? "<1e-16" : q < 1e-3 ? q.toExponential(1) : q.toFixed(3)})`;
}
function round(v) {
  return Math.abs(v) >= 100 ? Math.round(v) : Number(v.toPrecision(3));
}
export {
  annotationOf,
  dmrColor,
  groupMakeups,
  isoformParts,
  isoformUsage,
  loadTk,
  startSiteShares
};
//# sourceMappingURL=tk-SVCN455Z.js.map
