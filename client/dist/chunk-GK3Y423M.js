import {
  showSamplePicker
} from "./chunk-FUYKGCVN.js";
import {
  makeAsyncCard,
  makeTileCard,
  makeTileGrid,
  tileExpandState
} from "./chunk-MFF5VLTV.js";
import {
  fetchFacetData
} from "./chunk-YXOKT4PA.js";
import {
  drawChord,
  getChordGroups,
  getChordPairs
} from "./chunk-C42SRKFB.js";
import {
  GeneSetEditUI,
  PlotBase,
  axisBottom,
  axisTop,
  axisstyle,
  filterInit,
  getBrainImagingSampleSet,
  getCombinedTermFilter,
  getNormalRoot,
  renderTable
} from "./chunk-DG5GNQSU.js";
import {
  importPlot
} from "./chunk-FTRQE7MV.js";
import {
  Menu
} from "./chunk-AHPCXZV3.js";
import {
  escapeHtml
} from "./chunk-MYV2MMQH.js";
import {
  dofetch3,
  getVafCounts
} from "./chunk-QCLZ5DUA.js";
import {
  getDateStrFromNumber,
  isNumericTerm
} from "./chunk-PTSFZXIV.js";
import {
  SINGLECELL_LR_PLOT_NAME,
  dt2label,
  dtcnv,
  dtfusionrna,
  dtitd,
  dtsnvindel,
  dtsv,
  isGermlineOrigin,
  mclass
} from "./chunk-2DGBNLMN.js";
import {
  copyMerge,
  getCompInit
} from "./chunk-ASEZQPPW.js";
import {
  format,
  linear,
  ticks
} from "./chunk-ZZEAF6WQ.js";
import {
  select
} from "./chunk-P4TS6YMS.js";

