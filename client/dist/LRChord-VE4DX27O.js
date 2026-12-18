import {
  drawChord,
  formatValue,
  getChordGroups,
  getChordPairs,
  getFilterOptions,
  getGroupTotals
} from "./chunk-3KFTWXGU.js";
import {
  DownloadMenu,
  PlotBase,
  make_radios,
  renderTable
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
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/lrChord/LRChord.ts
function getDefaultLRChordSettings() {
  return {
    level: "lineage",
    measure: "count",
    pathway: "",
    annotation: "",
    radius: 200,
    focus: "",
    pairSource: "",
    pairTarget: ""
  };
}
var PLOT_LABEL = "Cell-cell communication";
var FADED_OPACITY = 0.08;
var RIBBON_OPACITY = 0.65;
var LRChord = class _LRChord extends PlotBase {
  static {
    this.type = "lrChord";
  }
  constructor(opts, api) {
    super(opts, api);
    this.type = _LRChord.type;
  }
  async init() {
    const holder = this.opts.holder.append("div").attr("data-testid", "sjpp-lrchord").style("padding", "10px");
    const errdiv = holder.append("div").attr("class", "sja_errorbar").style("display", "none");
    const controls = holder.append("div").attr("data-testid", "sjpp-lrchord-controls").style("display", "flex").style("flex-wrap", "wrap").style("align-items", "center").style("gap", "6px 24px").style("margin-bottom", "8px");
    const renderedData = holder.append("div").style("display", "flex").style("flex-wrap", "wrap").style("align-items", "flex-start").style("gap", "10px 30px");
    const chartDiv = renderedData.append("div");
    this.dom = {
      holder,
      errdiv,
      controls,
      renderedData,
      svg: chartDiv.append("svg").attr("data-testid", "sjpp-lrchord-svg").style("display", "block"),
      notes: chartDiv.append("div").attr("data-testid", "sjpp-lrchord-notes").style("font-size", ".8em").style("color", "#666").style("white-space", "normal").style("max-width", "460px"),
      panel: renderedData.append("div").attr("data-testid", "sjpp-lrchord-panel").style("white-space", "normal").style("min-width", "320px"),
      tip: new Menu({ padding: "6px 8px" }),
      header: this.opts.header
    };
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) throw `No plot with id='${this.id}' found`;
    return {
      config,
      vocab: appState.vocab,
      LR: appState.termdbConfig?.queries?.singleCell?.LR
    };
  }
  async main() {
    const { config, vocab, LR } = this.state;
    if (!LR) throw "this dataset has no ligand-receptor data";
    const sample = getSampleName(config.sample);
    if (!sample) throw "lrChord: config.sample is missing";
    if (this.dom.header) {
      this.dom.header.selectAll("*").remove();
      this.dom.header.append("span").style("padding-right", "5px").text(config.headerText || `Sample: ${sample}`);
      this.dom.header.append("span").style("font-size", "0.7em").style("opacity", 0.6).text(PLOT_LABEL.toUpperCase());
    }
    this.dom.errdiv.style("display", "none");
    if (this.dataSample !== sample) {
      const data = await dofetch3("termdb/singleCell/LR", {
        body: { genome: vocab.genome, dslabel: vocab.dslabel, sample },
        signal: this.api?.getAbortSignal()
      });
      if (data.error) throw data.error;
      this.data = data.nodata ? null : data;
      this.dataSample = sample;
    }
    this.dom.renderedData.style("display", "flex");
    this.dom.tip.hide();
    if (!this.data) {
      this.dom.controls.selectAll("*").remove();
      this.dom.svg.selectAll("*").remove();
      this.dom.svg.attr("width", 0).attr("height", 0);
      this.dom.panel.selectAll("*").remove();
      this.dom.notes.text(`No cell-cell communication result for sample ${sample}.`);
      return;
    }
    this.render(this.data, LR, config.settings.lrChord, sample);
  }
  render(data, LR, s, sample) {
    const hasSubtypes = data.groups.some((g) => g.parent);
    const level = s.level == "subtype" && hasSubtypes ? "subtype" : "lineage";
    const { groups, leftOut } = getChordGroups(data.groups, LR.groups, level);
    const options = getFilterOptions(data, groups);
    const pathway = options.pathways.includes(s.pathway) ? s.pathway : "";
    const annotation = options.annotations.includes(s.annotation) ? s.annotation : "";
    const pairs = getChordPairs(data, groups, { pathway, annotation });
    const focus = groups.some((g) => g.name == s.focus) ? s.focus : "";
    const selected = pairs.find((p) => p.source == s.pairSource && p.target == s.pairTarget);
    this.renderControls(
      { level, measure: s.measure, pathway, annotation },
      hasSubtypes,
      options,
      LR,
      sample,
      !!data.isSummary
    );
    this.dom.svg.style("display", pairs.length ? "block" : "none");
    const chord = drawChord(this.dom.svg, { groups, pairs, measure: s.measure, radius: s.radius, labels: true });
    const byName = new Map(groups.map((g) => [g.name, g]));
    const isSummary = !!data.isSummary;
    const cutoff = isSummary || LR.pvalueCutoff === void 0 ? "" : ` (p < ${LR.pvalueCutoff})`;
    const stands = (p) => selected ? p == selected : !focus || p.source == focus || p.target == focus;
    const resetRibbons = () => chord.ribbons.attr("fill-opacity", (d) => stands(d.pair) ? RIBBON_OPACITY : FADED_OPACITY).attr("stroke", (d) => selected && d.pair == selected ? "#191919" : "#fff");
    resetRibbons();
    chord.ribbons.style("cursor", "pointer").attr("tabindex", 0).attr("role", "button").attr("aria-label", (d) => `${byName.get(d.pair.source).label} to ${byName.get(d.pair.target).label}`).on("mouseover", (event, d) => {
      chord.ribbons.attr("fill-opacity", (r) => r == d ? 0.9 : FADED_OPACITY);
      this.showPairTip(
        event,
        d.pair,
        byName,
        LR,
        isSummary ? "Interactions listed" : `Significant interactions${cutoff}`,
        isSummary
      );
    }).on("mouseout", () => {
      resetRibbons();
      this.dom.tip.hide();
    }).on("click", (_event, d) => this.selectPair(d.pair == selected ? void 0 : d.pair)).on("keydown", (event, d) => {
      if (event.key == "Enter" || event.key == " ") {
        event.preventDefault();
        this.selectPair(d.pair == selected ? void 0 : d.pair);
      }
    });
    chord.arcs.style("cursor", "pointer").on("mouseover", (event, d) => {
      chord.ribbons.attr(
        "fill-opacity",
        (r) => r.pair.source == d.group.name || r.pair.target == d.group.name ? RIBBON_OPACITY : FADED_OPACITY
      );
      this.showGroupTip(event, d.group, pairs, LR, cutoff, focus == d.group.name, isSummary);
    }).on("mouseout", () => {
      resetRibbons();
      this.dom.tip.hide();
    }).on(
      "click",
      (_event, d) => this.edit({ focus: focus == d.group.name ? "" : d.group.name, pairSource: "", pairTarget: "" })
    );
    this.renderNotes({ level, measure: s.measure, pairs, leftOut, withoutArc: chord.withoutArc, LR, cutoff, data });
    this.renderPanel({ pairs, selected, focus, byName, data, LR, measure: s.measure, sample });
  }
  renderControls(s, hasSubtypes, options, LR, sample, isSummary = false) {
    const div = this.dom.controls;
    div.selectAll("*").remove();
    const addControl = (label) => {
      const d = div.append("div");
      d.append("span").style("color", "#666").style("padding-right", "6px").text(label);
      return d.append("span");
    };
    make_radios({
      holder: addControl("Cell groups"),
      styles: { display: "inline-block" },
      options: [
        { label: "Lineages", value: "lineage", checked: s.level == "lineage", testid: "sjpp-lrchord-level-lineage" },
        {
          label: "Subtypes",
          value: "subtype",
          checked: s.level == "subtype",
          disabled: !hasSubtypes,
          title: hasSubtypes ? "Show the subtypes in place of the lineages that have subtypes" : `No subtype was analysed in ${isSummary ? "any sample" : "this sample"}`,
          testid: "sjpp-lrchord-level-subtype"
        }
      ],
      // the group names of the other level do not apply
      callback: (level) => this.edit({ level, focus: "", pairSource: "", pairTarget: "" })
    });
    make_radios({
      holder: addControl("Ribbon width"),
      styles: { display: "inline-block" },
      options: [
        {
          label: "Number of interactions",
          value: "count",
          checked: s.measure == "count",
          testid: "sjpp-lrchord-measure-count"
        },
        {
          label: getSummedLabel(LR, isSummary),
          value: "weight",
          checked: s.measure == "weight",
          testid: "sjpp-lrchord-measure-weight"
        }
      ],
      callback: (measure) => this.edit({ measure })
    });
    const addSelect = (label, key, values, all) => {
      if (!values.length) return;
      const select = addControl(label).append("select").attr("data-testid", `sjpp-lrchord-${key}`).attr("aria-label", label).on("change", () => this.edit({ [key]: select.property("value"), pairSource: "", pairTarget: "" }));
      select.append("option").attr("value", "").text(all);
      for (const v of values) select.append("option").attr("value", v).text(v);
      select.property("value", s[key]);
    };
    addSelect("Pathway", "pathway", options.pathways, `All (${options.pathways.length})`);
    addSelect("Signaling", "annotation", options.annotations, "All");
    div.append("button").attr("type", "button").attr("data-testid", "sjpp-lrchord-download").text("Download").on("click", (event) => {
      new DownloadMenu(
        [{ name: `${PLOT_LABEL} ${sample}`, svg: this.dom.svg }],
        `cell_cell_communication_${sample}`
      ).show(event.clientX, event.clientY, event.target);
    });
  }
  renderNotes(arg) {
    const { LR, cutoff } = arg;
    const isSummary = !!arg.data.isSummary;
    const div = this.dom.notes;
    div.selectAll("*").remove();
    const note = (text) => div.append("div").style("margin-top", "4px").text(text);
    if (isSummary)
      note(
        `Summary of the ${LR.method} results of the samples. It is not a ${LR.method} run on the cells of all samples, and has no p-value. The value of an interaction is its mean ${LR.valueLabel.toLowerCase()} over the samples in which both cell groups were analysed; a sample in which it is not significant counts as 0. The interactions that are significant in only a few samples are not listed.`
      );
    if (!arg.pairs.length) {
      note(
        isSummary ? "No interaction listed between these cell groups" + (arg.data.rows.length ? " with the chosen pathway and signaling." : ".") : arg.data.rows.length ? "No significant interaction between these cell groups with the chosen pathway and signaling." : `No significant interaction${cutoff} between the cell groups of this sample.`
      );
    } else {
      const width = isSummary ? arg.measure == "count" ? "the number of interactions listed" : `the sum of the mean ${LR.valueLabel.toLowerCase()} of the interactions listed` : arg.measure == "count" ? `the number of significant interactions${cutoff}` : `the summed ${LR.valueLabel.toLowerCase()} of the significant interactions${cutoff}`;
      note(
        `${LR.method}. A ribbon runs from the sender to the receiver, in the color of the sender; its width is ${width}. Click a ribbon to list its interactions, or a cell group to keep its ribbons in view.`
      );
    }
    if (arg.withoutArc.length && arg.pairs.length)
      note(
        `Without ${isSummary ? "an interaction listed" : "a significant interaction"} here: ${arg.withoutArc.join(
          ", "
        )}.`
      );
    if (arg.level == "lineage" && arg.data.groups.some((g) => g.parent))
      note(
        "A lineage is analysed on all of its cells pooled. Its values are not the sum of the values of its subtypes."
      );
    if (arg.leftOut.length)
      note(
        `Not shown, as no subtype was analysed in ${isSummary ? "any sample" : "this sample"}: ${arg.leftOut.join(
          ", "
        )}. The lineage is shown with "Lineages".`
      );
    if (LR.minCellsPerGroup)
      note(
        `A cell group with fewer than ${LR.minCellsPerGroup} cells in ${isSummary ? "a sample is not analysed in that sample" : "the sample is not analysed"}.`
      );
  }
  /** the table of the pairs, or of the interactions of the selected pair */
  renderPanel(arg) {
    const { pairs, selected, focus, byName, data, LR } = arg;
    const div = this.dom.panel;
    div.selectAll("*").remove();
    if (!pairs.length) return;
    const title = div.append("div").style("margin-bottom", "6px");
    const label = (name) => byName.get(name).label;
    const swatch = (holder, name) => holder.append("span").style("display", "inline-block").style("width", "10px").style("height", "10px").style("margin-right", "5px").style("border-radius", "2px").style("background", byName.get(name).color);
    const tableDiv = div.append("div");
    if (selected) {
      title.append("a").attr("href", "#").attr("data-testid", "sjpp-lrchord-allpairs").style("margin-right", "12px").text("\u2039 All pairs").on("click", (event) => {
        event.preventDefault();
        this.selectPair(void 0);
      });
      const name = title.append("span").attr("data-testid", "sjpp-lrchord-pairtitle").style("font-weight", "bold");
      swatch(name, selected.source);
      name.append("span").text(`${label(selected.source)} \u2192 ${label(selected.target)}`);
      title.append("span").style("color", "#666").style("padding-left", "8px").text(`${selected.count} interaction${selected.count == 1 ? "" : "s"}`);
      const rows = [...selected.rows].sort((a, b) => b.prob - a.prob);
      renderTable({
        div: tableDiv,
        // a summary has no p-value: the samples behind each mean are listed in its place
        columns: [
          { label: "Interaction", sortable: true, nowrap: true },
          { label: "Pathway", sortable: true },
          { label: "Signaling", sortable: true },
          {
            label: data.isSummary ? `Mean ${LR.valueLabel.toLowerCase()}` : LR.valueLabel,
            sortable: true,
            align: "right"
          },
          ...data.isSummary ? [
            { label: "Samples with the interaction", sortable: true, align: "right" },
            { label: "Samples analysed", sortable: true, align: "right" }
          ] : [{ label: "P-value", sortable: true, align: "right" }]
        ],
        rows: rows.map((r) => {
          const i = data.interactions[r.interaction];
          return [
            { value: i?.name || r.interaction },
            { value: i?.pathway || "" },
            { value: i?.annotation || "" },
            { value: formatValue(r.prob) },
            ...data.isSummary ? [{ value: r.samples }, { value: r.samplesAnalysed }] : [{ value: r.pval }]
          ];
        }),
        showLines: false,
        maxHeight: "60vh",
        maxWidth: data.isSummary ? "780px" : "640px",
        header: { allowSort: true },
        dataTestId: "sjpp-lrchord-interactions",
        afterRender: () => padLastColumn(tableDiv),
        download: { fileName: `${arg.sample}_${selected.source}_to_${selected.target}_interactions` }
      });
      return;
    }
    const shown = pairs.filter((p) => !focus || p.source == focus || p.target == focus).sort((a, b) => b[arg.measure] - a[arg.measure] || b.weight - a.weight);
    title.append("span").attr("data-testid", "sjpp-lrchord-pairstitle").style("font-weight", "bold").text(focus ? `Pairs with ${label(focus)}` : "Sender \u2192 receiver pairs");
    if (focus)
      title.append("a").attr("href", "#").style("margin-left", "12px").text("Show all").on("click", (event) => {
        event.preventDefault();
        this.edit({ focus: "" });
      });
    renderTable({
      div: tableDiv,
      columns: [
        { label: "Sender", sortable: true, nowrap: true },
        { label: "Receiver", sortable: true, nowrap: true },
        { label: "Interactions", sortable: true, align: "right" },
        { label: getSummedLabel(LR, !!data.isSummary), sortable: true, align: "right" }
      ],
      rows: shown.map((p) => [
        { value: label(p.source) },
        { value: label(p.target) },
        { value: p.count },
        { value: formatValue(p.weight) }
      ]),
      showLines: false,
      maxHeight: "60vh",
      maxWidth: "640px",
      header: { allowSort: true },
      singleMode: true,
      noRadioBtn: true,
      // the value of the row's input is its index in `shown`; the first argument is its position in the
      // table, which differs once the table is sorted
      noButtonCallback: (_i, node) => this.selectPair(shown[Number(node.value)]),
      dataTestId: "sjpp-lrchord-pairs",
      afterRender: () => padLastColumn(tableDiv)
    });
  }
  showPairTip(event, pair, byName, LR, countLabel, isSummary = false) {
    const tip = this.dom.tip.clear();
    tip.d.append("div").style("font-weight", "bold").text(`${byName.get(pair.source).label} \u2192 ${byName.get(pair.target).label}`);
    addTipRows(tip.d, [
      [countLabel, String(pair.count)],
      [getSummedLabel(LR, isSummary), formatValue(pair.weight)]
    ]);
    tip.d.append("div").style("font-size", ".8em").style("color", "#666").text("Click to list the interactions");
    tip.show(event.clientX, event.clientY);
  }
  showGroupTip(event, group, pairs, LR, cutoff, focused, isSummary = false) {
    const t = getGroupTotals(group.name, pairs);
    const tip = this.dom.tip.clear();
    tip.d.append("div").style("font-weight", "bold").text(group.label);
    const weight = getSummedLabel(LR, isSummary).toLowerCase();
    addTipRows(tip.d, [
      [isSummary ? "Cells in all samples" : "Cells in the sample", String(group.cells)],
      [`Interactions sent${cutoff}`, `${t.sentCount}, ${weight} ${formatValue(t.sentWeight)}`],
      [`Interactions received${cutoff}`, `${t.receivedCount}, ${weight} ${formatValue(t.receivedWeight)}`]
    ]);
    tip.d.append("div").style("font-size", ".8em").style("color", "#666").text(focused ? "Click to show all ribbons" : "Click to keep its ribbons in view");
    tip.show(event.clientX, event.clientY);
  }
  selectPair(pair) {
    this.edit({ pairSource: pair?.source || "", pairTarget: pair?.target || "" });
  }
  edit(settings) {
    this.app.dispatch({ type: "plot_edit", id: this.id, config: { settings: { lrChord: settings } } });
  }
  destroy() {
    this.dom.tip?.destroy?.();
    this.dom.holder?.remove();
  }
};
function getSummedLabel(LR, isSummary) {
  const value = LR.valueLabel.toLowerCase();
  return isSummary ? `Sum of mean ${value}` : `Summed ${value}`;
}
function padLastColumn(tableDiv) {
  tableDiv.selectAll("th:last-child, td:last-child").style("padding-right", "20px");
}
function addTipRows(holder, rows) {
  const table = holder.append("table").style("border-spacing", "0");
  for (const [label, value] of rows) {
    const tr = table.append("tr");
    tr.append("td").style("color", "#666").style("padding", "1px 10px 1px 0").text(label);
    tr.append("td").style("font-weight", "bold").text(value);
  }
}
function getSampleName(sample) {
  if (typeof sample == "string" || typeof sample == "number") return String(sample);
  return sample?.sID == null ? "" : String(sample.sID);
}
function getPlotConfig(opts) {
  const config = {
    chartType: "lrChord",
    // the plot is of one sample: a filter of the cohort does not apply to it
    hidePlotFilter: true,
    settings: { lrChord: getDefaultLRChordSettings() }
  };
  return copyMerge(config, opts);
}
var lrChordInit = getCompInit(LRChord);
var componentInit = lrChordInit;
export {
  componentInit,
  getDefaultLRChordSettings,
  getPlotConfig,
  getSampleName,
  getSummedLabel,
  lrChordInit
};
//# sourceMappingURL=LRChord-VE4DX27O.js.map
