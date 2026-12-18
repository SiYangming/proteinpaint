import {
  downloadManhattanSvg,
  manhattanLayoutDefaults,
  plotManhattan
} from "./chunk-7WCLPNAU.js";
import {
  launchMethylationBrowser
} from "./chunk-4A7BVF76.js";
import {
  getLoneTermByType
} from "./chunk-WSWPDYO2.js";
import "./chunk-YN4KOXWQ.js";
import "./chunk-V3JDB2LQ.js";
import "./chunk-YD5UQHAY.js";
import "./chunk-QAGPLMCW.js";
import "./chunk-VLKJ6IXY.js";
import "./chunk-XRYCFRWP.js";
import "./chunk-7OYOC7XY.js";
import {
  PlotBase,
  TableBase,
  controlsInit,
  downloadTable,
  fileDateStamp,
  fillQWithMedianBin,
  fillTermWrapper,
  getCombinedTermFilter,
  getNormalRoot,
  makeDNAMethRegionTerm,
  openActionMenu,
  table2col
} from "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import {
  Menu
} from "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import "./chunk-MYV2MMQH.js";
import {
  icons
} from "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import {
  dofetch3
} from "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import {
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

// plots/methylationLinks/LinksGeneTable.ts
function getColumns(opts) {
  const [first, second] = opts.groups || [];
  const hasFeature = opts.genes.some((g) => g.links[0].feature);
  const hasOthers = opts.genes.some((g) => g.links[0].otherGenes);
  const all = [
    { label: "Gene", sortable: true, filterable: true, value: (top) => top.gene },
    hasFeature && { label: "Linked to", filterable: true, value: (top) => top.feature || "" },
    { ...baseColumns[0], tooltip: opts.scoreIs || baseColumns[0].tooltip },
    ...baseColumns.slice(1, 3),
    opts.genes.some((g) => g.links[0].genePart) && {
      label: "Region is in",
      sortable: true,
      filterable: true,
      tooltip: "Where the strongest region lies for the gene",
      value: (top) => top.genePart ? partText(top.genePart) : ""
    },
    !!opts.featureClass && {
      label: opts.featureClass.label,
      // short words of the dataset: on one line, the rows stay as high as the others
      nowrap: true,
      sortable: true,
      filterable: true,
      tooltip: opts.featureClass.tooltip,
      value: (top) => top.featureClass || ""
    },
    ...opts.genes.some((g) => g.links[0].differsIn) ? [
      {
        label: "Differs most in",
        nowrap: true,
        sortable: true,
        filterable: true,
        tooltip: `The group of samples, among those that the scan adjusts for, in which the ${opts.linkedTo} differs from the other samples by the most. Empty when it differs in none (q of 0.05 or more)`,
        value: (top) => top.differsIn || ""
      },
      {
        label: "Difference there",
        signed: true,
        sortable: true,
        filterable: true,
        tooltip: `Mean ${opts.linkedTo} in that group, minus the mean in the other samples`,
        value: (top) => top.differsInBy ?? ""
      }
    ] : [],
    opts.genes.some((g) => g.links[0].subsetSamples) && {
      label: "Samples in the subset",
      sortable: true,
      filterable: true,
      tooltip: "Samples in which the region's methylation is apart from that of the other samples",
      value: (top) => top.subsetSamples ?? ""
    },
    !!opts.groups && {
      label: `Methylation, ${second} minus ${first}`,
      signed: true,
      sortable: true,
      filterable: true,
      tooltip: "Difference of the region's methylation between the groups, with the scan's adjustment",
      value: (top) => top.methDiff ?? ""
    },
    !!opts.groups && {
      label: `Linked value, ${second} minus ${first}`,
      signed: true,
      sortable: true,
      filterable: true,
      tooltip: `Difference of the ${opts.linkedTo} between the groups`,
      value: (top) => top.featureDiff ?? ""
    },
    !!opts.groups && {
      label: "Higher in",
      sortable: true,
      filterable: true,
      tooltip: `The group with the higher ${opts.linkedTo}, when it and the region's methylation both differ between the groups, as the link has them: in opposite directions for a negative link, in the same direction for a positive one`,
      value: (top) => top.higherIn == "first" ? first : top.higherIn == "second" ? second : ""
    },
    ...baseColumns.slice(3),
    hasOthers && {
      label: "Region also linked to",
      filterable: true,
      tooltip: "Other genes that the strongest region is linked to",
      value: (top) => top.otherGenes?.join(", ") || ""
    }
  ];
  return all.filter((c) => !!c);
}
var baseColumns = [
  {
    label: "Score",
    signed: true,
    sortable: true,
    filterable: true,
    tooltip: "Minus the correlation, times the methylation difference. Below 0 when the unadjusted methylation difference does not go with the correlation",
    value: (top) => top.score
  },
  {
    label: "Correlation",
    signed: true,
    sortable: true,
    filterable: true,
    tooltip: "Correlation of the region's methylation with what it is linked to, across samples. Below 0 for a negative link, above 0 for a positive one",
    value: (top) => top.rho
  },
  {
    label: "Methylation difference",
    signed: true,
    sortable: true,
    filterable: true,
    tooltip: "Mean methylation of the region in the fifth of the samples with the lowest linked value, as the gene's expression, minus that in the fifth with the highest",
    value: (top) => top.deltaBeta
  },
  {
    label: "Linked regions",
    sortable: true,
    filterable: true,
    tooltip: "Regions whose methylation follows the gene",
    // a region linked to two of the gene's start sites is one region
    value: (_, links) => new Set(links.map((l) => `${l.chr}:${l.start}-${l.stop}`)).size
  },
  { label: "Strongest region", nowrap: true, filterable: true, value: (top) => regionText(top) },
  {
    label: "On a regulatory element",
    filterable: true,
    value: (top) => top.ccre === void 0 ? "" : top.ccre ? "yes" : "no"
  }
];
var HEADER_STYLE = { opacity: "1", color: "#4d4d4d" };
var LinksGeneTable = class extends TableBase {
  constructor(opts) {
    const columns = getColumns(opts);
    super({
      div: opts.holder,
      columns,
      rows: opts.genes.map((g) => columns.map((c) => ({ value: c.value(g.links[0], g.links) }))),
      dataTestId: "sjpp-methylationLinks-table",
      // as wide as its holder: beside the plot, the table has no width to spare
      styles: { maxWidth: "100%", maxHeight: opts.maxHeight, header: HEADER_STYLE }
    });
    this.onGene = opts.onGene;
    this.render();
  }
  /* What a column is shows on a hover over its name, not over the whole header cell: over the cell's sort and filter
  button it would show together with the button's own tooltip, one over the other. */
  renderHeaderCell(tr, column, colIdx) {
    const th = super.renderHeaderCell(tr, column, colIdx);
    th.attr("title", null);
    if (column.tooltip) th.select(".sjpp-table-header-label").attr("title", column.tooltip);
    return th;
  }
  /* The gene is a button, so that every link is reached from the keyboard too. */
  renderCell(tr, cell, colIdx) {
    const td = super.renderCell(tr, cell, colIdx);
    if (this.columns[colIdx].signed && typeof cell.value == "number") td.text(signed(cell.value));
    if (colIdx == 0) {
      td.text("");
      const button = td.append("button").attr("type", "button").attr("class", "sja_menuoption").style("min-block-size", "24px").style("min-inline-size", "24px").text(cell.value ?? "").on("click", () => this.onGene(this.getOriginalIndex(tr.datum()), button.node()));
    }
    return td;
  }
  /* ---- the bar over the table: download, reset ---- */
  render() {
    super.render();
    this.bar = this.div.insert("div", () => this.wrapper.node()).style("display", "flex").style("align-items", "center").style("gap", "10px").style("padding", "0 5px 5px");
    this.downloadButton = this.bar.append("button").attr("type", "button").style("background", "none").style("border", "none").style("padding", "0").style("cursor", "pointer").style("min-block-size", "24px").style("min-inline-size", "24px");
    icons["download"](this.downloadButton, {
      width: 15,
      height: 15,
      title: "Download the table",
      // the rows that pass the filters, in the order shown, with the numbers in full
      handler: () => downloadTable(this.matched, this.columns, `methylation_expression_links_${fileTimeStamp()}.tsv`)
    });
    this.downloadButton.style("z-index", 2);
    this.resetButton = this.bar.append("button").attr("type", "button").attr("class", "sja_menuoption").attr("data-testid", "sjpp-table-restore-button").style("padding", "3px").style("visibility", this.resetButtonVisibility()).text("Reset table").on("click", () => this.resetTable());
    return this;
  }
  remove() {
    this.bar?.remove();
    this.bar = void 0;
    super.remove();
  }
  /** Back to the rows and the order given: clears the sort and the filters */
  resetTable() {
    this.sortState = void 0;
    this.filters.clear();
    this.typedFilter.clear();
    if (document.activeElement === this.resetButton?.node()) this.downloadButton.node().focus();
    this.applyViewChange(() => "Reset the table: cleared the sort and the filters");
    return this;
  }
  applyViewChange(message) {
    super.applyViewChange(message);
    this.resetButton?.style("visibility", this.resetButtonVisibility());
  }
  resetButtonVisibility() {
    return this.sortState || this.filters.size ? "visible" : "hidden";
  }
  /* ---- accessible name ---- */
  /** Named by a visually hidden caption, not the ariaLabel option: style.css shows any aria-label as a hover tooltip,
   * which on a table appears wherever the mouse is over it. */
  createTable() {
    const table = super.createTable();
    table.append("caption").text("Genes with a link between methylation and expression").style("position", "absolute").style("width", "1px").style("height", "1px").style("overflow", "hidden").style("clip", "rect(0 0 0 0)").style("white-space", "nowrap");
    return table;
  }
};
var regionText = (d) => `${d.chr}:${(d.start + 1).toLocaleString()}-${d.stop.toLocaleString()}`;
var partText = (genePart) => genePart.charAt(0).toUpperCase() + genePart.slice(1);
var signed = (v) => {
  const t = Math.abs(v).toFixed(2);
  return Number(t) == 0 ? t : (v > 0 ? "+" : "\u2212") + t;
};
function fileTimeStamp(d = /* @__PURE__ */ new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${fileDateStamp(d)}_${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}`;
}

// plots/methylationLinks/LinkParts.ts
var directions = ["negative", "positive"];
var barWidth = 160;
function renderLinkParts(opts) {
  const { holder, parts } = opts;
  holder.selectAll("*").remove();
  const pressed = parts.counts.find((c) => c.part == opts.pressed)?.part || "";
  const columns = directions.filter((d) => parts.counts.some((c) => c[d]));
  const max = Math.max(1, ...parts.counts.flatMap((c) => columns.map((d) => c[d])));
  const table = holder.append("table").attr("data-testid", "sjpp-methylationLinks-parts").style("border-collapse", "collapse").style("margin-block", "5px");
  table.append("caption").style("text-align", "start").style("font-weight", "bold").style("padding-block-end", "3px").text("Links by where their region lies for the gene");
  const head = table.append("thead").append("tr");
  const columnHead = (text) => head.append("th").attr("scope", "col").style("text-align", "start").style("padding", "2px 10px").text(text);
  columnHead("Region");
  for (const d of columns) columnHead(partText(d));
  const body = table.append("tbody");
  for (const c of parts.counts) {
    const tr = body.append("tr");
    const isPressed = c.part == pressed;
    const button = tr.append("th").attr("scope", "row").style("text-align", "start").style("font-weight", "normal").append("button").attr("type", "button").attr("class", "sja_menuoption").attr("aria-pressed", String(isPressed)).style("margin", "1px 0").style("padding", "3px 8px").style("border", `2px solid ${isPressed ? "currentColor" : "transparent"}`).style("font-weight", isPressed ? "bold" : "normal").text(partText(c.part)).on("click", () => opts.onPress(isPressed ? "" : c.part));
    if (opts.focus == c.part) button.node().focus();
    for (const d of columns) {
      const td = tr.append("td").style("padding", "2px 10px").style("white-space", "nowrap");
      td.append("span").attr("aria-hidden", "true").style("display", "inline-block").style("box-sizing", "border-box").style("inline-size", `${Math.round(c[d] / max * barWidth)}px`).style("block-size", "10px").style("margin-inline-end", "6px").style("vertical-align", "middle").style("background", parts.colors[d]).style("border", c[d] ? `1px solid ${parts.colors[d]}` : "none").style("border-radius", "0 3px 3px 0");
      td.append("span").text(c[d].toLocaleString());
    }
  }
  holder.append("p").attr("role", "status").style("margin-block", "3px 10px").text(
    pressed ? `The plot and the gene table have only the ${opts.shown.toLocaleString()} links whose region is at: ${pressed}, of ${parts.links.toLocaleString()}. Press it again for all of them.` : "Press a region for only its links, in the plot and the gene table."
  );
  return pressed;
}

// plots/methylationLinks/LinkScatter.ts
var size = { width: 420, height: 300, left: 60, right: 15, top: 10, bottom: 45 };
var dotRadius = 3;
var mToBeta = (m) => 1 / (1 + 2 ** -m);
function spearman(x, y) {
  const [a, b] = [ranks(x), ranks(y)];
  const mean = (a.length + 1) / 2;
  let ab = 0, aa = 0, bb = 0;
  for (let i = 0; i < a.length; i++) {
    ab += (a[i] - mean) * (b[i] - mean);
    aa += (a[i] - mean) ** 2;
    bb += (b[i] - mean) ** 2;
  }
  return ab / Math.sqrt(aa * bb);
}
function ranks(v) {
  const order = v.map((_, i) => i).sort((a, b) => v[a] - v[b]);
  const r = new Array(v.length);
  for (let i = 0; i < order.length; ) {
    let j = i;
    while (j + 1 < order.length && v[order[j + 1]] == v[order[i]]) j++;
    for (let t = i; t <= j; t++) r[order[t]] = (i + j) / 2 + 1;
    i = j + 1;
  }
  return r;
}
async function renderLinkScatter(opts) {
  const { holder, app, link, sides } = opts;
  holder.selectAll("*").remove();
  const header = holder.append("div").style("display", "flex").style("align-items", "center").style("gap", "10px");
  const heading = header.append("h3").attr("tabindex", -1).style("margin", "0").style("font-size", "1em").text(`${link.gene} expression against the methylation of ${regionText(link)}`);
  const button = (text, onClick) => header.append("button").attr("type", "button").attr("class", "sja_menuoption").style("margin", "0").style("padding", "3px").text(text).on("click", onClick);
  if (opts.onOpenChart) button("Open as a sample scatter", opts.onOpenChart);
  button("Close", opts.onClose);
  const status = holder.append("p").attr("role", "status").style("margin-block", "5px").text("Loading...");
  let dots, methylationIsBeta;
  try {
    const vocabApi = app.vocabApi;
    const x = await fillTermWrapper(
      { term: makeDNAMethRegionTerm(link, vocabApi, {}), q: { mode: "continuous" } },
      vocabApi
    );
    const y = await fillTermWrapper(
      { term: { type: "geneExpression", gene: link.gene, name: link.gene }, q: { mode: "continuous" } },
      vocabApi
    );
    methylationIsBeta = /beta/i.test(x.term.unit || "");
    const perSide = await Promise.all(
      sides.map(async (side, i) => {
        const data = await vocabApi.getScatterData(
          { coordTWs: [x, y], filter: getNormalRoot(side.filter), filter0: side.filter0 },
          opts.signal
        );
        if (!data || data.error || !data.result) throw new Error(data?.error || "No data received");
        return Object.values(data.result).flatMap(
          (r) => (r.samples || []).map((s) => ({ x: s.x, y: s.y, sample: s.sample, side: i }))
        );
      })
    );
    dots = perSide.flat().filter((d) => Number.isFinite(d.x) && Number.isFinite(d.y));
  } catch (e) {
    if (opts.signal?.aborted) return;
    status.text(`The values of this link could not be read: ${e?.message || e}`);
    return;
  }
  if (!dots.length) {
    status.text("No sample has both the methylation of the region and the expression of the gene.");
    return;
  }
  const unit = app.vocabApi.termdbConfig?.queries?.geneExpression?.unit || "value";
  const logged = !/log/i.test(unit) && dots.every((d) => d.y >= 0);
  for (const d of dots) {
    if (!methylationIsBeta) d.x = mToBeta(d.x);
    if (logged) d.y = Math.log2(d.y + 1);
  }
  const rho = spearman(
    dots.map((d) => d.x),
    dots.map((d) => d.y)
  );
  status.text(
    `${dots.length.toLocaleString()} samples with both values` + (Number.isFinite(rho) ? `. Rank correlation ${signed(rho)}, without the adjustments of a scan.` : ".")
  );
  if (sides.length > 1) {
    const legend = holder.append("div").style("display", "flex").style("gap", "15px").style("margin-block", "5px");
    for (const [i, side] of sides.entries()) {
      const item = legend.append("span");
      item.append("span").attr("aria-hidden", "true").style("display", "inline-block").style("inline-size", "10px").style("block-size", "10px").style("border-radius", "50%").style("margin-inline-end", "5px").style("background", side.color);
      item.append("span").text(`${side.name} (${dots.filter((d) => d.side == i).length})`);
    }
  }
  const plotWidth = size.width - size.left - size.right;
  const plotHeight = size.height - size.top - size.bottom;
  const yLabel = logged ? `${link.gene} expression, log2(${unit} + 1)` : `${link.gene} expression`;
  const svg = holder.append("svg").attr("data-testid", "sjpp-methylationLinks-scatter").attr("width", size.width).attr("height", size.height).attr(
    "aria-label",
    `${yLabel} against the methylation of the region, one point per sample, ${dots.length} samples` + (Number.isFinite(rho) ? `, rank correlation ${signed(rho)}` : "")
  );
  const g = svg.append("g").attr("transform", `translate(${size.left},${size.top})`);
  const xScale = linear().domain([0, 1]).range([0, plotWidth]);
  const yExtent = [Math.min(0, ...dots.map((d) => d.y)), Math.max(...dots.map((d) => d.y))];
  const yScale = linear().domain(yExtent).nice().range([plotHeight, 0]);
  g.append("g").attr("transform", `translate(0,${plotHeight})`).call(axisBottom(xScale).ticks(5));
  g.append("g").call(axisLeft(yScale).ticks(5));
  const label = (text) => svg.append("text").attr("text-anchor", "middle").attr("font-size", "12px").text(text);
  label("Methylation of the region (fraction)").attr("x", size.left + plotWidth / 2).attr("y", size.height - 8);
  label(yLabel).attr("transform", "rotate(-90)").attr("x", -(size.top + plotHeight / 2)).attr("y", 14);
  g.append("g").selectAll("circle").data(dots).enter().append("circle").attr("cx", (d) => xScale(d.x)).attr("cy", (d) => yScale(d.y)).attr("r", dotRadius).attr("fill", (d) => sides[d.side].color).attr("fill-opacity", 0.6).append("title").text(
    (d) => (d.sample ? `${d.sample}: ` : "") + `methylation ${d.x.toFixed(2)}, expression ${d.y.toFixed(2)}` + (sides.length > 1 ? `, ${sides[d.side].name}` : "")
  );
  if (opts.focus) heading.node().focus();
  return svg;
}

// plots/methylationLinks/MethylationLinks.ts
var subsetView = "subset";
var subsetSides = ["other samples", "the subset"];
var defaultSettings = {
  showTable: false,
  view: "known",
  direction: "both",
  colorBy: "direction",
  genePart: "",
  plotWidth: manhattanLayoutDefaults.plotWidth,
  plotHeight: manhattanLayoutDefaults.plotHeight,
  // a wider dot than GRIN2's: there are about a thousand links, not tens of thousands of genes
  dotRadius: 3,
  geneNames: 10
};
var sampleColor = "#2166ac";
var groupSampleColors = ["#2166ac", "#d6604d"];
var layout = { ...manhattanLayoutDefaults, showDownload: false };
function viewInput(layers, groups, subsets) {
  return {
    label: "Links",
    type: "radio",
    chartType: "methylationLinks",
    settingsKey: "view",
    title: groups ? "What a region's methylation is linked to" : "The links found in all samples, those that a new scan finds in the samples of the cohort, or those that only a few of all samples carry",
    options: [
      ...groups ? [] : [{ label: "Known links", value: "known" }],
      ...Object.entries(layers).map(([value, label]) => ({ label: groups ? label : `New scan: ${label}`, value })),
      ...subsets && !groups ? [{ label: "Links in a few samples", value: subsetView }] : []
    ]
  };
}
var directionInput = {
  label: "Direction",
  type: "radio",
  chartType: "methylationLinks",
  settingsKey: "direction",
  title: "Negative links: the more methylated the region, the lower the gene expression. Positive links: the more methylated, the higher",
  options: [
    { label: "Both", value: "both" },
    { label: "Negative", value: "negative" },
    { label: "Positive", value: "positive" }
  ],
  getDisplayStyle: (plot) => plot.settings.methylationLinks.view == subsetView && !plot.groups ? "none" : "table-row"
};
var colorByInput = {
  label: "Color by",
  type: "radio",
  chartType: "methylationLinks",
  settingsKey: "colorBy",
  title: "Direction: negative and positive links in two colors, and links of one direction by whether their region is on a regulatory element. Region: by where the region lies for its gene, with the number of links of each",
  options: [
    { label: "Direction", value: "direction" },
    { label: "Region", value: "genePart" }
  ],
  getDisplayStyle: (plot) => plot.groups || plot.settings.methylationLinks.view == subsetView ? "none" : "table-row"
};
var controlInputs = [
  {
    label: "Plot width",
    type: "number",
    chartType: "methylationLinks",
    settingsKey: "plotWidth",
    title: "Width of the plot, in pixels",
    min: 500,
    max: 3e3,
    step: 50
  },
  {
    label: "Plot height",
    type: "number",
    chartType: "methylationLinks",
    settingsKey: "plotHeight",
    title: "Height of the plot, in pixels",
    min: 150,
    max: 2e3,
    step: 50
  },
  {
    label: "Point size",
    type: "number",
    chartType: "methylationLinks",
    settingsKey: "dotRadius",
    title: "Radius of a point, in pixels",
    min: 1,
    max: 10,
    step: 1
  },
  {
    label: "Gene names",
    type: "number",
    chartType: "methylationLinks",
    settingsKey: "geneNames",
    title: "How many genes have their name on the plot: those with the strongest link. A name that would cover another is left out.",
    min: 0,
    max: 50,
    step: 1
  }
];
var title = "Methylation and expression links";
var MethylationLinks = class _MethylationLinks extends PlotBase {
  constructor(opts, api) {
    super(opts, api);
    this.type = _MethylationLinks.type;
    /** the menu of a gene picked in the table; a dot's hover and click menus are the Manhattan plot's own */
    this.tip = new Menu({ padding: "" });
    /** the genes of the links, and what the plot that is drawn was asked with: its size and the cohort filter */
    this.genes = [];
    /** of the links that are drawn: what a region is linked to, in words, and the names of the two groups, if any */
    this.linkedTo = "gene expression";
    /** the links are those that a few samples carry */
    this.subset = false;
    /** the link whose scatter is drawn, with its samples, whether its drawing finished, and whether a person has just
     * opened it */
    this.drawnLink = "";
    this.linkFinished = false;
    this.focusLink = false;
    const holder = opts.holder.append("div").attr("data-testid", "sjpp-methylationLinks").style("padding", "10px");
    holder.style("display", "flex").style("align-items", "flex-start");
    const controls = holder.append("div");
    const main = holder.append("div").style("flex", "1 1 0").style("min-inline-size", "0");
    this.dom = {
      header: opts.header,
      controls,
      intro: main.append("p").style("max-inline-size", "60em").style("white-space", "normal").style("margin-block", "0 10px"),
      /* What the cohort filter does to the links, or why they cannot be shown. A status, in the page from the
      start, so that a screen reader says it when the filter changes. */
      cohort: main.append("p").attr("role", "status").attr("data-testid", "sjpp-methylationLinks-cohort").style("max-inline-size", "60em").style("white-space", "normal").style("margin-block", "0 10px").style("font-weight", "bold"),
      actions: main.append("div").style("padding", "5px 0")
    };
    const about = main.insert("details", () => this.dom.actions.node()).style("max-inline-size", "60em");
    about.style("white-space", "normal").style("margin-block", "0 10px");
    about.append("summary").style("cursor", "pointer").text("How the links are found, and what the score is");
    this.dom.about = about;
    this.dom.aboutList = about.append("dl").attr("data-testid", "sjpp-methylationLinks-about");
    const row = main.append("div").style("display", "flex").style("flex-wrap", "wrap").style("gap", "20px");
    this.dom.parts = main.insert("div", () => row.node()).style("white-space", "normal");
    this.dom.plot = row.append("div");
    this.dom.table = row.append("div").style("flex", "1 1 400px").style("min-inline-size", "0").style("white-space", "normal");
    this.dom.link = main.append("div").style("white-space", "normal").style("margin-block-start", "15px");
  }
  static {
    this.type = "methylationLinks";
  }
  renderAbout(shown, groups) {
    const entries = aboutLinks({
      shown,
      groups,
      linkedTo: this.linkedTo,
      ...this.about,
      canScan: Object.keys(this.layers).length > 0,
      hasSubsets: this.subsets
    });
    this.dom.aboutList.selectAll("*").remove();
    for (const e of entries) {
      this.dom.aboutList.append("dt").style("font-weight", "bold").style("margin-block-start", "8px").text(e.term);
      const dd = this.dom.aboutList.append("dd").style("margin-inline-start", "0");
      if (e.formula) dd.append("div").style("margin-block", "4px").style("font-style", "italic").text(e.formula);
      dd.append("span").text(e.text);
    }
  }
  /** the dataset's layers to scan for, by key, each with its name: none where it cannot scan again */
  get layers() {
    return this.app.vocabApi.termdbConfig?.queries?.dnaMethylation?.linkScanLayers || {};
  }
  /** what the dataset says of its links: how they were found, what their correlations are adjusted for, whether
   * they are of both directions and have where their region lies for the gene */
  get about() {
    return this.app.vocabApi.termdbConfig?.queries?.dnaMethylation?.linkAbout || {};
  }
  /** whether the dataset has links that a few samples carry */
  get subsets() {
    return !!this.app.vocabApi.termdbConfig?.queries?.dnaMethylation?.linkSubsets;
  }
  /** what the links are of: 'known', 'subset', or the key of a layer that is scanned */
  view() {
    return this.state.config.settings.methylationLinks.view;
  }
  async init(appState) {
    const groups = !!appState.plots.find((p) => p.id === this.id)?.groups;
    const hasViews = Object.keys(this.layers).length > 0 || this.subsets;
    this.components.controls = await controlsInit({
      app: this.app,
      id: this.id,
      holder: this.dom.controls,
      inputs: [
        ...hasViews ? [viewInput(this.layers, groups, this.subsets)] : [],
        /* a scan finds links of either direction; the known links have a choice only when they are of both, and the
        control is hidden for them otherwise */
        ...this.about.directions ? [directionInput] : Object.keys(this.layers).length ? [
          {
            ...directionInput,
            getDisplayStyle: (plot) => plot.settings.methylationLinks.view == "known" ? "none" : directionInput.getDisplayStyle(plot)
          }
        ] : [],
        ...this.about.geneParts ? [colorByInput] : [],
        ...controlInputs
      ]
    });
    this.components.controls.on("downloadClick.methylationLinks", () => {
      const svg = this.dom.plot.select("svg").node();
      if (svg) downloadManhattanSvg(svg, `methylation_expression_links_${fileTimeStamp()}`);
    });
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) throw new Error(`No plot with id='${this.id}' found`);
    return { config, termfilter: getCombinedTermFilter(appState, config.filter) };
  }
  async main() {
    if (this.dom.header) this.dom.header.text(title);
    const s = this.state.config.settings.methylationLinks;
    const { filter, filter0 } = this.state.termfilter;
    const request = JSON.stringify([
      s.plotWidth,
      s.plotHeight,
      s.dotRadius,
      s.geneNames,
      s.direction,
      s.colorBy,
      s.genePart,
      filter,
      filter0,
      this.view()
    ]);
    if (request != this.drawnRequest) {
      await this.requestPlot(s);
      this.drawnRequest = request;
    }
    await this.renderLink();
    if (!this.genes.length) return;
    this.renderActions(s.showTable);
    this.renderTable(s.showTable, s.plotHeight);
  }
  async requestPlot(s) {
    const { genome, dslabel } = this.app.vocabApi.vocab;
    const { filter, filter0 } = this.state.termfilter;
    const groups = this.state.config.groups;
    const view = this.view();
    const scanned = !!groups || view != "known" && view != subsetView;
    const asked = this.about.directions || scanned ? s.direction : "negative";
    const direction = asked == "both" ? {} : { direction: asked };
    const part = s.genePart ? { genePart: s.genePart } : {};
    const what = groups ? { groups, layer: view, ...direction, ...part } : view == subsetView ? { mode: "subset" } : {
      ...{ filter: getNormalRoot(filter), filter0, ...direction, ...part },
      ...s.colorBy == "genePart" && this.about.geneParts ? { colorBy: "genePart" } : {},
      ...view == "known" ? {} : { mode: "scan", layer: view }
    };
    const data = await dofetch3("termdb/methylationLinks", {
      signal: this.api?.getAbortSignal(),
      body: {
        genome,
        dslabel,
        plotWidth: s.plotWidth,
        plotHeight: s.plotHeight,
        pngDotRadius: s.dotRadius,
        devicePixelRatio: window.devicePixelRatio,
        ...what
      }
    });
    this.manhattan?.destroy();
    this.manhattan = void 0;
    this.dom.plot.selectAll("*").remove();
    this.geneTable?.remove();
    this.geneTable = void 0;
    this.tableHeight = void 0;
    const failed = "error" in data;
    for (const part2 of [this.dom.intro, this.dom.about, this.dom.actions]) part2.style("display", failed ? "none" : "");
    this.dom.parts.style("display", !failed && data.parts ? "" : "none");
    if (failed) {
      this.genes = [];
      this.dom.cohort.text(data.error);
      return;
    }
    const links = data.plotData.points;
    this.genes = groupByGene(links);
    this.linkedTo = (this.layers[data.scan?.layer || ""] || "Gene expression").toLowerCase();
    const filtered = !!(getNormalRoot(filter).lst.length || filter0);
    this.subset = !groups && view == subsetView;
    this.groupNames = this.subset ? subsetSides : data.scan?.groups?.map((g) => g.name);
    this.featureClass = data.scan?.featureClass;
    this.dom.cohort.text(
      this.subset ? subsetText(this.linkedTo, filtered) : data.scan ? scanText(data.scan, links, this.linkedTo, data.parts?.links) : cohortText(data.cohort, data.parts?.links ?? links.length, filtered)
    );
    if (data.parts) {
      renderLinkParts({
        holder: this.dom.parts,
        parts: data.parts,
        pressed: s.genePart,
        shown: links.length,
        // the button that was pressed is drawn again: it keeps the focus of a press from the keyboard
        focus: this.partPressed,
        onPress: (genePart) => {
          this.partPressed = genePart || s.genePart;
          this.app.dispatch({
            type: "plot_edit",
            id: this.id,
            config: { settings: { methylationLinks: { genePart } } }
          });
        }
      });
      this.partPressed = void 0;
    }
    this.renderAbout(this.subset ? "subset" : data.scan ? "scan" : "known", !!groups);
    const below = links.filter((l) => l.score < 0).length;
    const click = "Click a point, or a gene in the gene table, for the methylation and expression of each sample.";
    if (this.subset) {
      this.dom.intro.text(
        `${links.length.toLocaleString()} regions whose methylation is apart in a few samples, for ${this.genes.length.toLocaleString()} genes: in those samples the ${this.linkedTo} nearby is apart too, the other way. A correlation across all samples is weak for such a link. The higher a point, the further the ${this.linkedTo} of the few samples is from that of the others. ${click}`
      );
      this.renderPlot(data, links, s);
      return;
    }
    this.dom.intro.text(
      `${links.length.toLocaleString()} regions whose methylation follows ${this.linkedTo} nearby across samples, for ${this.genes.length.toLocaleString()} genes: ${directionText(links, this.linkedTo)} The higher a point, the stronger its link and the larger the methylation difference. ` + // nothing to explain when no link is under the line, as in most cohorts smaller than the scan's
      (below ? `${below} ${below == 1 ? "link is" : "links are"} under the zero line: the correlation holds only with the scan's adjustments, and the unadjusted methylation difference is the other way. ` : "") + click
    );
    this.renderPlot(data, links, s);
  }
  /* The buttons over the plot, in the style of the volcano's. The button is made once and only its text changes, so
  that it keeps the focus when it is pressed from the keyboard. */
  renderActions(showTable) {
    if (!this.dom.tableButton) {
      this.dom.geneCount = this.dom.actions.append("span").style("font-weight", "bold");
      this.dom.tableButton = this.dom.actions.append("button").attr("type", "button").attr("class", "sja_menuoption").style("margin", "3px").style("padding", "3px").on(
        "click",
        () => this.app.dispatch({
          type: "plot_edit",
          id: this.id,
          config: {
            settings: { methylationLinks: { showTable: !this.state.config.settings.methylationLinks.showTable } }
          }
        })
      );
    }
    this.dom.geneCount.text(`${this.genes.length.toLocaleString()} genes with a link:`);
    this.dom.tableButton.text(showTable ? "Hide gene table" : "Show gene table");
  }
  renderPlot(data, links, s) {
    const colorOf = (ccre) => links.find((l) => !!l.ccre == ccre)?.color;
    const colorOfSign = (positive) => links.find((l) => l.rho > 0 == positive)?.color;
    const bothDirections = !this.groupNames && links.some((l) => l.rho > 0) && links.some((l) => l.rho < 0);
    const byPart = s.colorBy == "genePart" && !this.groupNames && links.some((l) => l.genePart);
    const colorIn = (group) => links.find((l) => l.higherIn == group)?.color;
    const [first, second] = this.groupNames || [];
    const div = this.dom.plot;
    div.selectAll("*").remove();
    const size2 = { plotWidth: s.plotWidth, plotHeight: s.plotHeight, pngDotRadius: s.dotRadius };
    const legend = (this.groupNames ? [
      { label: `Higher in ${second}`, color: colorIn("second") },
      { label: `Higher in ${first}`, color: colorIn("first") },
      { label: "No group difference", color: colorIn(void 0) }
    ] : byPart ? partLegend(links) : bothDirections ? [
      { label: "Negative link", color: colorOfSign(false) },
      { label: "Positive link", color: colorOfSign(true) }
    ] : [
      { label: "On a regulatory element", color: colorOf(true) },
      { label: "Other region", color: colorOf(false) }
    ]).filter((l) => !!l.color);
    const legendItemWidth = Math.max(...legend.map((l) => l.label.length)) * 7.5 + 30;
    this.manhattan = plotManhattan(div, data, { ...layout, ...size2, legendItemWidth }, this.app, {
      /* The legend is drawn from the right edge: a long one, as of four places, would reach the title, which
      the chart's header also has. About 8 px a letter of the title. */
      title: legend.length * legendItemWidth + title.length * 8 > s.plotWidth ? "" : title,
      yAxisLabel: "Link score",
      itemNoun: "link",
      legend,
      renderSingleHoverTooltip: (d, container) => linkInfo(d, container, this.groupNames),
      buildMultiHitTableData: (dots) => ({
        columns: [{ label: "Gene" }, { label: "Region" }, { label: "Correlation" }, { label: "Score" }],
        rows: dots.map((d) => [
          { value: d.gene },
          { value: regionText(d) },
          { value: signed(d.rho) },
          { value: signed(d.score) }
        ])
      }),
      getActions: (d) => this.getActions(d),
      getRowKey: (d) => linkKey(d),
      labels: geneNameLabels(this.genes, s.geneNames)
    });
    this.dom.svg = div.select("svg");
    this.dom.svg.attr(
      "aria-label",
      `${title}: ${links.length} links for ${this.genes.length} genes along the genome, by score. The gene table lists them.`
    );
  }
  /* One row per gene, by its strongest link, when the table is shown. A gene opens the menu that a click on its
  strongest link's point opens. */
  renderTable(show, plotHeight) {
    const drawn = show ? plotHeight : void 0;
    if (drawn == this.tableHeight) return;
    this.tableHeight = drawn;
    this.geneTable?.remove();
    this.geneTable = void 0;
    if (!show) return;
    this.geneTable = new LinksGeneTable({
      holder: this.dom.table,
      genes: this.genes,
      linkedTo: this.linkedTo,
      groups: this.groupNames,
      featureClass: this.featureClass,
      scoreIs: this.subset ? subsetScoreIs(this.linkedTo) : void 0,
      // down to the plot's axis label
      maxHeight: `${plotHeight + 100}px`,
      onGene: (geneIdx, button) => {
        const link = this.genes[geneIdx].links[0];
        const box = button.getBoundingClientRect();
        openActionMenu({
          menu: this.tip,
          // under the button, also when it is pressed from the keyboard, which has no pointer position
          event: { clientX: box.left, clientY: box.bottom },
          actions: this.getActions(link),
          renderInfo: (container) => linkInfo(link, container, this.groupNames)
        });
      }
    });
  }
  /* What a link offers. The first two are the link itself: the region with the samples in order of the gene's
  expression, and the two values of each sample against each other. */
  getActions(d) {
    const region = { chr: d.chr, start: d.start, stop: d.stop };
    return [
      {
        label: `Methylation at the region, by ${d.gene} expression`,
        onClick: () => launchMethylationBrowser(this.app, { ...region, gene: d.gene })
      },
      /* the scatter is of the gene's expression: not offered for a link to another feature, such as a start site,
      which the scatter does not show yet */
      ...d.feature ? [] : [
        {
          label: "Methylation against expression",
          onClick: () => {
            const link = { ...region, gene: d.gene, isAtomic: true };
            this.focusLink = true;
            this.app.dispatch({ type: "plot_edit", id: this.id, config: { link } });
          }
        }
      ],
      {
        label: `Methylation track of ${d.gene}`,
        onClick: () => launchMethylationBrowser(this.app, { gene: d.gene })
      },
      /* not offered for links of two groups for now: the samples of either group are an "or" of two filter lists,
      which not every dataset can filter by yet (MMRF cannot); launchSurvival() handles the groups for when it can */
      ...this.state.config.groups ? [] : [{ label: "Survival by methylation of the region", onClick: () => this.launchSurvival(region) }]
    ];
  }
  /* The scatter of the link of config.link, under the plot: drawn again for another link or other samples. With two
  groups, the samples of each in its color; otherwise those of the cohort. */
  async renderLink() {
    const link = this.state.config.link;
    const { filter, filter0 } = this.state.termfilter;
    const groups = this.state.config.groups;
    const sides = groups ? groups.map((g, i) => ({ ...g, color: groupSampleColors[i] })) : [{ color: sampleColor, filter, filter0 }];
    const drawn = link ? JSON.stringify([link, sides]) : "";
    if (drawn == this.drawnLink && (!link || this.linkFinished)) return;
    this.drawnLink = drawn;
    this.linkFinished = false;
    this.dom.link.selectAll("*").remove();
    this.dom.linkSvg = void 0;
    if (!link) return;
    const focus = this.focusLink;
    this.focusLink = false;
    const signal = this.api?.getAbortSignal();
    this.dom.linkSvg = await renderLinkScatter({
      holder: this.dom.link,
      app: this.app,
      link,
      sides,
      focus,
      signal,
      /* not offered for two groups for now, as survival in getActions(): the samples of either group are an "or" of
      two filter lists, which not every dataset can filter by yet */
      onOpenChart: groups ? void 0 : () => this.openSampleScatter(link),
      onClose: () => this.app.dispatch({ type: "plot_edit", id: this.id, config: { link: null } })
    });
    this.linkFinished = !signal?.aborted;
  }
  /** The portal's sample scatter of a link's two values, as the dataset stores them: of the samples of the two
   * groups, when the links are of two groups */
  openSampleScatter(link) {
    const groups = this.state.config.groups;
    const region = { chr: link.chr, start: link.start, stop: link.stop };
    this.app.dispatch({
      type: "plot_create",
      config: {
        ...groups ? { filter: eitherGroup(groups) } : {},
        chartType: "summary",
        childType: "sampleScatter",
        term: { q: { mode: "continuous" }, term: makeDNAMethRegionTerm(region, this.app.vocabApi, {}) },
        term2: { q: { mode: "continuous" }, term: { type: "geneExpression", gene: link.gene, name: link.gene } }
      }
    });
  }
  /** A survival plot of the samples with the region's methylation over the median against those under it: the
   * samples of the two groups, when the links are of two groups. A dataset with several survival terms asks which,
   * under the chart's buttons. */
  async launchSurvival(region) {
    const groups = this.state.config.groups;
    const term2 = {
      term: makeDNAMethRegionTerm(region, this.app.vocabApi, {}),
      q: { mode: "discrete", type: "custom-bin", preferredBins: "median" }
    };
    const config = { chartType: "survival", term2 };
    if (groups) {
      config.filter = eitherGroup(groups);
      await fillQWithMedianBin(term2, this.app.vocabApi, getCombinedTermFilter(this.app.getState(), config.filter));
    }
    const { termdbConfig, activeCohort } = this.app.getState();
    const lone = getLoneTermByType(termdbConfig, activeCohort)?.survival;
    if (lone) {
      await this.app.dispatch({ type: "plot_create", config: { ...config, term: { term: structuredClone(lone) } } });
      return;
    }
    this.tip.clear().showunder(this.dom.tableButton.node());
    const termdb = await import("./app-F6PQ6KYQ.js");
    termdb.appInit({
      vocabApi: this.app.vocabApi,
      holder: this.tip.d.append("div"),
      state: { nav: { header_mode: "search_only" }, tree: { usecase: { target: "survival", detail: "term" } } },
      tree: {
        click_term: (term) => {
          this.tip.hide();
          this.app.dispatch({ type: "plot_create", config: { ...config, term: term.term ? term : { term } } });
        }
      }
    });
  }
  /** remove what is in <body>: the menu of a gene, the plot's menus, and the table's own popups */
  destroy() {
    this.tip.destroy();
    this.manhattan?.destroy();
    this.geneTable?.remove();
  }
  getChartImages() {
    const images = this.dom.svg && !this.dom.svg.empty() ? [{ name: title, svg: this.dom.svg }] : [];
    const link = this.state.config.link;
    if (link && this.dom.linkSvg)
      images.push({ name: `${link.gene} ${regionText(link)}`, svg: this.dom.linkSvg });
    return images;
  }
};
var componentInit = getCompInit(MethylationLinks);
function getPlotConfig(opts, app) {
  const config = copyMerge({ hidePlotFilter: true, settings: { methylationLinks: { ...defaultSettings } } }, opts);
  const layers = Object.keys(app.vocabApi.termdbConfig?.queries?.dnaMethylation?.linkScanLayers || {});
  const settings = config.settings.methylationLinks;
  if (config.groups && !layers.includes(settings.view)) settings.view = layers[0];
  return config;
}
function aboutLinks(o) {
  const mark = (term, view) => o.shown == view ? `${term} (shown)` : term;
  const entries = [
    {
      term: "A link",
      text: "A region of neighboring CpGs whose methylation differs between samples, with a gene nearby: across the " + (o.directions ? `samples, the two go together. In a negative link, the more methylated the region, the lower the ${o.linkedTo}. In a positive link, the more methylated, the higher. ` : `samples, the more methylated the region, the lower the ${o.linkedTo}. `) + `It is a correlation in these samples. It does not show that the methylation sets the ${o.linkedTo}` + (o.directions ? ", or the other way round." : ".")
    }
  ];
  if (o.geneParts) {
    entries.push({
      term: "Region is in",
      text: "Where a link's region lies for its gene: at the promoter, at another of the gene's start sites, in the gene body, or outside the gene. A region in the body of one gene is outside another. The gene table has it as a column, to sort and filter by."
    });
  }
  if (!o.groups) {
    entries.push({
      term: mark("Known links", "known"),
      text: (o.method || "Found once in all samples of the dataset, outside the portal.") + " They are the same on every visit. " + (o.covariates ? "With a cohort filter, each is tested again in the cohort's samples, and is kept when its correlation is still below zero at P < 0.05 over the number of links. Its numbers are then those of the cohort." : "They are not tested again in a cohort.")
    });
  }
  if (o.canScan) {
    entries.push({
      term: mark("New scan", "scan"),
      text: (o.groups ? "Run for this chart in the samples of both groups" : "Run when asked for, in the samples of the cohort, or in all samples without a cohort filter") + ": each region of variable methylation against the genes nearby, with the same correlation. The links of each direction are the pairs with the strongest correlations of that sign, down to where the share expected by chance reaches the false-discovery rate shown above the plot. That share is estimated from pairs that cannot be links: a region with a gene on another chromosome. " + (o.groups ? `Each link also gets the difference between the groups, of its methylation and of the ${o.linkedTo}.` : "A scan asks what is linked in these samples, and can find links that are not among the known ones. The known links ask which links of all samples still hold in them.")
    });
  }
  if (o.hasSubsets && !o.groups) {
    entries.push({
      term: mark("Links in a few samples", "subset"),
      text: `Links that a correlation across all samples is weak for: in a few samples the region's methylation is apart from that of the others, and the ${o.linkedTo} too, the other way. Found once in all samples, outside the portal, and not tested in a cohort.`
    });
  }
  if (o.shown == "subset") return [...entries, { term: "Score", text: `${subsetScoreIs(o.linkedTo)}.` }];
  return [
    ...entries,
    {
      term: "Correlation",
      text: `Rank (Spearman) correlation of the region's methylation with the ${o.linkedTo}, from -1 to 1, after taking out what ${o.covariates?.length ? `these explain: ${o.covariates.join("; ")}` : "the covariates of the scan explain"}, and the methylation of the wider domain around the region. ` + (o.directions ? "Below zero for a negative link, above zero for a positive one." : "A link has it below zero.")
    },
    {
      term: "Methylation difference",
      text: `Mean methylation of the region in the fifth of the samples with the lowest ${o.linkedTo}, minus that in the fifth with the highest. A fraction of methylated reads: 0.40 is 40 points out of 100. It is not adjusted for anything.` + (o.directions ? " Above zero for most negative links, below zero for most positive ones." : "")
    },
    {
      term: "Score",
      // on a line of its own, over the text
      formula: "Score = \u2212correlation \xD7 methylation difference",
      text: "A correlation of \u22120.75 with a methylation difference of 0.55 gives a score of 0.41. " + (o.directions ? "So does a positive link with a correlation of 0.75 and a difference of \u22120.55. " : "") + "Its unit is that of the methylation difference, scaled down by how tight the correlation is, so that a score is at most the size of the difference. It ranks links that are all called already: a link is high when its correlation is tight and its difference is large. It is not a P value."
    }
  ];
}
function directionText(links, linkedTo) {
  const positive = links.filter((l) => l.rho > 0).length;
  const negative = links.length - positive;
  if (!positive) return `the lower the ${linkedTo}, the more methylated the region.`;
  if (!negative) return `the higher the ${linkedTo}, the more methylated the region.`;
  return `${negative.toLocaleString()} negative links, where the lower the ${linkedTo}, the more methylated the region, and ${positive.toLocaleString()} positive links, where the higher the ${linkedTo}, the more methylated.`;
}
function partLegend(links) {
  const parts = /* @__PURE__ */ new Map();
  for (const l of links) {
    const label = l.genePart ? partText(l.genePart) : "Other";
    if (!parts.has(label)) parts.set(label, { label, color: l.color, n: 0 });
    parts.get(label).n++;
  }
  return [...parts.values()].sort((a, b) => Number(a.label == "Other") - Number(b.label == "Other") || a.label.localeCompare(b.label)).map((p) => ({ label: `${p.label} (${p.n.toLocaleString()})`, color: p.color }));
}
function cohortText(cohort, holding, filtered) {
  if (cohort) {
    return `Cohort: ${cohort.samples} of the ${cohort.scanned} samples that the links were found in. ${holding.toLocaleString()} of the ${cohort.links.toLocaleString()} links hold in the cohort, and are shown with their values in it.`;
  }
  return filtered ? "The links are those of all samples: this dataset cannot test them in a cohort." : "";
}
function groupByGene(links) {
  const byGene = /* @__PURE__ */ new Map();
  for (const l of links) {
    if (!byGene.has(l.gene)) byGene.set(l.gene, []);
    byGene.get(l.gene).push(l);
  }
  const genes = [...byGene].map(([gene, links2]) => ({ gene, links: links2.sort((a, b) => b.score - a.score) }));
  return genes.sort((a, b) => b.links[0].score - a.links[0].score);
}
var geneNameLabels = (genes, n) => genes.slice(0, n).map((g) => ({ point: g.links[0], text: g.gene }));
function scanText(scan, links, linkedTo, all = links.length) {
  const found = `${all.toLocaleString()} links to ${linkedTo}, at a false-discovery rate of ${Math.round(scan.fdr * 100)}% (${scan.pairs.toLocaleString()} pairs tested)` + (scan.screenReached ? "; every pair with P < 0.001 is one, and weaker pairs might be links too" : "");
  if (!scan.groups) return `New scan in ${scan.samples} samples: ${found}.`;
  const [a, b] = scan.groups;
  const carry = links.filter((l) => l.higherIn).length;
  return `New scan in the ${scan.samples} samples of ${a.name} (${a.samples}) and ${b.name} (${b.samples}): ${found}. ${carry.toLocaleString()} of ${all == links.length ? "them" : `the ${links.length.toLocaleString()} shown`} carry the difference between the groups: the region's methylation and the ${linkedTo} both differ, ` + (links.some((l) => l.rho > 0) ? "in opposite directions for a negative link and in the same direction for a positive one" : "in opposite directions") + `. Each is colored by the group with the higher ${linkedTo}.`;
}
function subsetText(linkedTo, filtered) {
  return `Each link is colored by where the ${linkedTo} is higher: in the few samples whose methylation is apart, the subset, or in the other samples.` + (filtered ? " The links are those of all samples: they are not tested in a cohort." : "");
}
var subsetScoreIs = (linkedTo) => `How far the ${linkedTo} of the subset is from that of the other samples, in standard deviations of what the same samples give for genes on other chromosomes`;
function eitherGroup(groups) {
  const lst = groups.map((g) => g.filter?.lst?.length == 1 && g.filter.in !== false ? g.filter.lst[0] : g.filter);
  return { type: "tvslst", in: true, join: "or", lst };
}
var linkKey = (d) => `${d.feature || d.gene} ${d.chr}:${d.start}-${d.stop}`;
function linkInfo(d, container, groups) {
  const table = table2col({ holder: container.append("div"), margin: "10px" });
  table.addRow("Gene", d.gene);
  if (d.feature) table.addRow("Linked to", d.feature);
  table.addRow("Region", `${regionText(d)}, ${d.nCpg} CpGs`);
  if (d.distance !== void 0) {
    const bp = Math.abs(d.distance);
    table.addRow(
      d.feature ? "From what it is linked to" : "From the start site",
      bp < 1e3 ? `${bp} bp` : `${Math.round(bp / 1e3).toLocaleString()} kb`
    );
  }
  if (d.genePart) table.addRow("Region is in", partText(d.genePart));
  if (d.subsetSamples) table.addRow("Samples in the subset", String(d.subsetSamples));
  if (groups && d.methDiff != null && d.featureDiff != null) {
    const [first, second] = groups;
    const q = (v) => v == null ? "" : ` (q ${v.toPrecision(2)})`;
    table.addRow(`Methylation, ${second} minus ${first}`, signed(d.methDiff) + q(d.methQ));
    table.addRow(`Linked value, ${second} minus ${first}`, signed(d.featureDiff) + q(d.featureQ));
  }
  if (d.otherGenes) table.addRow("Region also linked to", d.otherGenes.join(", "));
  if (d.ccre !== void 0) table.addRow("On a regulatory element", d.ccre ? "yes" : "no");
  table.addRow("Correlation", signed(d.rho));
  table.addRow("Methylation difference", signed(d.deltaBeta));
  table.addRow("Score", signed(d.score));
  if (d.score < 0) table.addRow("Under the zero line", "The unadjusted methylation difference is the other way");
}
export {
  MethylationLinks,
  aboutLinks,
  cohortText,
  componentInit,
  directionText,
  eitherGroup,
  geneNameLabels,
  getPlotConfig,
  groupByGene,
  partLegend,
  scanText,
  subsetText
};
//# sourceMappingURL=MethylationLinks-JMCR655X.js.map