// plots/sampleView/sampleView.outliers.ts
var EXPRESSION_LIMIT = 100;
var MAX_CUSTOM_GROUPS = 20;
var FACE_ROWS = 5;
var FIT_BARS = 10;
var FIT_NEIGHBORS_MIN_ITEMS = 10;
var FIT_MIN_ITEMS = 5;
var ITEMS_KEY = "	items:";
var MAX_ITEMS = 500;
var MIN_ABS_Z = 1;
var TOP_ROWS = 10;
var HIGH_COLOR = "#c2410c";
var LOW_COLOR = "#1d4ed8";
var BOX_FILL = "#e5e7eb";
var BOX_LINE = "#9ca3af";
var MEDIAN_COLOR = "#374151";
var ZERO_COLOR = "#e5e7eb";
var AXIS_COLOR = "#6b7280";
var BOX_PAD = 2;
var OWN_AXIS_TICK_GAP = 26;
function getOutlierTool(kind, title) {
  return {
    key: "outliers:" + kind,
    title,
    scope: "sample",
    load: async ([sample], ctx) => {
      const first = await fetchOutliers(ctx, sample, kind);
      if (!first) return null;
      return { first, byReference: /* @__PURE__ */ new Map([[first.reference.id, Promise.resolve(first)]]) };
    },
    renderFace: (face, data) => renderFace(face, data.first, kind),
    renderExpanded: (holder, data, [sample], ctx) => renderExpanded(holder, data, sample, ctx, kind)
  };
}
var customFilters = /* @__PURE__ */ new WeakMap();
var filterDestroyers = /* @__PURE__ */ new WeakMap();
var customItems = /* @__PURE__ */ new WeakMap();
async function fetchOutliers(ctx, sample, kind, reference, referenceFilter, opts = {}) {
  const vocabApi = ctx.app.vocabApi;
  const headers = await vocabApi.mayGetAuthHeaders("termdb");
  const body = { genome: ctx.vocab.genome, dslabel: ctx.vocab.dslabel, sample: sample.sampleName, kind };
  if (reference) body.reference = reference;
  if (referenceFilter) body.referenceFilter = referenceFilter;
  if (opts.groupFit) body.groupFit = true;
  if (opts.selectedItems) body.selectedItems = opts.selectedItems;
  if (kind == "geneExpression") body.limit = EXPRESSION_LIMIT;
  const r = await vocabApi.dofetch3("termdb/sampleOutliers", { headers, body }, vocabApi.opts.fetchOpts);
  if (r?.status == 404) return null;
  if (r?.error) throw r.error;
  return r;
}
function referenceText(r) {
  const ref = r.reference;
  return `vs ${ref.label}${ref.value ? ": " + ref.value : ""} (${ref.n.toLocaleString()} samples)`;
}
function renderFace(face, r, kind) {
  const high = r.high.filter((row) => row.z > 0).slice(0, FACE_ROWS);
  const low = r.low.slice(0, FACE_ROWS);
  const max = Math.max(1, ...[...high, ...low].map((row) => Math.abs(row.z)));
  const domain = getSharedDomain([...high, ...low], kind);
  const table = face.append("div").style("margin-top", "6px").style("font-size", ".72em");
  for (const row of [...high, ...low]) {
    const line = table.append("div").style("display", "flex").style("align-items", "center").style("gap", "4px").style("height", "15px").attr("title", `${row.name}: z = ${row.z}, value ${row.value.toFixed(2)}${r.unit ? " " + r.unit : ""}`);
    line.append("div").style("flex", "1").style("white-space", "nowrap").style("overflow", "hidden").style("text-overflow", "ellipsis").text(row.name);
    const cell = line.append("div").style("width", "70px").style("flex", "none");
    if (row.box) {
      line.attr("title", null);
      renderBox(cell, row, r, kind, 70, 13, domain);
    } else {
      const bar = cell.style("position", "relative").style("height", "9px");
      bar.append("div").style("position", "absolute").style("top", "0").style("height", "9px").style("left", row.z > 0 ? "35px" : `${35 - 35 * Math.abs(row.z) / max}px`).style("width", `${35 * Math.abs(row.z) / max}px`).style("background", row.z > 0 ? HIGH_COLOR : LOW_COLOR);
    }
    line.append("div").style("width", "30px").style("flex", "none").style("text-align", "right").text(row.z.toFixed(1));
  }
  if (domain) {
    const line = table.append("div").style("display", "flex").style("gap", "4px").style("margin-bottom", "10px");
    line.append("div").style("flex", "1");
    renderAxis(line.append("div").style("width", "70px").style("flex", "none"), domain, 70, 3, 8);
    line.append("div").style("width", "30px").style("flex", "none");
  }
  face.append("div").style("font-size", ".7em").style("color", AXIS_COLOR).style("margin-top", "4px").text(referenceText(r));
  if (kind == "geneExpression" && [...high, ...low].some((row) => row.box))
    face.append("div").style("font-size", ".7em").style("color", AXIS_COLOR).text("Each gene on its own scale: compare a tick with its own box only");
}
function renderExpanded(holder, data, sample, ctx, kind) {
  const controls = holder.append("div").attr("data-testid", "sjpp-sampleview-outliers-references").style("margin", "6px 0 10px").style("font-size", ".9em");
  const custom = getCustomItems(ctx.app, kind);
  const body = holder.append("div");
  let current = data.first.reference.id;
  let shown = 0;
  controls.append("span").style("margin-right", "8px").text("Compare with:");
  for (const ref of data.first.references) {
    const label = controls.append("label").style("margin-right", "14px").style("opacity", ref.unavailable ? 0.5 : 1).attr("title", ref.unavailable || "");
    label.append("input").attr("type", "radio").attr("name", `sjpp-sampleview-outliers-${kind}-${sample.sampleName}`).attr("value", ref.id).property("checked", ref.id == current).property("disabled", !!ref.unavailable).on("change", () => {
      current = ref.id;
      builder.style("display", "none");
      show(ref.id);
    });
    label.append("span").text(` ${ref.label}${ref.value ? ` (${ref.value})` : ""}`);
  }
  const customOption = controls.append("span").style("display", "inline-flex").style("align-items", "center");
  const customLabel = customOption.append("label");
  customLabel.append("input").attr("type", "radio").attr("name", `sjpp-sampleview-outliers-${kind}-${sample.sampleName}`).attr("value", "custom").on("change", () => {
    current = "custom";
    builder.style("display", "inline-block");
    show("custom");
  });
  customLabel.append("span").text(" Custom group");
  const builder = customOption.append("span").attr("data-testid", "sjpp-sampleview-outliers-custom").style("display", "none").style("margin-left", "8px");
  const picker = controls.append("div").attr("data-testid", "sjpp-sampleview-outliers-picker").style("margin-top", "6px");
  const filter = filterInit({
    holder: builder,
    vocabApi: ctx.app.vocabApi,
    callback: (f) => {
      if (f?.lst?.length) customFilters.set(ctx.app, f);
      else customFilters.delete(ctx.app);
      if (current == "custom") show("custom");
    }
  });
  filter.main(customFilters.get(ctx.app) || { type: "tvslst", in: true, join: "", lst: [] });
  filterDestroyers.get(data)?.();
  const tip = new Menu({ padding: "8px" });
  let geneSetEdit;
  let destroyed = false;
  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    filter.destroy();
    geneSetEdit?.api.destroy();
    tip.destroy();
  };
  filterDestroyers.set(data, destroy);
  ctx.onDestroy(destroy);
  const show = async (id) => {
    const call = ++shown;
    body.selectAll("*").remove();
    const filter2 = id == "custom" ? customFilters.get(ctx.app) : void 0;
    if (id == "custom" && !filter2) {
      body.append("div").style("color", AXIS_COLOR).text("Add a filter to define the group of samples to compare with.");
      return;
    }
    const items = custom.use ? custom.items : void 0;
    if (custom.use && !items?.length) {
      body.append("div").style("color", AXIS_COLOR).text(`Select the ${kind == "ssGSEA" ? "gene sets" : "genes"} to show.`);
      return;
    }
    const key = (filter2 ? "custom:" + JSON.stringify(filter2) : id) + getItemsKey(items);
    const wait = body.append("div").style("color", AXIS_COLOR).text("Loading\u2026");
    let r;
    try {
      let p = data.byReference.get(key);
      if (!p) p = fetchOutliers(ctx, sample, kind, id, filter2, { selectedItems: items });
      if (filter2) {
        data.byReference.delete(key);
        const custom2 = [...data.byReference.keys()].filter((k) => k.startsWith("custom:"));
        if (custom2.length >= MAX_CUSTOM_GROUPS) data.byReference.delete(custom2[0]);
      }
      data.byReference.set(key, p);
      r = await p;
    } catch (e) {
      data.byReference.delete(key);
      if (call == shown) wait.text("Error: " + (e.message || e));
      return;
    }
    if (call != shown || !r) return;
    wait.remove();
    const layout = body.append("div").style("display", "flex").style("gap", "28px").style("align-items", "flex-start");
    const left = layout.append("div").style("flex", "0 1 auto");
    if (items) renderSelectedRows(left.append("div"), r, kind, remove);
    else renderRows(left.append("div"), r, kind);
    if (id != "custom" && r.reference.id != "all" && (!items || items.length >= FIT_MIN_ITEMS)) {
      const holder2 = layout.append("div").attr("data-testid", "sjpp-sampleview-outliers-groupfit").style("flex", "none");
      showGroupFit(holder2, r.reference.id, () => call == shown);
    }
  };
  const showGroupFit = async (holder2, termId, isCurrent) => {
    const wait = holder2.append("div").style("color", AXIS_COLOR).text("Loading the similarity to the groups\u2026");
    const items = custom.use ? custom.items : void 0;
    const key = "fit:" + termId + getItemsKey(items);
    let p = data.byReference.get(key);
    if (!p) {
      p = fetchOutliers(ctx, sample, kind, termId, void 0, {
        groupFit: true,
        selectedItems: items
      });
      data.byReference.set(key, p);
    }
    try {
      const r = await p;
      if (!isCurrent()) return;
      wait.remove();
      if (r?.groupFit) renderGroupFit(holder2, r.groupFit, kind, !!items);
    } catch (e) {
      data.byReference.delete(key);
      if (isCurrent()) wait.text("Error: " + (e.message || e));
    }
  };
  const redraw = () => {
    tip.hide();
    renderPicker();
    show(current);
  };
  const select2 = (lst) => {
    custom.items = lst;
    for (const key of [...data.byReference.keys()]) if (key.includes(ITEMS_KEY)) data.byReference.delete(key);
    redraw();
  };
  const remove = (name) => select2((custom.items || []).filter((i) => i != name));
  const renderPicker = () => {
    picker.selectAll("*").remove();
    renderItemPicker(
      picker,
      kind,
      `sjpp-sampleview-outliers-items-${kind}-${sample.sampleName}`,
      custom,
      data.first.collection,
      showItemMenu,
      redraw
    );
  };
  const showItemMenu = (btn) => {
    tip.clear().showunder(btn);
    if (kind == "ssGSEA") return renderGeneSetPicker(tip.d, ctx, custom.items, select2);
    geneSetEdit?.api.destroy();
    geneSetEdit = new GeneSetEditUI({
      holder: tip.d.append("div"),
      genome: ctx.genome,
      geneList: (custom.items || []).map((gene) => ({ gene })),
      vocabApi: ctx.app.vocabApi,
      mode: "geneExpression",
      maxNumGenes: MAX_ITEMS,
      callback: ({ geneList }) => select2(geneList.map((g) => g.gene))
    });
  };
  renderPicker();
  return show(current);
}
function getCustomItems(app, kind) {
  if (!customItems.has(app)) customItems.set(app, /* @__PURE__ */ new Map());
  const byKind = customItems.get(app);
  if (!byKind.has(kind)) byKind.set(kind, {});
  return byKind.get(kind);
}
function getItemsKey(items) {
  return items ? ITEMS_KEY + JSON.stringify(items) : "";
}
function renderRows(body, r, kind) {
  const high = r.high.filter((row) => row.z >= MIN_ABS_Z);
  const low = r.low.filter((row) => row.z <= -MIN_ABS_Z);
  const what = kind == "ssGSEA" ? "gene sets" : "genes";
  if (!high.length && !low.length) {
    body.append("div").attr("data-testid", "sjpp-sampleview-outliers-none").style("color", AXIS_COLOR).style("font-size", ".85em").text(
      `None of the ${r.total.toLocaleString()} ${what} has a z-score of ${MIN_ABS_Z} or above, or of -${MIN_ABS_Z} or below.`
    );
    return;
  }
  const top = new Set(
    high.concat(low).sort((a, b) => Math.abs(b.z) - Math.abs(a.z)).slice(0, TOP_ROWS)
  );
  const sections = kind == "ssGSEA" ? [{ title: "", rows: [...high, ...low.slice().reverse()], top: (row) => top.has(row) }] : [
    { title: `Highest of ${r.total.toLocaleString()} genes`, rows: high, top: (_, i) => i < TOP_ROWS },
    { title: "Lowest", rows: low, top: (_, i) => i < TOP_ROWS }
  ];
  const wrap = body.append("div").style("display", "flex").style("gap", "20px").style("flex-wrap", "wrap");
  for (const s of sections) {
    const col = wrap.append("div").attr("data-testid", "sjpp-sampleview-outliers-rows");
    if (s.title) col.append("div").style("font-weight", 600).style("margin-bottom", "4px").text(s.title);
    if (!s.rows.length) {
      col.append("div").style("color", AXIS_COLOR).style("font-size", ".85em").text("None");
      continue;
    }
    const holder = col.append("div");
    const topRows = s.rows.filter(s.top);
    let all = false;
    const draw = () => {
      holder.selectAll("*").remove();
      const expand = topRows.length < s.rows.length && {
        all,
        title: all ? `Show the top ${TOP_ROWS} only` : `Show all ${s.rows.length.toLocaleString()} ${what}${s.title ? " of this list" : ""}`,
        flip: () => {
          all = !all;
          draw();
        }
      };
      renderRowTable(holder, all ? s.rows : topRows, r, kind, expand || void 0);
    };
    draw();
  }
  const hidden = r.total - high.length - low.length;
  if (kind == "ssGSEA" && hidden > 0)
    body.append("div").attr("data-testid", "sjpp-sampleview-outliers-hidden").style("color", AXIS_COLOR).style("font-size", ".75em").style("margin-bottom", "6px").text(`Not listed: ${hidden} ${what} with a z-score between -${MIN_ABS_Z} and ${MIN_ABS_Z}`);
  if (high.concat(low).some((row) => row.box)) renderBoxLegend(body, kind, r.unit);
}
function renderSelectedRows(holder, r, kind, onRemove) {
  const what = kind == "ssGSEA" ? "gene sets" : "genes";
  const unit = kind == "ssGSEA" ? "Score" : r.unit || "Value";
  holder.attr("data-testid", "sjpp-sampleview-outliers-selected");
  holder.append("div").style("font-weight", 600).style("margin-bottom", "4px").text(`Custom ${what}`);
  const z = (q) => q.row && !q.unranked ? q.row.z : -Infinity;
  const selected = (r.selected || []).slice().sort((a, b) => z(b) - z(a) || 0);
  const rows = selected.flatMap((q) => q.row ? [q.row] : []);
  const bw = kind == "ssGSEA" ? 260 : 180;
  const domain = getSharedDomain(rows, kind);
  const table = holder.append("table").style("border-collapse", "collapse").style("font-size", ".85em");
  const head = table.append("tr").style("color", AXIS_COLOR);
  for (const h of [
    kind == "ssGSEA" ? "Gene set" : "Gene",
    unit,
    "z-score",
    "Rank by z-score, highest first",
    `${unit} vs group`,
    ""
  ])
    head.append("th").style("text-align", "left").style("padding", "2px 8px 2px 0").text(h);
  for (const q of selected) {
    const tr = table.append("tr");
    const cell = () => tr.append("td").style("padding", "1px 8px 1px 0").style("vertical-align", "bottom");
    cell().text(q.row?.name || q.query);
    const unranked = `Not ranked: ${q.unranked}`;
    if (q.row) {
      cell().style("text-align", "right").text(q.row.value.toFixed(2));
      cell().style("text-align", "right").text(q.row.z.toFixed(2));
      if (q.rank) cell().text(`${q.rank.toLocaleString()} of ${r.total.toLocaleString()}`);
      else
        cell().style("color", AXIS_COLOR).text(q.unranked ? unranked : "");
      const box = cell().style("padding-top", domain ? null : "5px");
      if (q.row.box) {
        if (!domain) renderOwnAxis(box, q.row, bw, 10);
        renderBox(box, q.row, r, kind, bw, 14, domain);
      } else box.style("color", AXIS_COLOR).text("Distribution unavailable");
    } else {
      cell().attr("colspan", 4).style("color", AXIS_COLOR).text(unranked);
    }
    cell().style("padding-right", "0").append("button").attr("type", "button").attr("aria-label", `Remove ${q.query}`).attr("title", "Remove").style("border", "none").style("background", "none").style("padding", "0 4px").style("cursor", "pointer").style("color", AXIS_COLOR).text("\xD7").on("click", () => onRemove(q.query));
  }
  if (domain) {
    const tr = table.append("tr");
    tr.append("td").attr("colspan", 4);
    renderAxis(tr.append("td").style("padding-bottom", "12px"), domain, bw, 5, 10);
  }
  if (rows.some((row) => row.box)) renderBoxLegend(holder, kind, r.unit);
}
function renderRowTable(col, rows, r, kind, expand) {
  const max = Math.max(1, ...rows.map((row) => Math.abs(row.z)));
  const w = 120;
  const bw = kind == "ssGSEA" ? 260 : 170;
  const hasBox = rows.some((row) => row.box);
  const domain = getSharedDomain(rows, kind);
  const table = col.append("table").style("border-collapse", "collapse").style("font-size", ".85em");
  const head = table.append("tr").style("color", AXIS_COLOR);
  for (const h of [
    kind == "ssGSEA" ? "Gene set" : "Gene",
    kind == "ssGSEA" ? "Score" : r.unit || "Value",
    "z-score",
    hasBox ? `${kind == "ssGSEA" ? "Score" : r.unit || "Value"} vs group` : ""
  ])
    head.append("th").style("text-align", "left").style("padding", "2px 8px 2px 0").text(h);
  if (expand) renderExpandIcon(head.select("th:last-child"), expand);
  for (const row of rows) {
    const tr = table.append("tr");
    tr.append("td").style("padding", "1px 8px 1px 0").text(row.name);
    tr.append("td").style("padding", "1px 8px 1px 0").style("text-align", "right").text(row.value.toFixed(2));
    tr.append("td").style("padding", "1px 8px 1px 0").style("text-align", "right").text(row.z.toFixed(2));
    if (hasBox) {
      const cell = tr.append("td");
      if (row.box) renderBox(cell, row, r, kind, bw, 14, domain);
      else cell.style("color", AXIS_COLOR).text("Distribution unavailable");
      continue;
    }
    const bar = tr.append("td").append("div").style("position", "relative").style("width", `${w}px`).style("height", "10px");
    bar.append("div").style("position", "absolute").style("left", `${w / 2}px`).style("top", "0").style("width", "1px").style("height", "10px").style("background", "#d1d5db");
    bar.append("div").style("position", "absolute").style("top", "1px").style("height", "8px").style("left", row.z > 0 ? `${w / 2}px` : `${w / 2 - w / 2 * Math.abs(row.z) / max}px`).style("width", `${w / 2 * Math.abs(row.z) / max}px`).style("background", row.z > 0 ? HIGH_COLOR : LOW_COLOR);
  }
  if (domain) {
    const tr = table.append("tr");
    tr.append("td").attr("colspan", 3);
    renderAxis(tr.append("td").style("padding-bottom", "12px"), domain, bw, 5, 10);
  }
}
function renderExpandIcon(th, expand) {
  const icon = th.append("button").attr("type", "button").attr("data-testid", "sjpp-sampleview-outliers-toggle").attr("title", expand.title).attr("aria-label", expand.title).attr("aria-expanded", String(expand.all)).style("float", "right").style("cursor", "pointer").style("color", "#374151").style("font-size", "1.3em").style("font-weight", "normal").style("line-height", "1").style("padding", "0 3px").style("border", "1px solid #d1d5db").style("border-radius", "3px").style("background", "none").text(expand.all ? "\u2921" : "\u2922").on("mouseover", () => icon.style("background", "#e5e7eb")).on("mouseout", () => icon.style("background", "none")).on("click", expand.flip);
}
function getSharedDomain(rows, kind) {
  if (kind != "ssGSEA") return;
  const values = rows.flatMap((row) => row.box ? [row.box.min, row.box.max, row.value] : []);
  if (!values.length) return;
  return [Math.min(...values), Math.max(...values)];
}
function renderAxis(holder, domain, width, ticks2, fontSize) {
  const svg = holder.append("svg").attr("width", width).attr("height", fontSize + 6).style("display", "block").style("overflow", "visible");
  const axis = svg.append("g").call(
    axisBottom(
      linear().domain(domain).range([BOX_PAD, width - BOX_PAD])
    ).ticks(ticks2).tickSize(3)
  );
  axisstyle({ axis, color: AXIS_COLOR, fontsize: fontSize, showline: true });
}
function renderBox(holder, row, r, kind, width, height, domain) {
  const b = row.box;
  const x = getBoxScale(row, kind, width, domain);
  const mid = height / 2;
  const svg = holder.append("svg").attr("width", width).attr("height", height).style("display", "block");
  if (domain && x(0) > BOX_PAD && x(0) < width - BOX_PAD)
    svg.append("line").attr("x1", x(0)).attr("x2", x(0)).attr("y1", 0).attr("y2", height).attr("stroke", ZERO_COLOR);
  const f = (v) => v.toFixed(2);
  const unit = r.unit ? " " + r.unit : "";
  svg.append("title").text(
    `${row.name}
this sample: ${f(row.value)}${unit} (z = ${row.z})
${referenceText(r)}:
median ${f(b.p50)}, quartiles ${f(b.p25)} to ${f(b.p75)}
whiskers ${f(b.w1)} to ${f(b.w2)}, range ${f(b.min)} to ${f(b.max)}`
  );
  for (const [a, c] of [
    [b.min, b.w1],
    [b.w2, b.max]
  ]) {
    if (a == c) continue;
    svg.append("line").attr("x1", x(a)).attr("x2", x(c)).attr("y1", mid).attr("y2", mid).attr("stroke", BOX_LINE).attr("stroke-dasharray", "1,2");
  }
  svg.append("line").attr("x1", x(b.w1)).attr("x2", x(b.w2)).attr("y1", mid).attr("y2", mid).attr("stroke", BOX_LINE);
  for (const w of [b.w1, b.w2])
    svg.append("line").attr("x1", x(w)).attr("x2", x(w)).attr("y1", mid - height / 5).attr("y2", mid + height / 5).attr("stroke", BOX_LINE);
  svg.append("rect").attr("x", x(b.p25)).attr("width", Math.max(1, x(b.p75) - x(b.p25))).attr("y", height * 0.2).attr("height", height * 0.6).attr("fill", BOX_FILL).attr("stroke", BOX_LINE);
  svg.append("line").attr("x1", x(b.p50)).attr("x2", x(b.p50)).attr("y1", height * 0.2).attr("y2", height * 0.8).attr("stroke", MEDIAN_COLOR).attr("stroke-width", 1.5);
  svg.append("line").attr("data-testid", "sjpp-sampleview-outliers-sample").attr("x1", x(row.value)).attr("x2", x(row.value)).attr("y1", 0).attr("y2", height).attr("stroke", row.z >= 0 ? HIGH_COLOR : LOW_COLOR).attr("stroke-width", 2.5);
}
function getBoxScale(row, kind, width, domain) {
  const b = row.box;
  const scale = kind == "geneExpression" ? (v) => Math.log2(v + 1) : (v) => v;
  let [lo, hi] = domain || [scale(Math.min(b.min, row.value)), scale(Math.max(b.max, row.value))];
  if (hi == lo) {
    lo -= 0.5;
    hi += 0.5;
  }
  return (v) => BOX_PAD + (scale(v) - lo) / (hi - lo) * (width - 2 * BOX_PAD);
}
function renderOwnAxis(holder, row, width, fontSize) {
  const b = row.box;
  const lo = Math.min(b.min, row.value);
  const hi = Math.max(b.max, row.value);
  const x = getBoxScale(row, "geneExpression", width);
  const svg = holder.append("svg").attr("data-testid", "sjpp-sampleview-outliers-ownaxis").attr("width", width).attr("height", fontSize + 6).style("display", "block").style("overflow", "visible");
  const ticks2 = getOwnAxisTicks(lo, hi, x, OWN_AXIS_TICK_GAP);
  const scale = linear().domain([x(lo), x(hi)]).range([x(lo), x(hi)]);
  const axis = svg.append("g").attr("transform", `translate(0,${fontSize + 5})`).call(
    axisTop(scale).tickValues(ticks2.map(x)).tickFormat((_, i) => getOwnAxisLabel(ticks2[i])).tickSize(3)
  );
  axisstyle({ axis, color: AXIS_COLOR, fontsize: fontSize, showline: true });
}
function getOwnAxisLabel(v) {
  return v >= 1e4 && v % 1e3 == 0 ? format("~s")(v) : String(v);
}
function getOwnAxisTicks(lo, hi, x, minGap) {
  if (hi <= lo) return [lo];
  const ticks2 = [];
  const add = (v) => {
    if (v >= lo && v <= hi && ticks2.every((t) => Math.abs(x(t) - x(v)) >= minGap)) ticks2.push(v);
  };
  add(0);
  if (hi > 0) {
    const maxPower = Math.floor(Math.log10(hi));
    for (const multiple of [1, 5, 2]) {
      for (let power = maxPower; power >= Math.min(maxPower, 0) - 2; power--)
        add(Number((multiple * 10 ** power).toPrecision(12)));
    }
  }
  if (ticks2.length < 2) for (const v of ticks(lo, hi, 3)) add(v);
  return ticks2.sort((a, b) => a - b);
}
function renderBoxLegend(body, kind, unit) {
  const legend = body.append("div").style("font-size", ".75em").style("color", AXIS_COLOR).style("margin-top", "8px").style("max-width", "640px");
  legend.append("div").text(
    `Box: the reference group${kind == "ssGSEA" ? ", all rows on one scale" : ""}: median, quartiles, whiskers to the farthest values within 1.5 IQR, dotted to the least and greatest. Colored tick: this sample.`
  );
  if (kind == "geneExpression")
    legend.append("div").style("margin-top", "3px").text(
      `No common axis: each gene is on its own log scale, from the group's least to greatest value and the sample's. Compare a tick only with its own gene's box; where a box sits and how wide it is are not comparable between genes. For the level, see the ${unit || "value"} column; for how unusual the sample is, the z-score.`
    );
}
function renderGroupFit(holder, fit, kind, selected) {
  const title = holder.append("div").style("font-weight", 600).style("margin-bottom", "4px");
  if ("unavailable" in fit) {
    title.text("Similarity to the groups");
    holder.append("div").style("color", AXIS_COLOR).style("font-size", ".85em").text(`Not available: ${fit.unavailable}`);
    return;
  }
  title.text(`Similarity to ${fit.termName}`);
  const byValue = new Map(fit.groups.map((g) => [g.value, g]));
  const label = (v) => v ? byValue.get(v)?.label || v : "";
  const showNearest = !selected || fit.markers >= FIT_NEIGHBORS_MIN_ITEMS;
  renderFitBars(holder, fit, label, showNearest);
  renderFitNotes(holder, fit, kind, selected, label, showNearest);
}
function renderItemPicker(div, kind, name, custom, collection, showMenu, redraw) {
  const what = kind == "ssGSEA" ? "gene sets" : "genes";
  div.append("span").style("margin-right", "8px").text(kind == "ssGSEA" ? "Gene sets:" : "Genes:");
  const options = [
    [false, kind == "ssGSEA" ? collection || "Default gene sets" : "All genes"],
    [true, `Custom ${what}`]
  ];
  for (const [isCustom, text] of options) {
    const label = div.append("label").style("margin-right", "14px");
    label.append("input").attr("type", "radio").attr("name", name).attr("value", isCustom ? "custom" : "default").property("checked", !!custom.use == isCustom).on("change", () => {
      custom.use = isCustom;
      redraw();
    });
    label.append("span").text(" " + text);
  }
  if (!custom.use) return;
  const n = custom.items?.length;
  if (n) div.append("span").style("margin-right", "6px").text(`${n} selected`);
  div.append("button").text(n ? "Change" : `Select ${what}`).on("click", (event) => showMenu(event.currentTarget));
}
async function renderGeneSetPicker(div, ctx, items, select2) {
  div.style("width", "500px").style("max-height", "70vh").style("overflow-y", "auto");
  const genesetDbName = Object.keys(ctx.genome?.termdbs || {})[0];
  if (!genesetDbName) {
    div.style("color", AXIS_COLOR).text("This genome has no gene set dictionary.");
    return;
  }
  const note = div.append("div").style("font-size", ".85em").style("color", "#b45309");
  const termdb = await import("./app-UUFPJILQ.js");
  await termdb.appInit({
    holder: div.append("div").attr("data-testid", "sjpp-sampleview-outliers-picker-tree"),
    state: {
      dslabel: genesetDbName,
      genome: ctx.vocab.genome,
      nav: { header_mode: "search_only" },
      // with the type of a gene set term of the db, so that a click on one already selected removes it
      selectedTerms: (items || []).map((id) => ({ id, name: id, type: "categorical", isleaf: true }))
    },
    tree: {
      submit_lst: (terms) => {
        const names = [...new Set(terms.map((t) => t.id || t.name))];
        if (names.length > MAX_ITEMS) return note.text(`Select at most ${MAX_ITEMS} gene sets.`);
        select2(names);
      }
    }
  });
}
function renderFitBars(holder, fit, label, showNearest) {
  const nearest = new Map(fit.neighbors.counts.map((c) => [c.value, c.n]));
  const { shown } = getFitGroupsShown(fit, showNearest);
  const lo = Math.min(0, ...shown.map((g) => g.rho)), hi = Math.max(0, ...shown.map((g) => g.rho));
  const w = 100;
  const x = linear().domain([lo, hi == lo ? lo + 1 : hi]).range([0, w]);
  const table = holder.append("table").style("border-collapse", "collapse").style("font-size", ".85em");
  const head = table.append("tr").style("color", AXIS_COLOR);
  const k = fit.neighbors.k;
  const gap = "24px";
  for (const h of ["Group", "Samples", "\u03C1", "", ...showNearest ? [`${k} nearest`] : []])
    head.append("th").style("text-align", "left").style("padding", "2px 8px 2px 0").text(h);
  if (showNearest)
    head.select("th:last-child").style("padding-left", gap).attr("title", `The groups of the ${k} samples whose profiles correlate the most with this sample's`);
  for (const g of shown) {
    const own = g.value == fit.assigned;
    const tr = table.append("tr").attr("data-testid", own ? "sjpp-sampleview-outliers-groupfit-assigned" : null);
    const name = label(g.value);
    tr.append("td").attr("title", own ? `${name}: the group this sample is assigned to` : name).style("padding", "1px 8px 1px 0").style("max-width", "120px").style("white-space", "nowrap").style("overflow", "hidden").style("text-overflow", "ellipsis").style("font-weight", own ? 600 : null).text(name);
    tr.append("td").style("padding", "1px 8px 1px 0").style("text-align", "right").text(g.n.toLocaleString());
    tr.append("td").style("padding", "1px 8px 1px 0").style("text-align", "right").text(g.rho.toFixed(2));
    const svg = tr.append("td").append("svg").attr("width", w).attr("height", 12).style("display", "block");
    const x0 = x(0), x1 = x(g.rho);
    svg.append("rect").attr("x", Math.min(x0, x1)).attr("width", Math.max(1, Math.abs(x1 - x0))).attr("y", 2).attr("height", 8).attr("fill", own ? g.color || HIGH_COLOR : BOX_LINE);
    if (!showNearest) continue;
    const n = nearest.get(g.value) || 0;
    const dots = tr.append("td").style("padding-left", gap).attr("title", `${n} of the ${k} most similar samples`).append("svg").attr("width", k * 6).attr("height", 12).style("display", "block");
    for (let i = 0; i < k; i++)
      dots.append("rect").attr("x", i * 6).attr("y", 3).attr("width", 5).attr("height", 5).attr("fill", i < n ? own ? g.color || HIGH_COLOR : MEDIAN_COLOR : "none").attr("stroke", i < n ? "none" : BOX_FILL);
  }
}
function getFitGroupsShown(fit, showNearest) {
  const compared = fit.groups.filter((g) => typeof g.rho == "number");
  const nearest = new Set(showNearest ? fit.neighbors.counts.map((c) => c.value) : []);
  const shown = compared.filter((g, i) => i < FIT_BARS || g.value == fit.assigned || nearest.has(g.value));
  return { compared, shown };
}
function renderFitNotes(holder, fit, kind, selected, label, showNearest) {
  const what = kind == "ssGSEA" ? "gene sets" : "genes";
  const div = holder.append("div").attr("data-testid", "sjpp-sampleview-outliers-groupfit-notes").style("font-size", ".75em").style("color", AXIS_COLOR).style("margin-top", "6px").style("max-width", "460px");
  const note = (text, testid) => div.append("div").attr("data-testid", testid || null).style("margin-bottom", "3px").text(text);
  const n = fit.markers;
  note(
    `\u03C1: correlation of this sample's ${kind == "ssGSEA" ? "gene set scores" : "expression"} with each group's average, over ${selected ? `the ${n} custom ${what}` : fit.markersPerGroup ? `the genes that best characterize each group, up to ${fit.markersPerGroup} per group (${n} in all)` : `the ${n} gene sets`}, each relative to the average of the groups.`
  );
  const { compared, shown } = getFitGroupsShown(fit, showNearest);
  if (shown.some((g) => g.value == fit.assigned))
    note(
      `In bold: the ${fit.termName} this sample is assigned to. It is not a result of this comparison.`,
      "sjpp-sampleview-outliers-groupfit-note"
    );
  else
    note(
      `This sample is assigned to ${label(fit.assigned)}, which is not in the table: ${fit.groups.find((g) => g.value == fit.assigned)?.unavailable || "it is not compared"}.`,
      "sjpp-sampleview-outliers-groupfit-note"
    ).style("color", "#b45309");
  if (!showNearest)
    note(
      `With only ${n} custom ${what}, \u03C1 can take few values and groups often tie: treat it as a rough indication. The ${fit.neighbors.k} most similar samples are not shown, as too many samples are equally similar to this one.`,
      "sjpp-sampleview-outliers-groupfit-nonearest"
    );
  const more = compared.length - shown.length;
  if (more > 0) note(`Not listed: ${more} more groups, which are less similar to this sample.`);
  const leftOut = fit.groups.filter((g) => g.unavailable);
  if (leftOut.length)
    note(`Groups left out of the comparison: ${leftOut.map((g) => `${label(g.value)} (${g.unavailable})`).join(", ")}.`);
  if (fit.notUsed?.length)
    note(
      `Custom ${what} left out of the comparison, because they are not in the data or have no values in one of the groups: ${fit.notUsed.join(", ")}.`,
      "sjpp-sampleview-outliers-groupfit-notused"
    );
}

// plots/sampleView/sampleView.faces.ts
var FACE_W = 230;
var FACE_H = 172;
function fitSvg(svg, parts, width = FACE_W) {
  const s = svg.node().getBoundingClientRect();
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const p of parts) {
    const r = p.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    x0 = Math.min(x0, r.left);
    y0 = Math.min(y0, r.top);
    x1 = Math.max(x1, r.right);
    y1 = Math.max(y1, r.bottom);
  }
  if (!(x1 > x0 && y1 > y0)) throw "the plot was not displayed";
  svg.attr("viewBox", `${x0 - s.left} ${y0 - s.top} ${x1 - x0} ${y1 - y0}`).attr("preserveAspectRatio", "xMidYMid meet").attr("width", width).attr("height", FACE_H).style("display", "block").style("margin", "6px auto 0").style("pointer-events", "none");
}
async function renderDiscoFace(face, data, sample, ctx) {
  const { renderDisco } = await import("./plot.disco-GS2YZUJ7.js");
  const work = face.append("div").style("visibility", "hidden");
  const app = await renderDisco(ctx.termdbConfig, ctx.vocab.dslabel, sample, data, work, ctx.genome);
  ctx.onDestroy(() => app?.destroy());
  const svg = work.select('[data-testid="sjpp_disco_plot"]');
  if (svg.empty()) throw "no disco plot";
  fitSvg(svg, [svg.select('[data-testid="sjpp_chromosomes_arc_group"]').node()], FACE_H);
  face.node().append(svg.node());
  work.remove();
}
var SWIMMER_FACE_PLOT_W = 400;
var SWIMMER_FACE_LANES_H = SWIMMER_FACE_PLOT_W * FACE_H / FACE_W - 75;
async function renderSwimmerFace(face, data, ctx, highlightSample) {
  const { SwimmerRenderer, getDefaultSwimmerSettings } = await import("./swimmer-SUI3DSNP.js");
  const plotDiv = face.append("div");
  const renderer = new SwimmerRenderer(ctx.app, {
    plotDiv,
    // not shown
    noteDiv: select(document.createElement("div")),
    tip: new Menu({ padding: "5px" })
  });
  ctx.onDestroy(() => renderer.destroy());
  renderer.update({
    swimmer: ctx.termdbConfig.queries.swimmer,
    // a narrower plot with taller lanes than the full plot, so a patient's few lanes fill the card
    settings: {
      ...getDefaultSwimmerSettings(),
      showSampleNames: false,
      plotWidth: SWIMMER_FACE_PLOT_W,
      rowHeight: Math.max(12, Math.min(30, SWIMMER_FACE_LANES_H / data.lanes.length))
    },
    lanes: data.lanes,
    timeReference: data.timeReference,
    highlightSample
  });
  const svg = plotDiv.select("svg");
  if (svg.empty()) throw "no swimmer plot";
  const parts = svg.selectAll(":scope > g").nodes();
  parts.pop();
  fitSvg(svg, parts);
}
function renderSsgqFace(face, data) {
  const plotW = data.chrLst[data.chrLst.length - 1]?.xStop || data.canvasWidth - data.xoff;
  const yoff = data.yoff ?? 0;
  const plotH = data.plotHeight ?? data.canvasHeight;
  const kx = FACE_W / plotW;
  const ky = FACE_H / plotH;
  face.append("div").style("width", `${FACE_W}px`).style("height", `${FACE_H}px`).style("overflow", "hidden").style("margin-top", "6px").append("img").attr("src", data.src).style("display", "block").style("max-width", "none").style("width", `${data.canvasWidth * kx}px`).style("height", `${data.canvasHeight * ky}px`).style("margin-left", `${-data.xoff * kx}px`).style("margin-top", `${-yoff * ky}px`);
}
function renderBrainImagingFace(face, data) {
  face.append("div").style("background", "#000").style("border-radius", "4px").style("margin-top", "6px").style("height", "165px").style("display", "flex").style("align-items", "center").style("justify-content", "center").append("img").attr("src", data.url).style("max-width", "100%").style("max-height", "100%");
  face.append("div").style("font-size", ".72em").style("color", "#6b7280").style("margin-top", "4px").text(`Axial slice ${data.slice} \xB7 expand for all three views`);
}
var SCATTER_ZOOM_MIN = 0.1;
var SCATTER_ZOOM_PAD = 0.15;
var SCATTER_DOT_MAX_GROWTH = 3;
function renderScatterFace(face, result, highlight = [], emphasized) {
  const charts = Object.values(result);
  const colorOf = /* @__PURE__ */ new Map();
  for (const chart of charts) for (const [key, item] of chart.colorLegend || []) colorOf.set(key, item.color);
  const dots = charts.flatMap((chart) => chart.samples || []);
  const names = new Set(highlight);
  const marked = dots.filter((c) => names.has(c.sample));
  const xFull = extent(dots.map((c) => c.x)) || [0, 1];
  const yFull = extent(dots.map((c) => c.y)) || [0, 1];
  const xView = zoomRange(xFull, extent(marked.map((c) => c.x)));
  const yView = zoomRange(yFull, extent(marked.map((c) => c.y)));
  const zoom = Math.min(span(xFull) / span(xView), span(yFull) / span(yView)) || 1;
  const growth = Math.min(SCATTER_DOT_MAX_GROWTH, Math.sqrt(zoom));
  const pad = Math.max(6, Math.ceil(1.3 * growth + 2.5 + 1));
  const x = linear().domain(xView).range([pad, FACE_W - pad]);
  const y = linear().domain(yView).range([FACE_H - pad, pad]);
  const svg = face.append("svg").attr("width", FACE_W).attr("height", FACE_H).style("display", "block").style("margin-top", "6px").style("overflow", "hidden");
  const inView = (c) => c.x >= xView[0] - span(xView) / 20 && c.x <= xView[1] + span(xView) / 20 && c.y >= yView[0] - span(yView) / 20 && c.y <= yView[1] + span(yView) / 20;
  const radius = (c) => (c.isRef ? 0.9 : 1.3) * growth;
  svg.append("g").selectAll("circle").data(dots.filter(inView)).enter().append("circle").attr("cx", (c) => x(c.x)).attr("cy", (c) => y(c.y)).attr("r", radius).attr("fill", (c) => colorOf.get(c.category) || "#9ca3af").attr("opacity", 0.75);
  svg.append("g").selectAll("circle").data(marked.sort((a, b) => Number(a.sample == emphasized) - Number(b.sample == emphasized))).enter().append("circle").attr("data-testid", "sjpp-sampleview-scatter-highlight").attr("cx", (c) => x(c.x)).attr("cy", (c) => y(c.y)).attr("r", (c) => radius(c) + 2.5).attr("fill", "none").attr("stroke", "black").attr("stroke-width", (c) => c.sample == emphasized ? 2 : 1.25);
}
function extent(values) {
  const finite = values.filter(Number.isFinite);
  return finite.length ? [Math.min(...finite), Math.max(...finite)] : void 0;
}
function span(r) {
  return r[1] - r[0];
}
function zoomRange(full, marked) {
  const fullSpan = span(full);
  if (!marked || !(fullSpan > 0)) return fullSpan > 0 ? full : [full[0] - 0.5, full[0] + 0.5];
  const size = Math.max(span(marked) * (1 + 2 * SCATTER_ZOOM_PAD), fullSpan * SCATTER_ZOOM_MIN);
  if (size >= fullSpan) return full;
  const center = (marked[0] + marked[1]) / 2;
  const start = Math.min(Math.max(center - size / 2, full[0]), full[1] - size);
  return [start, start + size];
}
var TRACK_LINE_H = 14;
var TRACK_FACE_LINES = Math.floor(FACE_H / TRACK_LINE_H);
function renderTrackFace(face, tracks) {
  const shown = tracks.length > TRACK_FACE_LINES ? TRACK_FACE_LINES - 1 : tracks.length;
  const div = face.append("div").attr("data-testid", "sjpp-sampleview-tracks-face").style("font-size", ".72em").style("line-height", `${TRACK_LINE_H}px`).style("color", "#374151").style("margin-top", "6px");
  for (const t of tracks.slice(0, shown))
    div.append("div").style("white-space", "nowrap").style("overflow", "hidden").style("text-overflow", "ellipsis").attr("title", t.name).text(t.name);
  if (tracks.length > shown)
    div.append("div").style("color", "#6b7280").text(`+${tracks.length - shown} more tracks`);
}
var SC_LOBES = [
  ["#4e79a7", 62, 92, 16.5, 9.8, 0.5, 340],
  ["#4e79a7", 88, 110, 10.5, 6.8, -0.3, 180],
  ["#4e79a7", 45, 70, 6.8, 5.3, 1.1, 100],
  ["#59a14f", 160, 38, 9.8, 6.8, 0.2, 160],
  ["#59a14f", 174, 50, 6, 4.5, 0.9, 70],
  ["#b07aa1", 58, 28, 7.5, 4.5, -0.6, 90],
  ["#b07aa1", 70, 20, 4.5, 3, 0.4, 40],
  ["#e15759", 188, 112, 8.3, 6, 1.2, 110],
  ["#e15759", 200, 125, 4.5, 3.8, 0.1, 50],
  ["#76b7b2", 128, 72, 5.3, 3.8, 0, 60],
  ["#f28e2b", 94, 53, 15, 1.5, 0.58, 30]
];
var scSketch;
function renderSingleCellFace(face) {
  if (!scSketch) {
    let seed = 7;
    const rand = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
    const normal = () => Math.sqrt(-2 * Math.log(rand() || 1e-9)) * Math.cos(2 * Math.PI * rand());
    scSketch = SC_LOBES.map(([color, x, y, sx, sy, a, n]) => {
      let d = "";
      for (let k = 0; k < n; k++) {
        const [u, v] = [normal() * sx, normal() * sy];
        d += `M${(x + u * Math.cos(a) - v * Math.sin(a)).toFixed(1)} ${(y + u * Math.sin(a) + v * Math.cos(a)).toFixed(
          1
        )}h0`;
      }
      return `<path d="${d}" stroke="${color}" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`;
    }).join("");
  }
  face.append("svg").attr("width", FACE_W).attr("height", FACE_H - 20).style("display", "block").style("margin-top", "6px").html(scSketch);
}
function renderLRFace(face, data, dsGroups) {
  const { groups } = getChordGroups(data.groups, dsGroups, "lineage");
  const pairs = getChordPairs(data, groups);
  const textH = 18;
  const div = face.append("div").attr("data-testid", "sjpp-sampleview-lr-face").style("margin-top", "6px");
  if (pairs.length) {
    const svg = div.append("svg").style("display", "block").style("margin", "0 auto").style("pointer-events", "none");
    drawChord(svg, { groups, pairs, measure: "count", radius: (FACE_H - textH) / 2 - 2 });
  }
  const interactions = pairs.reduce((n, p) => n + p.count, 0);
  div.append("div").style("font-size", ".72em").style("color", "#6b7280").style("text-align", "center").style("line-height", `${textH}px`).text(
    pairs.length ? `${groups.length} cell group${groups.length == 1 ? "" : "s"} \xB7 ${interactions} interaction${interactions == 1 ? "" : "s"}` : "No significant interaction between cell groups"
  );
}
function renderWsiFace(face, images) {
  let host = sessionStorage.getItem("hostURL") || window.testHost || "";
  while (host.endsWith("/")) host = host.slice(0, -1);
  face.append("div").style("background", "#f3f4f6").style("border-radius", "4px").style("margin-top", "6px").style("height", "165px").style("display", "flex").style("align-items", "center").style("justify-content", "center").append("img").attr("data-testid", "sjpp-sampleview-wsi-thumbnail").attr("src", `${host}/${images[0].thumbnail}`).style("max-width", "100%").style("max-height", "100%");
}

// plots/sampleView/sampleView.drivers.ts
var FACE_ROWS2 = 5;
var TIER_COLOR = { 1: "#b91c1c", 2: "#b45309" };
var TIER_TITLE = { 1: "Tier 1: a known driver alteration", 2: "Tier 2: a likely driver" };
var CAUSE_NOTE = "a likely cause of the hypermutation";
var CNV_LABEL = { amp: "amplification", del: "deletion", deepDel: "homozygous deletion" };
var CHANGE_COLOR = "#4b5563";
var REASON = {
  snv: "Known residue change",
  fs: "Known frameshift",
  inframe: "Known in-frame indel",
  exon: "Known exon mutation",
  gene: "Gene-level evidence",
  fusion: "Known fusion",
  sv: "Known rearrangement",
  itd: "Known tandem duplication",
  amp: "Focal amplification",
  del: "Deletion",
  deepDel: "Homozygous deletion",
  enhancer: "Gain of a known enhancer"
};
function getDriverRows(data) {
  const names = new Map((data.driverRank?.sources || []).map((s) => [s.id, s.label || s.id]));
  const rows = [];
  const byKey = /* @__PURE__ */ new Map();
  for (const m of data.mlst || []) {
    const tag = m?.driver;
    if (!tag) continue;
    const { gene, change, key } = describeEvent(m, tag);
    const seen = byKey.get(key);
    if (seen) {
      seen.count++;
      continue;
    }
    const row = {
      label: [gene, change].filter(Boolean).join(" "),
      gene,
      change,
      type: getEventType(m),
      tier: tag.tier,
      evidence: getEvidence(tag),
      sources: tag.sources.map((id) => names.get(id) || id),
      count: 1
    };
    const vaf = getVaf(m);
    if (vaf) {
      row.vaf = vaf.vaf;
      if (vaf.id) row.vafId = vaf.id;
    }
    const origin = m.origin ?? m.vorigin;
    if (typeof origin == "string" && origin) row.origin = isGermlineOrigin(origin) ? "germline" : "somatic";
    if (tag.cause) row.cause = tag.cause;
    byKey.set(key, row);
    rows.push(row);
  }
  return rows;
}
function renderDriverFace(face, data) {
  const rows = getDriverRows(data);
  const div = face.append("div").attr("data-testid", "sjpp-sampleview-drivers-face").style("padding", "6px 4px 0");
  const sources = data.driverRank?.sources || [];
  if (sources.length) div.attr("title", `Driver rules from ${sources.map((s) => s.label).join(", ")}`);
  if (!rows.length) {
    div.append("div").style("color", "#6b7280").text("No known driver alterations recognized");
    renderHypermutated(div, data, true);
    return;
  }
  for (const row of rows.slice(0, FACE_ROWS2)) {
    const line = div.append("div").style("display", "flex").style("align-items", "baseline").style("gap", "6px").style("margin-bottom", "4px").style("white-space", "nowrap").style("overflow", "hidden").style("text-overflow", "ellipsis");
    renderTierBadge(line, row, data);
    line.append("span").attr("data-testid", "sjpp-sampleview-drivers-label").style("overflow", "hidden").style("text-overflow", "ellipsis").html(getLabelHtml(row));
  }
  renderHypermutated(div, data, true);
  renderMore(div, rows.slice(FACE_ROWS2), data);
}
function renderMore(holder, hidden, data) {
  if (!hidden.length) return;
  const counts = /* @__PURE__ */ new Map();
  for (const r of hidden) counts.set(getBadge(r), (counts.get(getBadge(r)) || 0) + 1);
  const order = [...getCauses(data).map((c) => c.label), "T1", "T2"];
  for (const b of counts.keys()) if (!order.includes(b)) order.splice(order.length - 2, 0, b);
  const byBadge = order.filter((b) => counts.has(b)).map((b) => `${counts.get(b)} ${b}`);
  holder.append("div").attr("data-testid", "sjpp-sampleview-drivers-more").style("color", "#6b7280").style("font-size", "0.75em").style("margin", "4px 0").text(`+${hidden.length} more (${byBadge.join(", ")}), click to see all`);
}
function renderDriverTable(holder, data) {
  const rows = getDriverRows(data);
  const div = holder.append("div").attr("data-testid", "sjpp-sampleview-drivers-table").style("padding", "5px");
  renderHypermutated(div, data, false);
  if (!rows.length) {
    div.append("div").style("color", "#6b7280").text("No known driver alterations were recognized among the events of this sample.");
    return;
  }
  const hasVaf = rows.some((r) => r.vaf != void 0);
  const labelVafId = getVafIds(data.mlst).size > 1;
  const hasOrigin = rows.some((r) => r.origin == "germline");
  const columns = [
    { label: "Alteration" },
    { label: "Type" },
    {
      label: "Tier",
      tooltip: `${TIER_TITLE[1]}. ${TIER_TITLE[2]}.` + [...new Set(rows.map((r) => r.cause).filter(Boolean))].map((label) => ` ${label}: ${getCauseTitle(label, data)}.`).join("")
    },
    { label: "Evidence" },
    { label: "Sources" }
  ];
  if (hasVaf)
    columns.push({
      label: "VAF",
      align: "right",
      tooltip: "Variant allele fraction, of the first VAF field of the event with reads"
    });
  if (hasOrigin) columns.push({ label: "Origin" });
  const tableRows = rows.map((r) => {
    const cells = [
      { html: getLabelHtml(r) + (r.count > 1 ? ` (${r.count} events)` : "") },
      { value: r.type },
      { html: `<span style="white-space:nowrap">${getTableBadgesHtml(r, data)}</span>` },
      { value: r.evidence },
      { value: r.sources.join(", ") }
    ];
    if (hasVaf) cells.push(getVafCell(r, labelVafId));
    if (hasOrigin) cells.push({ value: r.origin || "" });
    return cells;
  });
  renderTable({
    div: div.append("div"),
    columns,
    rows: tableRows,
    showLines: false,
    striped: true,
    maxHeight: "60vh",
    dataTestId: "sjpp-sampleview-drivers-rows"
  });
  renderAttribution(div, data.driverRank?.sources || []);
}
function describeEvent(m, tag) {
  const genes = tag.genes || [];
  if (tag.reason == "enhancer") {
    const locus = tag.locus ? ` (${tag.locus})` : "";
    const change = `enhancer${locus} ${m.dt == dtsv ? "duplication" : "gain"}`;
    return { gene: genes.join(", "), change, key: m.dt == dtsv ? breakpointsKey(m) : segmentKey(m) };
  }
  switch (m.dt) {
    case dtsnvindel:
      return { gene: m.gene, change: m.mname, key: `${m.dt}	${m.gene} ${m.mname}` };
    case dtfusionrna: {
      const pair = [geneName(m.geneA) || genes[0] || "?", geneName(m.geneB) || genes[1] || "?"];
      return { gene: pair.join("::"), change: "fusion", key: pairKey(m.dt, pair) };
    }
    case dtsv: {
      const pair = getSvGenes(m, genes);
      if (pair) return { gene: pair.join("::"), change: "rearrangement", key: pairKey(m.dt, pair) };
      if (genes.length) return { gene: genes.join("::"), change: "rearrangement", key: breakpointsKey(m) };
      const where = `${m.chrA}:${m.posA}::${m.chrB}:${m.posB}`;
      return { gene: "", change: `${where} rearrangement`, key: breakpointsKey(m) };
    }
    case dtitd:
      return genes.length ? { gene: genes.join(", "), change: "ITD", key: segmentKey(m) } : { gene: "", change: `${m.chr} ITD`, key: segmentKey(m) };
    case dtcnv:
      return {
        gene: genes.join(", "),
        change: CNV_LABEL[tag.reason] || "copy number change",
        key: segmentKey(m)
      };
    default: {
      const gene = genes.join(", ");
      const change = gene ? "" : String(dt2label[m.dt] || m.dt);
      return { gene, change, key: `${m.dt}	${gene || change}` };
    }
  }
}
function getLabelHtml(row) {
  const gene = row.gene ? `<span style="font-weight:600">${escapeHtml(row.gene)}</span>` : "";
  const space = row.gene && row.change ? " " : "";
  const change = row.change ? `<span style="color:${CHANGE_COLOR}">${escapeHtml(row.change)}</span>` : "";
  return gene + space + change;
}
function getSvGenes(m, genes) {
  if (genes.length >= 2) return genes.slice(0, 2);
  const a = geneName(m.geneA);
  const b = geneName(m.geneB);
  return a && b ? [a, b] : null;
}
function geneName(v) {
  return typeof v == "string" ? v.replace(/\([+-]\)$/, "").trim() : "";
}
function pairKey(dt, pair) {
  return `${dt}	${[...pair].sort().join("	")}`;
}
function breakpointsKey(m) {
  return `${m.dt}	${[`${m.chrA}:${m.posA}`, `${m.chrB}:${m.posB}`].sort().join("	")}`;
}
function segmentKey(m) {
  return `${m.dt}	${m.chr}:${m.start}-${m.stop}`;
}
function getEventType(m) {
  if (m.dt == dtsnvindel) {
    const label = mclass[m.class]?.label;
    if (label) return label.charAt(0) + label.slice(1).toLowerCase();
    return typeof m.mname == "string" && m.mname.endsWith("_splice") ? "Splice" : dt2label[dtsnvindel];
  }
  return dt2label[m.dt] || String(m.dt);
}
function getEvidence(tag) {
  if (tag.cause) return "Likely cause of hypermutation";
  if (tag.reason == "snv" && tag.ruleIds[0]?.startsWith("hotspots:")) return "Hotspot";
  if (tag.reason == "inframe" && tag.ruleIds[0]?.startsWith("hotspots:")) return "In-frame indel hotspot";
  return REASON[tag.reason] || tag.reason;
}
function getVaf(m) {
  for (const v of Array.isArray(m.vafs) ? m.vafs : []) {
    const c = getVafCounts(v);
    if (!c) continue;
    return { vaf: c.altCount / c.totalCount, id: typeof v.id == "string" && v.id ? v.id : void 0 };
  }
}
function getVafIds(mlst) {
  const ids = /* @__PURE__ */ new Set();
  for (const m of mlst || []) {
    for (const v of Array.isArray(m?.vafs) ? m.vafs : []) if (typeof v?.id == "string" && v.id) ids.add(v.id);
  }
  return ids;
}
function getVafCell(r, labelVafId) {
  if (r.vaf == void 0) return { value: "" };
  const pct = `${Math.round(r.vaf * 100)}%`;
  if (!labelVafId || !r.vafId) return { value: pct };
  return {
    html: `${pct} <span data-testid="sjpp-sampleview-drivers-vafid" style="font-size:0.75em;color:#6b7280">${escapeHtml(r.vafId)}</span>`
  };
}
function renderTierBadge(holder, row, data) {
  const title = row.cause ? `${TIER_TITLE[row.tier]}, ${getCauseTitle(row.cause, data)}` : TIER_TITLE[row.tier];
  holder.append("span").style("flex", "none").html(getBadgeHtml(getBadge(row), row.tier, title));
}
function getTableBadgesHtml(row, data) {
  const tier = getBadgeHtml(`T${row.tier}`, row.tier, TIER_TITLE[row.tier]);
  if (!row.cause) return tier;
  return `${tier} ${getBadgeHtml(row.cause, row.tier, `${row.cause}: ${getCauseTitle(row.cause, data)}`)}`;
}
function getBadgeHtml(text, tier, title) {
  return `<span data-testid="sjpp-sampleview-drivers-badge" title="${escapeHtml(title)}" style="font-size:0.75em;color:white;background:${TIER_COLOR[tier]};border-radius:3px;padding:0 4px">${escapeHtml(text)}</span>`;
}
function getBadge(row) {
  return row.cause || `T${row.tier}`;
}
function getCauses(data) {
  return data.driverRank?.hypermutated?.causes || [];
}
function getCauseTitle(label, data) {
  const title = getCauses(data).find((c) => c.label == label)?.title;
  return title ? `${title}, ${CAUSE_NOTE}` : CAUSE_NOTE;
}
function renderHypermutated(holder, data, compact) {
  const h = data.driverRank?.hypermutated;
  if (!h) return;
  const hasCause = (data.mlst || []).some((m) => m?.driver?.cause);
  const labels = getCauses(data).map((c) => c.label);
  holder.append("div").attr("data-testid", "sjpp-sampleview-drivers-hypermutated").attr("title", `Above ${h.threshold} SNV/indels, the tier 2 evidence of SNV/indels is not used`).style("color", "#92400e").style("font-size", compact ? "0.75em" : "0.85em").style("margin", "4px 0").text(
    hasCause ? `Potential hypermutator (${h.snvindelCount} mutations)` : labels.length ? `${h.snvindelCount} mutations without ${joinOr(labels)} alteration` : `${h.snvindelCount} mutations`
  );
}
function renderAttribution(holder, sources) {
  if (!sources.length) return;
  const div = holder.append("div").attr("data-testid", "sjpp-sampleview-drivers-sources").style("color", "#6b7280").style("font-size", "0.85em").style("margin-top", "6px");
  div.append("span").text("Driver rules from ");
  sources.forEach((s, i) => {
    if (i) div.append("span").text(", ");
    appendLink(div, s.label, s.url);
    if (!s.license) return;
    div.append("span").text(" (");
    appendLink(div, s.license, s.licenseUrl);
    div.append("span").text(")");
  });
}
function appendLink(holder, text, url) {
  if (url) holder.append("a").attr("href", url).attr("target", "_blank").text(text);
  else holder.append("span").text(text);
}
function joinOr(list) {
  return list.length > 1 ? `${list.slice(0, -1).join(", ")} or ${list[list.length - 1]}` : list.join("");
}

// plots/sampleView/sampleView.termCollection.ts
var FACE_ROWS3 = 8;
var BAR_W = 110;
var AXIS_TICKS = 3;
var AXIS_FONT_SIZE = 10;
var MUTED_COLOR = "#6b7280";
var TEXT_COLOR = "#374151";
var TESTID = "sjpp-sampleview-termcollection";
var descriptionRequests = /* @__PURE__ */ new WeakMap();
function getTermCollectionTool(collection) {
  const kind = getCollectionKind(collection);
  return {
    key: "termCollection:" + collection.name,
    title: collection.name,
    scope: "sample",
    load: async ([sample], ctx) => {
      const byTermId = await ctx.app.vocabApi.getSingleSampleData({
        sampleId: sample.sampleId,
        term_ids: collection.termlst.map((t) => t.id),
        filter: ctx.filter
      });
      if ("error" in byTermId) throw byTermId.error;
      return kind.getData(collection, byTermId);
    },
    renderFace: (face, data) => kind.renderFace(face, data),
    renderExpanded: async (holder, data, _samples, ctx) => kind.renderTable(holder, data, await getDescriptions(data, ctx))
  };
}
function getCollectionKind(collection) {
  if (collection.type == "numeric")
    return { getData: getNumericData, renderFace: renderNumericFace, renderTable: renderNumericTable };
  if (collection.type == "categorical")
    return { getData: getCategoricalData, renderFace: renderCategoricalFace, renderTable: renderCategoricalTable };
  throw `unknown type "${collection.type}" of the term collection ${collection.name}`;
}
function getNumericData(collection, byTermId) {
  const rows = [];
  const zeros = [];
  for (const term of collection.termlst) {
    const d = byTermId[term.id];
    if (d?.value == null) continue;
    if (d.term.values?.[d.value]?.uncomputable) continue;
    const value = Number(d.value);
    if (!Number.isFinite(value)) continue;
    if (value == 0) zeros.push(term.name);
    else rows.push({ ...getMemberRow(collection, term, d), value });
  }
  if (!rows.length && !zeros.length) return null;
  rows.sort((a, b) => b.value - a.value);
  const data = { rows, zeros };
  if (rows.length && rows[rows.length - 1].value > 0) data.total = rows.reduce((sum, r) => sum + r.value, 0);
  return data;
}
function getCategoricalData(collection, byTermId) {
  const shownKeys = new Set(collection.categoryKeys.filter((k) => k.shown).map((k) => k.key));
  const rows = [];
  for (const term of collection.termlst) {
    const d = byTermId[term.id];
    if (d?.value == null) continue;
    const key = String(d.value);
    rows.push({
      ...getMemberRow(collection, term, d),
      label: d.term.values?.[key]?.label || key,
      shown: shownKeys.has(key)
    });
  }
  if (!rows.length) return null;
  rows.sort((a, b) => Number(b.shown) - Number(a.shown));
  return { rows };
}
function getMemberRow(collection, term, d) {
  const row = { id: term.id, name: term.name, color: collection.propsByTermId[term.id].color };
  if (d.term.hashtmldetail) row.hasInfo = true;
  return row;
}
function getDescriptions(data, ctx) {
  let request = descriptionRequests.get(data);
  if (!request) {
    request = (async () => {
      const descriptions = /* @__PURE__ */ new Map();
      await Promise.all(
        data.rows.filter((r) => r.hasInfo).map(async (r) => {
          try {
            const description = getDescription(await ctx.app.vocabApi.getTermInfo(r.id));
            if (description && description != r.name) descriptions.set(r.id, description);
          } catch (e) {
            console.warn(`sampleView: cannot get the definition of ${r.id}`, e);
          }
        })
      );
      return descriptions;
    })();
    descriptionRequests.set(data, request);
  }
  return request;
}
function getDescription(info) {
  const value = info?.terminfo?.description?.[0]?.value;
  return typeof value == "string" && value.trim() ? value.trim() : void 0;
}
function renderNumericFace(face, data) {
  const div = appendFace(face);
  if (!data.rows.length) {
    div.append("div").style("color", MUTED_COLOR).text("All values are 0 in this sample");
    return;
  }
  const scale = getBarScale(data.rows);
  for (const row of data.rows.slice(0, FACE_ROWS3)) {
    const line = appendFaceRow(div, getNumericTitle(row, data));
    appendFaceName(line, row.name);
    appendBar(line.append("div").style("flex", "none"), row, scale);
    line.append("div").attr("data-testid", `${TESTID}-value`).style("flex", "none").style("width", "44px").style("text-align", "right").style("color", TEXT_COLOR).text(formatValue(row.value));
  }
  appendMoreNote(div, data.rows.length - FACE_ROWS3);
}
function renderNumericTable(holder, data, descriptions = /* @__PURE__ */ new Map()) {
  const div = appendTableHolder(holder);
  if (data.rows.length) {
    const table = div.append("table").style("border-collapse", "collapse");
    const scale = getBarScale(data.rows);
    appendAxisRow(table, scale);
    for (const row of data.rows) {
      const td = appendTableRow(table, getNumericTitle(row, data, descriptions.get(row.id)));
      td().attr("data-testid", `${TESTID}-name`).style("color", TEXT_COLOR).text(row.name);
      appendDescription(td(), descriptions.get(row.id));
      appendBar(td(), row, scale);
      td().attr("data-testid", `${TESTID}-value`).style("text-align", "right").style("color", TEXT_COLOR).text(formatValue(row.value));
      if (data.total)
        td().attr("data-testid", `${TESTID}-share`).style("text-align", "right").style("color", MUTED_COLOR).text(getShareText(row.value, data.total));
    }
  } else {
    div.append("div").style("color", MUTED_COLOR).text("All values are 0 in this sample.");
  }
  if (data.zeros.length)
    div.append("div").attr("data-testid", `${TESTID}-zeros`).style("color", MUTED_COLOR).style("margin-top", "8px").text(`Value 0: ${data.zeros.join(", ")}`);
  if (data.total && data.rows.length > 1)
    div.append("div").style("color", MUTED_COLOR).style("font-size", ".85em").style("margin-top", "6px").text("Share: of the sum of the values of the sample");
}
function renderCategoricalFace(face, data) {
  const div = appendFace(face);
  const shown = data.rows.filter((r) => r.shown);
  if (!shown.length) {
    div.append("div").style("color", MUTED_COLOR).text("None in this sample");
    return;
  }
  for (const row of shown.slice(0, FACE_ROWS3)) {
    const line = appendFaceRow(div, `${row.name}: ${row.label}`);
    appendDot(line, row);
    appendFaceName(line, row.name);
    line.append("div").attr("data-testid", `${TESTID}-category`).style("flex", "none").style("max-width", "50%").style("white-space", "nowrap").style("overflow", "hidden").style("text-overflow", "ellipsis").style("color", TEXT_COLOR).text(row.label);
  }
  appendMoreNote(div, shown.length - FACE_ROWS3);
}
function renderCategoricalTable(holder, data, descriptions = /* @__PURE__ */ new Map()) {
  const table = appendTableHolder(holder).append("table").style("border-collapse", "collapse");
  for (const row of data.rows) {
    const description = descriptions.get(row.id);
    const td = appendTableRow(table, `${row.name}${description ? `, ${description}` : ""}: ${row.label}`);
    const color = row.shown ? TEXT_COLOR : MUTED_COLOR;
    const name = td().attr("data-testid", `${TESTID}-name`).style("color", color);
    appendDot(name, row).style("margin-right", "6px");
    name.append("span").text(row.name);
    appendDescription(td(), description);
    td().attr("data-testid", `${TESTID}-category`).style("color", color).text(row.label);
  }
}
function appendFace(face) {
  return face.append("div").attr("data-testid", `${TESTID}-face`).style("padding", "6px 4px 0").style("font-size", ".8em");
}
function appendFaceRow(div, title) {
  return div.append("div").attr("data-testid", `${TESTID}-row`).attr("title", title).style("display", "flex").style("align-items", "center").style("gap", "6px").style("height", "16px");
}
function appendFaceName(line, name) {
  line.append("div").attr("data-testid", `${TESTID}-name`).style("flex", "1 1 auto").style("min-width", "0").style("white-space", "nowrap").style("overflow", "hidden").style("text-overflow", "ellipsis").style("color", TEXT_COLOR).text(name);
}
function appendMoreNote(div, hidden) {
  if (hidden <= 0) return;
  div.append("div").attr("data-testid", `${TESTID}-more`).style("color", MUTED_COLOR).style("font-size", ".9em").style("margin-top", "4px").text(`+${hidden} more, click to see all`);
}
function appendTableHolder(holder) {
  return holder.append("div").attr("data-testid", `${TESTID}-table`).style("padding", "5px").style("font-size", ".9em");
}
function appendTableRow(table, title) {
  const tr = table.append("tr").attr("data-testid", `${TESTID}-row`).attr("title", title);
  return () => tr.append("td").style("padding", "1px 10px 1px 0").style("white-space", "nowrap");
}
function appendDescription(td, description) {
  td.attr("data-testid", `${TESTID}-description`).style("max-width", "600px").style("overflow", "hidden").style("text-overflow", "ellipsis").style("color", MUTED_COLOR).text(description || "");
}
function appendDot(holder, row) {
  return holder.append("span").attr("data-testid", `${TESTID}-dot`).style("display", "inline-block").style("flex", "none").style("box-sizing", "border-box").style("width", "10px").style("height", "10px").style("border-radius", "50%").style("border", `1px solid ${row.shown ? row.color : "#d1d5db"}`).style("background", row.shown ? row.color : "transparent");
}
function getBarScale(rows) {
  return linear().domain([Math.min(0, rows[rows.length - 1].value), Math.max(0, rows[0].value)]).range([0, BAR_W]);
}
function appendAxisRow(table, scale) {
  const tr = table.append("tr");
  tr.append("td").attr("colspan", 2);
  const svg = tr.append("td").style("padding", "0 10px 2px 0").append("svg").attr("data-testid", `${TESTID}-axis`).attr("width", BAR_W).attr("height", AXIS_FONT_SIZE + 6).style("display", "block").style("overflow", "visible");
  const axis = svg.append("g").attr("transform", `translate(0,${AXIS_FONT_SIZE + 6})`).call(axisTop(scale).ticks(AXIS_TICKS).tickSize(3));
  axisstyle({ axis, color: MUTED_COLOR, fontsize: AXIS_FONT_SIZE, showline: true });
}
function appendBar(holder, row, scale) {
  holder.append("div").style("width", `${BAR_W}px`).append("div").attr("data-testid", `${TESTID}-bar`).style("margin-left", `${scale(Math.min(0, row.value))}px`).style("width", `${Math.abs(scale(row.value) - scale(0))}px`).style("min-width", "1px").style("height", "10px").style("background", row.color).style("border-radius", row.value < 0 ? "4px 0 0 4px" : "0 4px 4px 0");
}
function getNumericTitle(row, data, description) {
  const share = data.total ? ` (${getShareText(row.value, data.total)})` : "";
  return `${row.name}${description ? `, ${description}` : ""}: ${formatValue(row.value)}${share}`;
}
function formatValue(v) {
  if (Number.isInteger(v) || Math.abs(v) >= 1) return Number(v.toFixed(2)).toLocaleString("en-US");
  return String(Number(v.toPrecision(3)));
}
function getShareText(value, total) {
  const pct = 100 * value / total;
  return pct < 0.05 ? "<0.1%" : `${pct.toFixed(1)}%`;
}

// plots/sampleView/sampleView.splicing.ts
var FACE_ROWS4 = 5;
var CHANGE_COLOR2 = "#4b5563";
var NOTE_COLOR = "#6b7280";
var VARIANT_COLOR = "#b45309";
var SELECTED_ROW_COLOR = "#fef3c7";
var ERROR_COLOR = "#b91c1c";
var LOCUS_PAD = 200;
var LOCUS_PAD_FRACTION = 0.3;
var LOCUS_MAX = 2e6;
async function fetchSampleEvents(sample, ctx) {
  const body = { genome: ctx.vocab.genome, dslabel: ctx.vocab.dslabel, sampleName: sample.sampleName };
  const data = await dofetch3("termdb/junctions/sampleEvents", { body });
  if ("error" in data) throw data.error;
  return data;
}
function getEventChange(e) {
  if (e.type == "exonskip") {
    const exons = e.skippedExons || [];
    if (!exons.length) return "exon skipping";
    return `${exons.length > 1 ? "exons" : "exon"} ${joinExons(exons)} skipping`;
  }
  const site = e.type == "a5ss" ? "alt. 5' site" : "alt. 3' site";
  if (e.siteDistance == void 0) return site;
  return `${site} ${e.siteDistance.toLocaleString()} bp ${e.siteIn ? `into ${e.siteIn}` : "away"}`;
}
function joinExons(exons) {
  const sorted = [...exons].sort((a, b) => a - b);
  const runs = [];
  for (let i = 0; i < sorted.length; i++) {
    let j = i;
    while (j + 1 < sorted.length && sorted[j + 1] == sorted[j] + 1) j++;
    runs.push(j > i ? `${sorted[i]}-${sorted[j]}` : String(sorted[i]));
    i = j;
  }
  return runs.join(", ");
}
function getEventEffect(e) {
  if (e.inFrame == void 0) return "";
  return e.inFrame ? "In frame" : "Frameshift";
}
function getEventLocus(e, chrLength) {
  const length = e.stop - e.start;
  const pad = Math.max(
    0,
    Math.min(Math.max(LOCUS_PAD, Math.round(length * LOCUS_PAD_FRACTION)), Math.floor((LOCUS_MAX - length) / 2))
  );
  const stop = e.stop + pad;
  return { chr: e.chr, start: Math.max(0, e.start - pad), stop: chrLength ? Math.min(stop, chrLength) : stop };
}
function getCriteriaText(c = {}) {
  const parts = [];
  const inSample = [
    c.minReads != void 0 ? `${c.minReads} reads` : "",
    c.minPct != void 0 ? `${c.minPct}% of the event` : ""
  ].filter(Boolean);
  if (inSample.length) parts.push(`at least ${inSample.join(" and ")} in the sample`);
  if (c.maxCohortCount != void 0)
    parts.push(
      `in at most ${c.maxCohortCount.toLocaleString()}` + (c.cohortSize != void 0 ? ` of ${c.cohortSize.toLocaleString()}` : "") + " samples"
    );
  if (!parts.length) return "";
  const text = parts.join("; ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}
function getFaceEvents(events) {
  const genes = /* @__PURE__ */ new Set();
  const first = [];
  for (const e of events) {
    if (genes.has(e.gene)) continue;
    genes.add(e.gene);
    first.push(e);
    if (first.length == FACE_ROWS4) break;
  }
  return first;
}
function renderSplicingFace(face, data) {
  if (!data.events) return;
  const div = face.append("div").attr("data-testid", "sjpp-sampleview-splicing-face").style("padding", "6px 4px 0");
  if (!data.events.length) {
    div.append("div").style("color", NOTE_COLOR).text("No notable splice events");
    return;
  }
  const shown = getFaceEvents(data.events);
  for (const e of shown) {
    const line = div.append("div").style("display", "flex").style("align-items", "baseline").style("gap", "6px").style("margin-bottom", "4px").style("white-space", "nowrap").attr("title", getEventTitle(e, data.criteria));
    line.append("span").attr("data-testid", "sjpp-sampleview-splicing-label").style("flex", "1").style("overflow", "hidden").style("text-overflow", "ellipsis").html(getLabelHtml2(e));
    if (e.variant) line.append("span").style("flex", "none").html(getVariantBadgeHtml(e));
    line.append("span").style("flex", "none").style("font-size", "0.85em").style("color", CHANGE_COLOR2).text(`${Math.round(e.pct)}%`);
  }
  const more = data.events.length - shown.length;
  if (more > 0)
    div.append("div").attr("data-testid", "sjpp-sampleview-splicing-more").style("color", NOTE_COLOR).style("font-size", "0.75em").style("margin", "4px 0").text(`+${more} more, click to see all`);
}
function getLabelHtml2(e) {
  return `<span style="font-weight:600">${escapeHtml(e.gene)}</span> <span style="color:${CHANGE_COLOR2}">${escapeHtml(getEventChange(e))}</span>`;
}
function getVariantBadgeHtml(e) {
  return `<span data-testid="sjpp-sampleview-splicing-variant" title="${escapeHtml(getVariantTitle(e))}" style="font-size:0.75em;color:white;background:${VARIANT_COLOR};border-radius:3px;padding:0 4px">variant</span>`;
}
function getVariantTitle(e) {
  const v = e.variant;
  const where = v.distance ? `${v.distance} bp from a splice site of the event` : "at a splice site of the event";
  return `${v.name}, a variant of this sample ${where}`;
}
function getEventTitle(e, criteria) {
  const lines = [
    `${e.gene} ${getEventChange(e)} (${e.isoform})`,
    [getEventEffect(e), `${e.pct}% of the event, ${e.reads.toLocaleString()} reads`].filter(Boolean).join(", "),
    getCohortText(e, criteria)
  ];
  if (e.variant) lines.push(getVariantTitle(e));
  return lines.join("\n");
}
function getCohortText(e, criteria) {
  const of = criteria?.cohortSize != void 0 ? ` of ${criteria.cohortSize.toLocaleString()}` : "";
  return e.cohortCount == 1 ? `in this sample only${of ? `,${of} samples` : ""}` : `in ${e.cohortCount}${of} samples`;
}
function getDescription2(criteria) {
  const cutoffs = getCriteriaText(criteria);
  return "Exon skipping and alternative splice sites of this sample that few other samples have" + (criteria?.priorityGenes ? `, those of ${criteria.priorityGenes} genes first` : "") + (cutoffs ? `. ${cutoffs}.` : ".");
}
function renderNoSplicingEvents(holder, data) {
  holder.append("div").attr("data-testid", "sjpp-sampleview-splicing-none").style("color", NOTE_COLOR).style("font-size", "0.85em").style("padding", "5px").text(`No notable splice events. Looked for: ${getDescription2(data.criteria)}`);
}
function renderSplicingEvents(holder, data, showEvent) {
  const events = data.events || [];
  const div = holder.append("div").attr("data-testid", "sjpp-sampleview-splicing-events").style("padding", "5px");
  div.append("div").style("color", NOTE_COLOR).style("font-size", "0.85em").style("margin-bottom", "6px").text(`${getDescription2(data.criteria)} Click a row to see its junctions.`);
  const hasVariant = events.some((e) => e.variant);
  const hasEffect = events.some((e) => e.inFrame != void 0);
  const columns = [{ label: "Gene" }, { label: "Event" }];
  if (hasEffect) columns.push({ label: "Reading frame" });
  columns.push(
    {
      label: "% in sample",
      align: "right",
      tooltip: "Of the reads of the event and of the junctions of the isoform that it replaces, the percentage of the event"
    },
    { label: "Reads", align: "right", tooltip: "Reads of the junction in this sample" },
    {
      label: "Samples",
      align: "right",
      tooltip: "Samples with the event at the same cutoffs, this one included" + (data.criteria?.cohortSize != void 0 ? `, of ${data.criteria.cohortSize.toLocaleString()}` : "")
    }
  );
  if (hasVariant)
    columns.push({
      label: "Variant",
      tooltip: "The SNV or indel of this sample nearest to a splice site of the event" + (data.criteria?.variantWindow != void 0 ? `, within ${data.criteria.variantWindow} bp` : "")
    });
  columns.push({ label: "Isoform", tooltip: "The isoform that the exons and splice sites of the event are of" });
  const rows = events.map((e) => {
    const cells = [
      { html: `<span style="font-weight:600">${escapeHtml(e.gene)}</span>` },
      { value: getEventChange(e) }
    ];
    if (hasEffect) cells.push({ value: getEventEffect(e) });
    cells.push({ value: `${e.pct}%` }, { value: e.reads.toLocaleString() }, { value: e.cohortCount.toLocaleString() });
    if (hasVariant)
      cells.push(
        e.variant ? { html: `<span title="${escapeHtml(getVariantTitle(e))}">${escapeHtml(e.variant.name)}</span>` } : { value: "" }
      );
    cells.push({ value: e.isoform + (e.defaultIsoform ? "" : " (not the default isoform)") });
    return cells;
  });
  const browser = div.append("div").attr("data-testid", "sjpp-sampleview-splicing-browser").style("margin-top", "10px");
  const title = browser.append("div").style("font-weight", 600).style("margin-bottom", "4px");
  const browserHolder = browser.append("div");
  let shown = 0;
  let showing = Promise.resolve();
  const show = (i) => {
    const call = ++shown;
    const e = events[i];
    title.text(`${e.gene} ${getEventChange(e)}`);
    for (const child of [...browserHolder.node().children]) child.remove();
    showing = showing.then(async () => {
      if (call != shown) return;
      try {
        await showEvent(browserHolder, e);
      } catch (err) {
        if (call != shown) return;
        browserHolder.append("div").attr("data-testid", "sjpp-sampleview-splicing-error").style("color", ERROR_COLOR).text(`Error: ${err?.message || err}`);
      }
    });
    return showing;
  };
  const tableDiv = div.insert("div", () => browser.node());
  let chosen;
  const highlight = (tr) => {
    if (chosen) chosen.tr.style.backgroundColor = chosen.background;
    chosen = tr ? { tr, background: tr.style.backgroundColor } : void 0;
    if (tr) tr.style.backgroundColor = SELECTED_ROW_COLOR;
  };
  renderTable({
    // above the junction track
    div: tableDiv,
    columns,
    rows,
    showLines: false,
    striped: true,
    maxHeight: "30vh",
    singleMode: true,
    noRadioBtn: true,
    selectedRows: [0],
    // the table is at the top of the tile: the page does not scroll to its chosen row
    noAutoScroll: true,
    noButtonCallback: (i, node) => {
      highlight(node.closest("tr"));
      show(i);
    },
    dataTestId: "sjpp-sampleview-splicing-rows"
  });
  highlight(tableDiv.select("tbody tr").node());
  return show(0);
}

// plots/sampleView/sampleView.tiles.ts
var swimmerRenderers = /* @__PURE__ */ new WeakMap();
var discoDestroyers = /* @__PURE__ */ new WeakMap();
var SWIMMER_SIDES_W = 440;
var SCATTER_SIDES_W = 700;
function getSampleTools(termdbConfig) {
  const q = termdbConfig?.queries || {};
  const tools = [];
  if (q.singleSampleMutation) {
    tools.push({
      key: "disco",
      title: "Disco plot",
      scope: "sample",
      load: async ([sample], ctx) => {
        try {
          const data = await getSampleMutations(sample, ctx);
          return data.mlst.length ? data : null;
        } catch (e) {
          console.error(e);
          return null;
        }
      },
      renderFace: (face, data, [sample], ctx) => renderDiscoFace(face, data, toDiscoSample(sample), ctx),
      renderExpanded: async (holder, data, [sample], ctx) => {
        const { renderDisco } = await import("./plot.disco-GS2YZUJ7.js");
        const app = await renderDisco(
          ctx.termdbConfig,
          ctx.vocab.dslabel,
          toDiscoSample(sample),
          data,
          holder,
          ctx.genome
        );
        discoDestroyers.get(data)?.();
        if (!app) return;
        let destroyed = false;
        const destroy = () => {
          if (destroyed) return;
          destroyed = true;
          app.destroy();
        };
        discoDestroyers.set(data, destroy);
        ctx.onDestroy(destroy);
      }
    });
  }
  if (q.singleSampleMutation?.driverRank) {
    tools.push({
      key: "drivers",
      title: "Driver alterations",
      scope: "sample",
      // the events of the disco plot, of which the server ranks the driver events first
      load: async ([sample], ctx) => {
        try {
          const data = await getSampleMutations(sample, ctx);
          return data.mlst.length && data.driverRank ? data : null;
        } catch (_e) {
          return null;
        }
      },
      renderFace: (face, data) => renderDriverFace(face, data),
      renderExpanded: (holder, data) => renderDriverTable(holder, data)
    });
  }
  for (const collection of termdbConfig?.termCollections || []) tools.push(getTermCollectionTool(collection));
  for (const k in q.singleSampleGenomeQuantification || {}) {
    tools.push({
      key: "ssgq:" + k,
      // MethylationArray → Methylation Array
      title: (k.match(/[A-Z][a-z]+|[0-9]+/g) || [k]).join(" "),
      scope: "sample",
      load: async ([sample], ctx) => {
        const { getSingleSampleGenomeQuantification } = await import("./plot.ssgq-22WT4OR5.js");
        try {
          return await getSingleSampleGenomeQuantification(
            ctx.termdbConfig,
            ctx.vocab.dslabel,
            k,
            toSsgqSample(sample),
            ctx.genome
          );
        } catch (e) {
          console.error(e);
          return null;
        }
      },
      renderFace: (face, data) => renderSsgqFace(face, data),
      renderExpanded: async (holder, data, [sample], ctx) => {
        const { renderSingleSampleGenomeQuantification } = await import("./plot.ssgq-22WT4OR5.js");
        await renderSingleSampleGenomeQuantification(
          ctx.termdbConfig,
          ctx.vocab.dslabel,
          k,
          toSsgqSample(sample),
          data,
          holder,
          ctx.genome,
          null
          // geneName
        );
      }
    });
  }
  if (q.NIdata) {
    const refKey = Object.keys(q.NIdata.references || {})[0];
    if (refKey) {
      tools.push({
        key: "brainImaging",
        title: "Brain imaging",
        scope: "sample",
        load: async ([sample], ctx) => {
          const available = await getBrainImagingSampleSet(ctx.vocab.genome, ctx.vocab.dslabel, refKey);
          if (!available.has(sample.sampleName)) return null;
          const { getDefaultSlices } = await import("./brainImaging-LM4STL7G.js");
          const slice = getDefaultSlices(q.NIdata.references[refKey]).t;
          const data = await dofetch3("termdb/brainImaging", {
            body: {
              genome: ctx.vocab.genome,
              dslabel: ctx.vocab.dslabel,
              refKey,
              t: slice,
              selectedSampleFileNames: [sample.sampleName + ".nii"]
            }
          });
          if (!data || typeof data == "string" || data.error) throw data?.error || data || "no brain imaging data";
          const url = Object.values(data.brainImage || {})[0]?.url;
          return url ? { url, slice } : null;
        },
        renderFace: (face, data) => renderBrainImagingFace(face, data),
        renderExpanded: async (holder, _data, [sample], ctx) => {
          const brainImaging = await import("./plot.brainImaging-K23POC7Y.js");
          await brainImaging.default(
            ctx.termdbConfig,
            ctx.vocab.dslabel,
            refKey,
            { sample_id: sample.sampleName },
            holder,
            ctx.genome
          );
        }
      });
    }
  }
  if (q.swimmer) {
    tools.push({
      key: "swimmer",
      title: "Swimmer plot",
      scope: "patient",
      load: async (samples, ctx) => {
        const { fetchSwimmerLanes } = await import("./swimmer-SUI3DSNP.js");
        const result = await fetchSwimmerLanes({
          genome: ctx.vocab.genome,
          dslabel: ctx.vocab.dslabel,
          samples: samples.map((s) => s.sampleName),
          // set when opened from a swimmer plot, to show the same time reference; unset: the ds default
          timeReference: ctx.config.swimmerTimeReference
        });
        return result.lanes.length ? result : null;
      },
      renderFace: (face, data, _samples, ctx, active) => renderSwimmerFace(face, data, ctx, active.sampleName),
      renderExpanded: async (holder, data, _samples, ctx, active) => {
        const { SwimmerRenderer, getDefaultSwimmerSettings } = await import("./swimmer-SUI3DSNP.js");
        const div = holder.append("div").attr("data-testid", "sjpp-sampleview-swimmer");
        const renderer = new SwimmerRenderer(ctx.app, {
          plotDiv: div.append("div").style("padding", "10px"),
          noteDiv: div.append("div").style("padding", "0 20px").style("font-size", ".9em").style("opacity", 0.7),
          tip: new Menu({ padding: "5px" })
        });
        swimmerRenderers.get(data)?.destroy();
        swimmerRenderers.set(data, renderer);
        ctx.onDestroy(() => renderer.destroy());
        const settings = getDefaultSwimmerSettings();
        const width = holder.node().clientWidth;
        if (width) settings.plotWidth = Math.max(300, Math.min(settings.plotWidth, width - SWIMMER_SIDES_W));
        renderer.update({
          swimmer: ctx.termdbConfig.queries.swimmer,
          settings,
          lanes: data.lanes,
          timeReference: data.timeReference,
          // the chosen sample's linked events (e.g. its CSF collection) stand out
          highlightSample: active.sampleName
        });
      }
    });
  }
  if (q.trackLst?.facets?.length) tools.push(getTrackTool());
  if (q.singleCell) tools.push(getSingleCellTool());
  if (q.singleCell?.LR) tools.push(getLRTool());
  if (q.w2) tools.push(getWsiTool());
  const outliers = termdbConfig?.sampleView?.outliers;
  if (outliers?.ssGSEA) tools.push(getOutlierTool("ssGSEA", "ssGSEA"));
  if (outliers?.geneExpression) tools.push(getOutlierTool("geneExpression", "Gene expression"));
  if (q.junction) tools.push(getSplicingTool());
  for (const plot of termdbConfig?.scatterplots || []) {
    if (termdbConfig.scatterplotsBySample) break;
    tools.push(getScatterTool(plot));
  }
  if (termdbConfig?.scatterplotsBySample) tools.push(getBySampleScatterTool());
  return tools;
}
function getTrackTool() {
  return {
    key: "genomeBrowser",
    title: "Genome browser",
    scope: "sample",
    /* the tracks of the expanded browser's track table, requested as the browser requests them: with its filter,
    which the server resolves (e.g. a patient's tracks are those of its samples). A new browser has no chosen
    sample types */
    load: async ([sample], ctx) => {
      const { filter } = await getGbConfig(sample);
      const termfilter = getCombinedTermFilter(ctx.app.getState(), filter);
      const facets = await fetchFacetData(ctx.app.vocabApi, ctx.termdbConfig.queries.trackLst.facets, {
        filter: getNormalRoot(termfilter.filter)
      });
      const tracks = facets.flatMap((f) => f.tracks);
      return tracks.length ? { tracks } : null;
    },
    renderFace: (face, data) => renderTrackFace(face, data.tracks),
    // as a child plot keyed by the sample, each sample keeps its own browser
    renderExpanded: async (holder, _data, [sample], ctx) => ctx.mountChildPlot(holder, "genomeBrowser:" + sample.sampleName, await getGbConfig(sample))
  };
}
async function getGbConfig(sample) {
  const { getSampleFilter } = await import("./groups-HZWUA7DW.js");
  return {
    chartType: "genomeBrowser",
    // its local filter of only the sample is not shown, so the plot cannot be widened beyond it
    hidePlotFilter: true,
    filter: getSampleFilter(sample.sampleId)
  };
}
function getSplicingTool() {
  return {
    key: "rnaSplicing",
    title: "RNA splicing",
    scope: "sample",
    load: async ([sample], ctx) => {
      if (!await hasJunctions(sample, ctx)) return null;
      if (!ctx.termdbConfig.queries.junction.sampleEvents) return {};
      try {
        return await fetchSampleEvents(sample, ctx);
      } catch (e) {
        console.error(e);
        return {};
      }
    },
    renderFace: (face, data) => renderSplicingFace(face, data),
    renderExpanded: (holder, data, [sample], ctx) => {
      if (!data.events?.length) {
        if (data.events) renderNoSplicingEvents(holder, data);
        return ctx.mountChildPlot(holder, "rnaSplicing:" + sample.sampleName, getSplicingGbConfig(sample, ctx));
      }
      const eventKeyPrefix = `rnaSplicing:${sample.sampleName}:`;
      return renderSplicingEvents(holder, data, async (browserHolder, event) => {
        const locus = getEventLocus(event, ctx.genome?.chrlookup?.[event.chr.toUpperCase()]?.len);
        const key = `${eventKeyPrefix}${locus.chr}:${locus.start}-${locus.stop}`;
        const showMutations = ctx.app.getState().plots.some(
          (p) => p.parentId === ctx.config.id && typeof p.childKey == "string" && p.childKey.startsWith(eventKeyPrefix) && p.snvindel?.shown
        );
        await ctx.unmountChildPlots(eventKeyPrefix, key);
        return ctx.mountChildPlot(browserHolder, key, getSplicingGbConfig(sample, ctx, locus, showMutations));
      });
    }
  };
}
async function hasJunctions(sample, ctx) {
  const { chr, start } = ctx.termdbConfig.queries.defaultCoord;
  const body = {
    genome: ctx.vocab.genome,
    dslabel: ctx.vocab.dslabel,
    sampleName: sample.sampleName,
    rglst: [{ chr, start, stop: start + 1 }]
  };
  const data = await dofetch3("termdb/junctions", { body });
  return !data.error;
}
function getSplicingGbConfig(sample, ctx, locus, showMutations = false) {
  const snvindel = ctx.termdbConfig.queries?.snvindel;
  return {
    chartType: "genomeBrowser",
    ...locus ? { geneSearchResult: locus, blockIsProteinMode: false } : {},
    tracks: [{ type: "j2", sampleName: sample.sampleName }],
    /* without what the browser has of the samples of the dataset: the tracks of their mutations (svfusion: that of a
    dataset without snvindel), junctions and methylation, the track table, the LD maps, and the sample type row and
    the local filter that choose the samples. The mutation track of the sample is hidden unless showMutations; not offered
    on a dataset whose track is of data computed for groups of samples (snvindel.details). The query of the dataset is
    cloned, as the browser does with its own: the config is edited in the state, and termdbConfig is frozen */
    snvindel: snvindel && !snvindel.details ? { ...structuredClone(snvindel), shown: showMutations, sampleName: sample.sampleName } : null,
    svfusion: { shown: false },
    junction: null,
    trackLst: null,
    ld: null,
    hideSampleTypeSelect: true,
    hidePlotFilter: true
  };
}
function getSingleCellTool() {
  return {
    key: "singleCell",
    title: "Single cell",
    scope: "sample",
    load: async ([sample], ctx) => {
      const item = (await getSingleCellItems(ctx)).get(sample.sampleName);
      if (!item) return null;
      if (ctx.termdbConfig.queries.singleCell.LR && await hasOnlyLRPlot(item, ctx)) return null;
      return { item };
    },
    renderFace: (face) => renderSingleCellFace(face),
    renderExpanded: async (holder, data, [sample], ctx) => {
      const { getSampleFilter } = await import("./groups-HZWUA7DW.js");
      return ctx.mountChildPlot(holder, "sc:" + sample.sampleName, {
        chartType: "sc",
        // no sample table: the app is fixed to the sample
        settings: { sc: { item: data.item, hideItemTable: true } },
        hidePlotFilter: true,
        filter: getSampleFilter(sample.sampleId)
      });
    }
  };
}
async function hasOnlyLRPlot(item, ctx) {
  const data = await dofetch3("termdb/singleCell/data", {
    body: {
      genome: ctx.vocab.genome,
      dslabel: ctx.vocab.dslabel,
      checkPlotAvailability: true,
      plots: (ctx.termdbConfig.queries.singleCell.data?.plots || []).map((p) => p.name),
      sample: item
    }
  });
  if (data.error) throw data.error;
  return isOnlyLRPlot(data.plots || []);
}
function isOnlyLRPlot(plots) {
  return plots.length > 0 && plots.every((p) => p.name == SINGLECELL_LR_PLOT_NAME);
}
function getLRTool() {
  return {
    key: "ligandReceptor",
    title: "Cell-cell communication",
    scope: "sample",
    load: async ([sample], ctx) => {
      const body = { genome: ctx.vocab.genome, dslabel: ctx.vocab.dslabel, sample: sample.sampleName };
      const data = await dofetch3("termdb/singleCell/LR", { body });
      if (data.error) throw data.error;
      return data.nodata ? null : data;
    },
    renderFace: (face, data, _samples, ctx) => renderLRFace(face, data, ctx.termdbConfig.queries.singleCell.LR.groups),
    // as a child plot keyed by the sample, each sample keeps its own plot and settings
    renderExpanded: (holder, _data, [sample], ctx) => ctx.mountChildPlot(holder, "lrChord:" + sample.sampleName, {
      chartType: "lrChord",
      sample: { sID: sample.sampleName },
      hidePlotFilter: true
    })
  };
}
var singleCellItems = /* @__PURE__ */ new WeakMap();
function getSingleCellItems(ctx) {
  let items = singleCellItems.get(ctx.app);
  if (!items) {
    items = (async () => {
      const body = { genome: ctx.vocab.genome, dslabel: ctx.vocab.dslabel };
      const data = await dofetch3("termdb/singleCell/samples", { body });
      if (data.error) throw data.error;
      return getSingleCellItemMap(data.samples || []);
    })();
    items.catch(() => singleCellItems.delete(ctx.app));
    singleCellItems.set(ctx.app, items);
  }
  return items;
}
function getSingleCellItemMap(samples) {
  const map = /* @__PURE__ */ new Map();
  for (const s of samples) {
    if (s.sample == null || s.isMetaResult) continue;
    const experiments = Array.isArray(s.experiments) ? s.experiments : [];
    const eID = experiments[0]?.experimentID;
    map.set(String(s.sample), { sID: String(s.sample), ...eID ? { eID: String(eID) } : {} });
    for (const e of experiments) {
      if (e?.sampleName == null) continue;
      map.set(String(e.sampleName), {
        sID: String(e.sampleName),
        ...e.experimentID ? { eID: String(e.experimentID) } : {}
      });
    }
  }
  return map;
}
function getWsiTool() {
  return {
    key: "wsi",
    title: "Whole slide images",
    scope: "sample",
    load: async ([sample], ctx) => {
      if (!(await getWsiSamples(ctx)).has(sample.sampleName)) return null;
      const body = { genome: ctx.vocab.genome, dslabel: ctx.vocab.dslabel, sample_id: sample.sampleName };
      const data = await dofetch3("termdb/wsiBySample", { body });
      if (data.error) throw data.error;
      const images = (data.images || []).filter((i) => i.type == "wsi");
      return images.length ? { images } : null;
    },
    renderFace: (face, data) => renderWsiFace(face, data.images),
    renderExpanded: (holder, _data, [sample], ctx) => (
      // as a child plot keyed by the sample, each sample keeps its own viewer
      ctx.mountChildPlot(holder, "wsi:" + sample.sampleName, {
        chartType: "wsi",
        sample: { sID: sample.sampleName },
        imageType: "wsi"
      })
    )
  };
}
var wsiSamples = /* @__PURE__ */ new WeakMap();
function getWsiSamples(ctx) {
  let samples = wsiSamples.get(ctx.app);
  if (!samples) {
    samples = (async () => {
      const body = { genome: ctx.vocab.genome, dslabel: ctx.vocab.dslabel };
      const data = await dofetch3("termdb/wsiBySample", { body });
      if (data.error) throw data.error;
      return new Set((data.samples || []).map((s) => String(s.sampleId)));
    })();
    samples.catch(() => wsiSamples.delete(ctx.app));
    wsiSamples.set(ctx.app, samples);
  }
  return samples;
}
function getScatterTool(plot) {
  return {
    key: "scatter:" + plot.name,
    title: plot.name,
    scope: "patient",
    load: async (samples, ctx) => {
      const data = await loadScatter(plot, ctx);
      const names = new Set(samples.map((s) => s.sampleName));
      return scatterSamples(data.result).some((c) => names.has(c.sample)) ? data : null;
    },
    renderFace: (face, data, samples, ctx, active) => renderScatterFace(
      face,
      data.result,
      samples.map((s) => s.sampleName),
      active.sampleName
    ),
    renderExpanded: async (holder, data, samples, ctx, active) => ctx.mountChildPlot(holder, "scatter:" + plot.name, {
      ...await getScatterChildConfig(data.plot, holder),
      highlightSamples: samples.map((s) => s.sampleName),
      emphasizedSample: active.sampleName
    })
  };
}
function getBySampleScatterTool() {
  return {
    key: "scatter:bySample",
    title: "Sample scatter",
    scope: "sample",
    load: async ([sample], ctx) => {
      const plot = ctx.termdbConfig.scatterplots.find((p) => p.name == sample.sampleName);
      return plot ? await loadScatter(plot, ctx) : null;
    },
    // the plot's own sample is its cohort dot among the reference cloud
    renderFace: (face, data) => {
      const own = scatterSamples(data.result).filter((c) => !c.isRef && c.sample);
      renderScatterFace(
        face,
        data.result,
        own.map((c) => c.sample)
      );
    },
    renderExpanded: async (holder, data, [sample], ctx) => (
      // the plot labels its own sample; as a child plot keyed by the sample, each sample keeps its own
      ctx.mountChildPlot(
        holder,
        "scatter:bySample:" + sample.sampleName,
        await getScatterChildConfig(data.plot, holder)
      )
    )
  };
}
async function loadScatter(plot, ctx) {
  const config = await getScatterChildConfig(plot);
  const { fillTermWrapper } = await import("./termsetting-NPMZC2K4.js");
  if (config.colorTW) await fillTermWrapper(config.colorTW, ctx.app.vocabApi);
  if (config.shapeTW) await fillTermWrapper(config.shapeTW, ctx.app.vocabApi);
  const result = await ctx.app.vocabApi.getScatterData({
    name: plot.name,
    colorTW: config.colorTW,
    colorColumn: config.colorColumn,
    shapeTW: config.shapeTW,
    filter: ctx.filter,
    chartType: "sampleScatter"
  });
  if ("error" in result || !result.result) throw result.error || "No scatter data received";
  return { plot, result: result.result };
}
function scatterSamples(result) {
  return Object.values(result).flatMap((chart) => chart.samples || []);
}
async function getScatterChildConfig(plot, holder) {
  const { getScatterPlotConfig } = await import("./scatter-J3Q2PTYG.js");
  const config = { ...getScatterPlotConfig(plot), hidePlotFilter: true };
  const width = holder?.node().clientWidth;
  if (width) {
    const size = Math.round(Math.max(300, Math.min(600, width - SCATTER_SIDES_W)));
    config.settings = {
      ...config.settings,
      sampleScatter: { ...config.settings?.sampleScatter, svgw: size, svgh: size }
    };
  }
  return config;
}
function toSsgqSample(sample) {
  return { sample_id: sample.sampleName };
}
var mutationRequests = /* @__PURE__ */ new WeakMap();
function getSampleMutations(sample, ctx) {
  let requests = mutationRequests.get(ctx.app);
  if (!requests) {
    requests = /* @__PURE__ */ new Map();
    mutationRequests.set(ctx.app, requests);
  }
  const key = ctx.vocab.dslabel + "	" + sample.sampleName;
  let request = requests.get(key);
  if (!request) {
    request = import("./plot.disco-GS2YZUJ7.js").then(
      ({ getSingleSampleMutation }) => getSingleSampleMutation(ctx.termdbConfig, ctx.vocab.dslabel, toDiscoSample(sample), ctx.genome)
    );
    const pending = requests;
    request.finally(() => pending.delete(key)).catch(() => {
    });
    requests.set(key, request);
  }
  return request;
}
function toDiscoSample(sample) {
  return { sample_id: sample.sampleName };
}

// plots/sampleView/sampleView.ts
var root_ID = "root";
var switcherButtonsLimit = 8;
var faceValuesLimit = 8;
var SampleView = class _SampleView extends PlotBase {
  constructor(opts, api) {
    super(opts, api);
    /** by tool key + sample name(s); cleared when the shown samples change */
    this.drawings = /* @__PURE__ */ new Map();
    /** all values of a sample, for the dictionary tile face and the download; cleared with the drawings */
    this.sampleValues = /* @__PURE__ */ new Map();
    /** child plots (e.g. the full prebuilt scatter of an expanded scatter tile) by key: each is created
     * on first expand, then its live component is moved into the tile on every later expand. While out of the
     * page (its tile collapsed), its components are parked out of this.components so that they are not updated */
    this.childPlots = /* @__PURE__ */ new Map();
    this.type = _SampleView.type;
    this.setDom(opts);
  }
  static {
    this.type = "sampleView";
  }
  setDom(opts) {
    opts.holder.style("position", "relative");
    const div = opts.holder.append("div").style("padding", "10px 20px");
    const switcherDiv = div.append("div").attr("data-testid", "sjpp-sampleview-switcher").style("margin-bottom", "5px");
    const plotsDiv = div.append("div");
    const loadingDiv = opts.holder.append("div").attr("class", "sjpp-loading-overlay").style("display", "none");
    loadingDiv.append("div").attr("class", "sjpp-spinner");
    this.dom = {
      header: opts.header,
      holder: opts.holder,
      switcherDiv,
      loadingDiv,
      plotsDiv
    };
  }
  async init(appState) {
    this.termsByCohort = {};
    this.tools = getSampleTools(appState.termdbConfig);
  }
  getState(appState) {
    const config = appState.plots?.find((p) => p.id === this.id);
    const state = {
      config,
      termfilter: appState.termfilter,
      // TODO: use state.config drectly, instead of having to extract
      // selected config.key-values into the component state
      activeCohort: config.activeCohort,
      hasVerifiedToken: this.app.vocabApi.hasVerifiedToken(),
      tokenVerificationPayload: this.app.vocabApi.tokenVerificationPayload,
      termdbConfig: appState.termdbConfig,
      vocab: appState.vocab
    };
    if (appState.termdbConfig.selectCohort) {
      state.toSelectCohort = true;
      const choice = appState.termdbConfig.selectCohort.values[state.activeCohort];
      if (choice) {
        state.cohortValuelst = choice.keys;
      }
    }
    return state;
  }
  async main() {
    this.renderHeader();
    if (this.mayRequireToken()) return;
    this.config = structuredClone(this.state.config);
    if (!this.config.samples?.length && !this.config.sample) {
      this.renderSamplePrompt();
      return;
    }
    this.dom.loadingDiv.style("display", "");
    try {
      await this.setSamples();
      const samples = this.samples;
      const samplesKey = JSON.stringify([
        samples.map((s) => s.sampleName),
        this.state.termfilter?.filter,
        this.state.activeCohort
      ]);
      if (samplesKey !== this.samplesKey) {
        this.clearDrawings();
        this.samplesKey = samplesKey;
      }
      const name = this.config.activeSample || this.config.sample?.sampleName;
      this.activeSample = samples.find((s) => s.sampleName == name) || samples[0];
      this.termsById = this.getTermsById(this.state);
      this.sampleDataByTermId = {};
      const root = this.termsById[root_ID];
      root.terms = await this.requestTermRecursive(root);
      this.orderedVisibleTerms = this.getOrderedVisibleTerms();
    } finally {
      this.dom.loadingDiv.style("display", "none");
    }
    this.renderSwitcher();
    this.dom.plotsDiv.node().replaceChildren();
    if (!this.activeSample) {
      this.dom.plotsDiv.append("div").style("color", "#6b7280").text("No accessible data for this sample.");
      return;
    }
    const grid = makeTileGrid(this.dom.plotsDiv).attr("data-testid", "sjpp-sampleview-tiles");
    this.renderDictionaryTile(grid);
    for (const tool of this.tools) {
      const toolSamples = tool.scope == "patient" ? this.samples : [this.activeSample];
      const d = this.getDrawing(tool, toolSamples);
      const expand = tileExpandState(this, tool.key);
      const card = makeAsyncCard(grid, {
        title: tool.title,
        data: d.data,
        renderFace: (face, data) => this.renderFace(face, data, tool, toolSamples, d),
        renderExpanded: (holder, data) => tool.renderExpanded(holder, data, toolSamples, d.ctx, this.activeSample),
        open: expand.open,
        onToggle: (open) => {
          expand.onToggle(open);
          if (!open) this.parkDetachedChildren();
        }
      });
      card.attr("data-testid", `sjpp-sampleview-tile-${tool.key}`);
    }
    this.parkDetachedChildren();
  }
  /** the chosen sample, or the number of samples passed in, in the sandbox header */
  renderHeader() {
    if (!this.dom.header) return;
    const config = this.state.config;
    const passed = config.samples?.length ? config.samples : void 0;
    const name = passed ? passed.length == 1 ? passed[0].sampleName : `${passed.length} samples` : config.sample?.sampleName;
    this.dom.header.text(name ? `Sample View: ${name}` : "Sample View");
  }
  /** a plot without a sample, e.g. of a session saved before choosing one: the sample picker */
  renderSamplePrompt() {
    this.dom.switcherDiv.selectAll("*").remove();
    this.dom.plotsDiv.node().replaceChildren();
    this.dom.plotsDiv.append("div").style("color", "#6b7280").text("Choose a sample to view its data.");
    showSamplePicker({
      holder: this.dom.plotsDiv,
      vocabApi: this.vocabApi,
      filter: this.state.termfilter?.filter,
      hasSampleAncestry: this.state.termdbConfig.hasSampleAncestry,
      // the shown samples are then the samples related to config.sample
      onSelect: (sample) => this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config: { sample, samples: null, activeSample: sample.sampleName }
      })
    });
  }
  /** the shown samples: those passed in config.samples, else the samples related to the chosen sample. The samples
   * related to the first shown sample also give its root sample (e.g. its patient), see getPatient() */
  async setSamples() {
    const passed = this.config.samples?.length ? this.config.samples : void 0;
    const sample = passed?.[0] || this.config.sample;
    this.related = void 0;
    if (sample) {
      try {
        this.related = await this.getRelatedSamples(sample);
      } catch (e) {
        if (!passed || this.app.isAbortError(e)) throw e;
        console.warn("sampleView: cannot get the related samples", e);
      }
    }
    this.samples = passed || this.related?.samples || [];
  }
  /** the samples related to a sample, of the samples passing the filter. Not cached here: dofetch3() reuses a
   * response, but not for a request of an aborted update */
  async getRelatedSamples(sample) {
    const r = await this.vocabApi.getRelatedSamples({
      ...sample.sampleId == null ? { sampleName: sample.sampleName } : { sampleId: sample.sampleId },
      filter: this.state.termfilter?.filter
    });
    if ("error" in r) throw r.error;
    return r;
  }
  /** buttons, or a dropdown for many samples, to choose the sample whose tiles are shown */
  renderSwitcher() {
    const div = this.dom.switcherDiv;
    div.selectAll("*").remove();
    const samples = this.samples;
    if (samples.length < 2) return;
    const choose = (sampleName) => {
      if (sampleName == this.activeSample.sampleName) return;
      this.app.dispatch({ type: "plot_edit", id: this.id, config: { activeSample: sampleName } });
      this.mayUpdateChildHighlight(this.samples, sampleName);
    };
    if (samples.length > switcherButtonsLimit) {
      div.append("label").style("margin-right", "5px").text(`Sample (${samples.length}):`);
      div.append("select").on("change", (event) => choose(event.target.value)).selectAll("option").data(samples).enter().append("option").attr("value", (d) => d.sampleName).property("selected", (d) => d == this.activeSample).text((d) => d.sampleName);
      return;
    }
    div.attr("role", "tablist").selectAll("button").data(samples).enter().append("button").attr("role", "tab").attr("aria-selected", (d) => String(d == this.activeSample)).style("margin-right", "4px").style("padding", "3px 10px").style("border", "1px solid #d1d5db").style("border-radius", "4px").style("cursor", "pointer").style("background", (d) => d == this.activeSample ? "#e5e7eb" : "#fff").style("font-weight", (d) => d == this.activeSample ? "600" : null).text((d) => d.sampleName).on("click", (_event, d) => choose(d.sampleName));
  }
  /** the face of a drawing for the chosen sample, drawn on first use, then moved into the new card */
  renderFace(face, data, tool, samples, d) {
    const key = this.activeSample.sampleName;
    const cached = d.faces.get(key);
    if (cached) {
      face.node().append(cached.div);
      return cached.done;
    }
    const div = face.append("div");
    const done = Promise.resolve(tool.renderFace(div, data, samples, d.ctx, this.activeSample)).catch((e) => {
      d.faces.delete(key);
      div.remove();
      throw e;
    });
    d.faces.set(key, { div: div.node(), done });
    return done;
  }
  /** the cached data of a tool for samples, or a new load */
  getDrawing(tool, samples) {
    const key = tool.key + "	" + samples.map((s) => s.sampleName).join("	");
    const cached = this.drawings.get(key);
    if (cached) return cached;
    const destroy = [];
    const ctx = {
      termdbConfig: this.state.termdbConfig,
      vocab: this.state.vocab,
      genome: this.app.opts.genome,
      app: this.app,
      config: this.config,
      onDestroy: (fn) => destroy.push(fn),
      filter: this.state.termfilter.filter,
      mountChildPlot: (holder, key2, config) => this.mountChildPlot(holder, key2, config),
      unmountChildPlots: (keyPrefix, exceptKey) => this.unmountChildPlots(keyPrefix, exceptKey)
    };
    const drawing = { ctx, destroy, data: tool.load(samples, ctx), faces: /* @__PURE__ */ new Map() };
    this.drawings.set(key, drawing);
    return drawing;
  }
  /** the configs of the child plots of sample view, in the store */
  getChildConfigs() {
    return this.app.getState().plots.filter((p) => p.parentId === this.id);
  }
  /** mount child plot `key` into holder: created with `config` on first use, else the live component
   * is moved here. as a sub-component it then gets the later state updates (e.g. its setting edits) */
  async mountChildPlot(holder, key, config) {
    let child = this.childPlots.get(key);
    if (child) {
      holder.node().appendChild(child.div.node());
      if (child.parked) {
        Object.assign(this.components, child.parked);
        const parked = Object.values(child.parked);
        delete child.parked;
        const appState = this.app.getState();
        await child.mounting;
        for (const c of parked) await c.update({ appState });
        return;
      }
    } else {
      child = { div: holder.append("div").style("overflow-x", "auto") };
      this.childPlots.set(key, child);
    }
    if (!child.mounting) {
      const div = child.div;
      child.mounting = (async () => {
        div.node().replaceChildren();
        let childConfig = this.getChildConfigs().find((p) => p.childKey === key);
        if (!childConfig) {
          await this.app.dispatch({
            type: "plot_create",
            parentId: this.id,
            config: { ...config, parentId: this.id, childKey: key }
          });
          childConfig = this.getChildConfigs().find((p) => p.childKey === key);
          if (!childConfig) throw `failed to create the ${config.chartType} plot`;
        }
        const filterCfg = this.app.vocabApi.termdbConfig?.plotFilter;
        let filter;
        if (!childConfig.hidePlotFilter && !filterCfg?.hide) {
          const { filterRxCompInit } = await import("./filter-33P2VNCK.js");
          const id = childConfig.id;
          const filterDiv = div.append("div").style("margin-bottom", "5px");
          if (filterCfg?.disabledMessage)
            filterDiv.attr("title", filterCfg.disabledMessage).style("cursor", "not-allowed");
          filter = await filterRxCompInit({
            app: this.app,
            vocabApi: this.app.vocabApi,
            parentId: id,
            holder: filterCfg?.disabledMessage ? filterDiv.append("div").style("pointer-events", "none").style("opacity", 0.5) : filterDiv,
            hideLabel: true,
            emptyLabel: "+Add new filter",
            callback: (filter2) => this.app.dispatch({ type: "plot_edit", id, parentId: this.id, config: { filter: filter2 } })
          });
          this.components[key + ":filter"] = filter;
        }
        const { componentInit: componentInit2 } = await importPlot(childConfig.chartType);
        const component = await componentInit2({
          app: this.app,
          holder: div.append("div"),
          id: childConfig.id,
          parentId: this.id
        });
        this.components[key] = component;
        const appState = this.app.getState();
        await filter?.update({ appState });
        await component.update({ appState });
      })();
      child.mounting.catch(() => delete child.mounting);
    }
    await child.mounting;
    this.parkDetachedChildren();
  }
  /** Remove the child plots whose key starts with keyPrefix, but that of exceptKey: their components, holders
   * and configs in the store. For child plots of which one is shown at a time and that are not shown again, e.g.
   * the junction browser of each splice event of a sample: else each one shown stays alive and in the state,
   * and so in a saved session, until sample view is closed. Also removes the configs of such child plots that
   * are not mounted, as those of a recovered session */
  async unmountChildPlots(keyPrefix, exceptKey) {
    const matches = (key) => key.startsWith(keyPrefix) && key !== exceptKey;
    for (const [key, child] of [...this.childPlots]) {
      if (!matches(key)) continue;
      this.childPlots.delete(key);
      await child.mounting?.catch(() => {
      });
      for (const k of [key, key + ":filter"]) {
        const component = this.components[k] || child.parked?.[k];
        delete this.components[k];
        component?.destroy?.();
      }
      child.div.remove();
    }
    for (const p of this.getChildConfigs()) {
      if (typeof p.childKey == "string" && matches(p.childKey))
        await this.app.dispatch({ type: "plot_delete", id: p.id, parentId: this.id });
    }
  }
  /** park the components of the child plots out of the page, see childPlots */
  parkDetachedChildren() {
    for (const [key, child] of this.childPlots) {
      if (child.parked || child.div.node().isConnected) continue;
      for (const k of [key, key + ":filter"]) {
        if (!this.components[k]) continue;
        child.parked ||= {};
        child.parked[k] = this.components[k];
        delete this.components[k];
      }
    }
  }
  /** keep the highlighted samples of the child plots (e.g. scatter plots) on the shown samples */
  mayUpdateChildHighlight(samples, activeSample) {
    const highlightSamples = samples.map((s) => s.sampleName);
    for (const p of this.getChildConfigs()) {
      if (!p.highlightSamples) continue;
      this.app.dispatch({
        type: "plot_edit",
        id: p.id,
        parentId: this.id,
        config: { highlightSamples, emphasizedSample: activeSample }
      });
    }
  }
  clearDrawings() {
    for (const d of this.drawings.values()) for (const fn of d.destroy) fn();
    this.drawings.clear();
    this.sampleValues.clear();
  }
  /** face: the first values of the shown sample; expanded: the term tree with its values */
  renderDictionaryTile(grid) {
    const slot = grid.append("div").style("display", "contents").attr("data-testid", "sjpp-sampleview-tile-dictionary");
    const face = makeTileCard(slot, {
      title: "Dictionary",
      uniform: true,
      fixedHeight: true,
      openGroup: grid.node(),
      expand: { render: (holder) => this.renderSampleDictionary(holder), ...tileExpandState(this, "dictionary") }
    });
    face.style("font-size", ".8em");
    const sample = this.activeSample;
    const patient = this.getPatient(sample);
    const values = Promise.all([this.getSampleValues(sample), patient && this.getSampleValues(patient)]);
    const wait = face.append("div").style("color", "#6b7280").text("Loading\u2026");
    values.then(([data, pdata]) => {
      wait.remove();
      if ("error" in data) throw data.error;
      const getRows = (data2, ids) => {
        const rows2 = [];
        for (const id of ids) {
          const value = data2[id] && getTermValue(data2[id].term, data2);
          if (value != null) rows2.push([data2[id].term.name, value, data2[id].fromSample]);
        }
        return rows2;
      };
      const merged = withPatientValues(data, pdata, patient);
      const keyRows = getRows(merged, this.state.termdbConfig.sampleView?.dictionary?.coverTermIds || []);
      const all = keyRows.length ? getRows(merged, Object.keys(merged)) : getRows(data, Object.keys(data));
      const rows = keyRows.length ? keyRows : all;
      const shown = Math.min(rows.length, faceValuesLimit);
      const table = face.append("table").style("border-collapse", "collapse").style("width", "100%").style("table-layout", "fixed").style("margin-top", "1.5em");
      for (const [name, value, fromSample] of rows.slice(0, faceValuesLimit)) {
        const tr = table.append("tr").style("border-bottom", "solid 1px rgb(245,245,245)");
        for (const [i, text] of [name, value].entries()) {
          tr.append("td").attr("title", i && fromSample ? `${text} (of ${fromSample})` : text).style("padding", "2px 4px").style("width", i ? "40%" : "60%").style("white-space", "nowrap").style("overflow", "hidden").style("text-overflow", "ellipsis").style("text-align", i ? "end" : null).style("color", i ? fromSample ? "#9ca3af" : null : "#6b7280").text(text);
        }
      }
      if (all.length > shown)
        face.append("div").style("color", "#6b7280").style("margin-top", "4px").text(`${all.length - shown} more variables`);
    }).catch((e) => {
      wait.remove();
      face.append("div").style("color", "#b91c1c").text(`Failed to load: ${e?.message || e}`);
    });
  }
  /** all values of a sample, requested once for the dictionary tile face and the download */
  getSampleValues(sample) {
    let values = this.sampleValues.get(sample.sampleName);
    if (!values) {
      values = this.vocabApi.getSingleSampleData({
        sampleId: sample.sampleId,
        term_ids: [],
        filter: this.state.termfilter.filter || []
      });
      this.sampleValues.set(sample.sampleName, values);
      values.catch(() => {
        if (this.sampleValues.get(sample.sampleName) === values) this.sampleValues.delete(sample.sampleName);
      });
    }
    return values;
  }
  getTermsById(state) {
    if (!(state.activeCohort in this.termsByCohort)) {
      this.termsByCohort[state.activeCohort] = {
        [root_ID]: {
          id: root_ID,
          __tree_isroot: true
          // must not delete this flag
        }
      };
    }
    return this.termsByCohort[state.activeCohort];
  }
  async requestTermRecursive(term, _ancestry = [root_ID]) {
    const data = await this.vocabApi.getTermChildren(
      term,
      this.state.toSelectCohort ? this.state.cohortValuelst : null,
      this.state.termfilter.filter
    );
    if (data.error) throw data.error;
    if (!data.lst || data.lst.length == 0) {
      return [];
    }
    const terms = [];
    const parent_id = _ancestry.slice(-1)[0];
    for (const t of data.lst) {
      t.parent_id = parent_id;
      const ancestry = [..._ancestry];
      const copy = structuredClone(t);
      copy.ancestry = ancestry;
      terms.push(copy);
      if (!copy.isleaf && this.config.expandedTermIds.includes(copy.id)) {
        copy.terms = await this.requestTermRecursive(copy, [...ancestry, t.id]);
        await this.fillSampleData(copy.terms);
      } else {
        const t0 = this.termsById[copy.id];
        await this.fillSampleData([copy]);
        if (t0 && t0.terms) {
          copy.terms = t0.terms;
        }
      }
      this.termsById[copy.id] = copy;
    }
    return terms;
  }
  getOrderedVisibleTerms() {
    const visibleTerms = Object.values(this.termsById).filter(this.isVisibleTermId.bind(this));
    const orderedVisibleTerms = [];
    this.sortVisibleTerms(this.termsById[root_ID], visibleTerms, orderedVisibleTerms);
    return orderedVisibleTerms;
  }
  isVisibleTermId(term) {
    if (term.parent_id == root_ID) return true;
    if (!term.ancestry) return false;
    for (const pid of term.ancestry) {
      if (pid === root_ID) continue;
      if (!this.config.expandedTermIds.includes(pid)) return false;
    }
    return true;
  }
  sortVisibleTerms(currParent, remainingTerms, currOrder = []) {
    const unorderedTerms = [];
    const orderedTerms = [];
    for (const term of remainingTerms) {
      if (term.parent_id == currParent.id) {
        orderedTerms.push(term);
      } else unorderedTerms.push(term);
    }
    remainingTerms.splice(0, remainingTerms.length, ...unorderedTerms);
    if (remainingTerms.length) {
      for (const term of orderedTerms) {
        currOrder.push(term);
        if (!term.isleaf && remainingTerms.length) {
          this.sortVisibleTerms(term, remainingTerms, currOrder);
        }
      }
    } else {
      currOrder.push(...orderedTerms);
    }
  }
  async fillSampleData(terms) {
    const term_ids = [];
    for (const term of terms) term_ids.push(term.id);
    const get = (s) => this.vocabApi.getSingleSampleData({ sampleId: s.sampleId, term_ids, filter: this.state.termfilter.filter });
    const sample = this.activeSample;
    if (!sample) return;
    const patient = this.getPatient(sample);
    const [data, pdata] = await Promise.all([get(sample), patient && get(patient)]);
    if ("error" in data) throw data.error;
    const merged = withPatientValues(data, pdata, patient);
    if (!this.sampleDataByTermId[sample.sampleId]) this.sampleDataByTermId[sample.sampleId] = {};
    for (const id in merged) this.sampleDataByTermId[sample.sampleId][id] = merged[id];
  }
  /** the root sample above a sample, e.g. its patient, when the sample is related to the first shown sample */
  getPatient(sample) {
    const root = this.related?.root;
    if (!root || root.sampleId == sample.sampleId) return;
    if (!this.related.samples.some((s) => s.sampleId == sample.sampleId)) return;
    return root;
  }
  /** downloads the values of the sample chosen in the switcher as a TSV file, named by the sample. The button is
   * disabled until the file is made; a failure is told in `row` */
  async downloadData(btn, row) {
    const sample = this.activeSample;
    if (!sample) return;
    btn.property("disabled", true).text("Downloading\u2026");
    row.select('[data-testid="sjpp-sampleview-dictionary-download-error"]').remove();
    try {
      const data = await this.getSampleValues(sample);
      if ("error" in data) throw data.error;
      let lines = `Sample	${sample.sampleName}
`;
      for (const termId in data) {
        const term = data[termId].term;
        lines += `${term.name}	${getTermValue(term, data) ?? "Missing"}
`;
      }
      const link = document.createElement("a");
      link.setAttribute("href", "data:text/tsv;charset=utf-8," + encodeURIComponent(lines));
      link.setAttribute("download", `${sample.sampleName}.tsv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (e) {
      row.append("span").attr("data-testid", "sjpp-sampleview-dictionary-download-error").style("color", "#b91c1c").text(`Failed to download: ${e?.message || e}`);
    } finally {
      btn.property("disabled", false).text("Download");
    }
  }
  mayRequireToken() {
    if (this.state.hasVerifiedToken || this.state.termdbConfig.canGetSingleSampleData) {
      this.dom.holder.style("display", "block");
      return false;
    } else {
      const e = this.state.tokenVerificationPayload;
      const missingAccess = e?.error == "Missing access" && this.state.termdbConfig.dataDownloadCatch?.missingAccess;
      const message = missingAccess?.message?.replace("MISSING-ACCESS-LINK", missingAccess?.links[e?.linkKey]);
      const helpLink = this.state.termdbConfig.dataDownloadCatch?.helpLink;
      this.dom.holder.style("color", "#e44").style("padding", "10px").html(
        message || (this.state.tokenVerificationMessage || "Requires sign-in") + (helpLink ? ` <a href='${helpLink}' target=_blank>Tutorial</a>` : "")
      );
      return true;
    }
  }
  /** the term tree with the values of the sample chosen in the switcher */
  renderSampleDictionary(holder) {
    const row = holder.append("div").style("display", "flex").style("align-items", "baseline").style("gap", "10px");
    const btn = row.append("button").attr("data-testid", "sjpp-sampleview-dictionary-download").attr("title", `Download the values of ${this.activeSample.sampleName} as a TSV file`).text("Download").on("click", () => this.downloadData(btn, row));
    const table = holder.append("div").attr("data-testid", "sjpp-sampleview-dictionary").style("padding", "10px").append("table").style("border-collapse", "collapse");
    const theadrow = table.append("thead").append("tr");
    const tbody = table.append("tbody");
    const sample = this.sampleDataByTermId[this.activeSample.sampleId] || {};
    this.renderTHead(["", this.activeSample.sampleName], theadrow);
    const tBodyData = this.orderedVisibleTerms.map((term) => [
      { term },
      // first column, no sample data
      { term, sample }
    ]);
    this.renderTBody(tBodyData, tbody);
  }
  renderTHead(data, theadrow) {
    const trs = theadrow.selectAll("th").data(data);
    trs.exit().remove();
    trs.text((d) => d);
    trs.enter().append("th").style("padding", "5px 10px").style("text-align", "end").text((d) => d);
  }
  renderTBody(data, tbody) {
    const renderTr = (trData, i, nodes) => {
      const tds = select(nodes[i]).selectAll("td").data(trData, (d) => d);
      tds.exit().remove();
      tds.each(renderTd);
      tds.enter().append("td").style("border-bottom", "solid 1px rgb(245,245,245)").style("text-align", (_d, j) => j === 0 ? "left" : "center").style("padding", "2px 10px").each(renderTd);
    };
    const renderTd = (d, i, nodes) => {
      const td = select(nodes[i]);
      if (!d.sample) {
        this.renderTerm(td);
        return;
      }
      const term = d.term;
      const value = getTermValue(term, d.sample);
      const fromSample = d.sample[term.id]?.fromSample;
      td.datum(d).style("text-align", "end").style("padding", "5px 10px").style("color", fromSample ? "#9ca3af" : "").attr("title", fromSample ? `of ${fromSample}` : "").text(d.sample[term.id]?.label || value);
      if (isNumericTerm(term) && !this.state.termdbConfig.hiddenSummaryCharts?.includes("violin"))
        td.append("button").style("margin-left", "5px").text("Plot").on("click", () => {
          const tw = { id: term.id, q: { mode: "continuous" } };
          this.app.dispatch({ type: "plot_create", config: { chartType: "violin", term: tw, value } });
        });
    };
    const trs = tbody.selectAll("tr").data(data);
    trs.exit().remove();
    trs.each(renderTr);
    trs.enter().append("tr").each(renderTr);
  }
  renderTerm(td) {
    const d = td.datum();
    if (!td.select("span").size()) {
      const span3 = td.append("span");
      span3.append("button").style("border-width", 0).style("border-radius", "5px").style("width", "28px").style("height", "28px").style("cursor", "pointer");
      span3.append("span").style("margin-left", `3px`).style("cursor", "pointer");
      td.on("click", () => this.toggleTerm(td.datum().term));
    }
    const leftIndent = (d.term.ancestry.length - 1) * 24;
    const span2 = td.select(":scope>span").style("margin-left", `${leftIndent}px`);
    span2.select("button").style("display", d.term.isleaf ? "none" : "").html(this.config.expandedTermIds.includes(d.term.id) ? "-" : "+");
    span2.select("span").text(d.term.name);
  }
  toggleTerm(term) {
    if (term.isleaf) return;
    const expandedTermIds = this.config.expandedTermIds.slice();
    const i = expandedTermIds.indexOf(term.id);
    if (i == -1) expandedTermIds.push(term.id);
    else expandedTermIds.splice(i, 1);
    this.app.dispatch({
      type: "plot_edit",
      id: this.id,
      config: { expandedTermIds }
    });
  }
  destroy() {
    this.clearDrawings();
    for (const child of this.childPlots.values())
      for (const c of Object.values(child.parked || {})) c.destroy?.();
    const app = this.app;
    const parentId = this.id;
    const plots = app.getState().plots;
    const descendants = /* @__PURE__ */ new Set([parentId]);
    for (const id of descendants) {
      for (const p of plots) {
        if (p.parentId === id) descendants.add(p.id);
      }
    }
    const childIds = [...descendants].filter((id) => id !== parentId).reverse();
    if (!childIds.length) return;
    queueMicrotask(() => {
      const ids = new Set(app.getState().plots.map((p) => p.id));
      if (ids.has(parentId)) return;
      for (const id of childIds) if (ids.has(id)) app.dispatch({ type: "plot_delete", id });
    });
  }
};
function withPatientValues(data, pdata, patient) {
  if (!patient || !pdata || "error" in pdata) return data;
  const merged = { ...data };
  for (const id in pdata) if (!(id in merged)) merged[id] = { ...pdata[id], fromSample: patient.sampleName };
  return merged;
}
function getTermValue(term, data) {
  let value = data[term.id]?.value;
  if (value == null || value == void 0 || value == "undefined") return null;
  if (term.type == "date") return getDateStrFromNumber(value);
  if (isNumericTerm(term)) {
    value = term.values?.[value]?.label || term.values?.[value]?.key || value;
    if (isNaN(value)) return value;
    return value % 1 == 0 ? value.toString() : value.toFixed(2).toString();
  }
  if (term.type == "categorical") return term.values?.[value]?.label || term.values?.[value]?.key || value;
  if (term.type == "condition") {
    const values = value.toString().split(" ");
    const [years, statusKey] = values;
    const status = term.values?.[statusKey]?.label || term.values?.[statusKey]?.key || statusKey;
    return `Max grade: ${status}, Time to event: ${Number(years).toFixed(1)} years`;
  }
  if (term.type == "survival") {
    const values = value.split(" ");
    const [years, statusKey] = values;
    const status = term.values?.[statusKey]?.label || term.values?.[statusKey]?.key || statusKey;
    return `${status} after ${Number(years).toFixed(1)} years`;
  }
  return null;
}
var sampleViewInit = getCompInit(SampleView);
var componentInit = sampleViewInit;
async function getPlotConfig(opts) {
  const config = { activeCohort: 0, sample: null, expandedTermIds: [root_ID], hidePlotFilter: true };
  return copyMerge(config, opts);
}
function makeChartBtnMenu(holder, chartsInstance) {
  const app = chartsInstance.app;
  showSamplePicker({
    holder,
    vocabApi: app.vocabApi,
    filter: chartsInstance.state.termfilter?.filter,
    hasSampleAncestry: chartsInstance.state.termdbConfig?.hasSampleAncestry,
    onSelect: (sample) => {
      chartsInstance.dom.tip.hide();
      app.dispatch({ type: "plot_create", config: { chartType: "sampleView", sample } });
    }
  });
}

export {
  getTermValue,
  sampleViewInit,
  componentInit,
  getPlotConfig,
  makeChartBtnMenu
};
//# sourceMappingURL=chunk-GK3Y423M.js.map
