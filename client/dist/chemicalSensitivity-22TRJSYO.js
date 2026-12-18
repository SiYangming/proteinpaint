import {
  PlotBase,
  axisstyle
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
import {
  arc_default,
  area_default,
  axisBottom,
  axisLeft,
  getColorScheme,
  line_default
} from "./chunk-IOMSXWGE.js";
import {
  copyMerge,
  getCompInit
} from "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import {
  format,
  linear,
  sqrt
} from "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import {
  pointer_default
} from "./chunk-I6Y4O3RR.js";
import {
  rgb
} from "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/chemicalSensitivity.doseResponse.ts
var PLOT_W = 300;
var PLOT_H = 220;
var MARGIN = { top: 10, right: 15, bottom: 45, left: 55 };
var FONT_SIZE = 12;
var DOT_RADIUS = 4;
var DOT_HIT_RADIUS = 9;
var AVERAGE_COLOR = "#333";
var AOC_FILL = "#c9b458";
var IMAGE_SIZE = 180;
var formatValue = format(".3~r");
var TITLE_HEIGHT = 44;
var TITLE_BASELINE = 26;
var TITLE_FONT_SIZE = 21;
function renderDoseResponse(holder, arg) {
  renderTitle(holder, `${arg.drug} in ${arg.sampleName}`);
  if (arg.moleculeImage) {
    holder.append("img").attr("data-testid", "sjpp-chemicalsensitivity-molecule").attr("alt", `molecule structure of ${arg.drug}`).attr("src", `data:image/svg+xml;charset=utf-8,${encodeURIComponent(arg.moleculeImage)}`).style("display", "block").style("width", `${IMAGE_SIZE}px`).style("height", `${IMAGE_SIZE}px`);
  }
  if (!arg.doseResponse) {
    holder.append("div").style("padding", "10px 0").style("opacity", 0.7).text("No dose-response data");
    return;
  }
  renderDoseResponseChart(holder, arg.doseResponse, arg.tip);
}
function renderDoseResponseChart(holder, dr, tip) {
  const curveColors = getCurveColors(dr.curves);
  const [concLo, concHi] = dr.concRange;
  const { x, y } = getScales([dr], dr.curves);
  const g = appendPlot(holder, "sjpp-chemicalsensitivity-doseresponse");
  const aocCurve = getAverageCurve(dr);
  const aocPoints = aocCurve.fit.conc.map((c, i) => [c, aocCurve.fit.act[i]]).filter(([c]) => c >= concLo && c <= concHi);
  g.append("path").datum(aocPoints).attr(
    "d",
    area_default().x((d) => x(d[0])).y0(y(1)).y1((d) => y(Math.min(1, d[1])))
  ).attr("fill", AOC_FILL).attr("fill-opacity", 0.35);
  g.append("line").attr("x1", x(concLo)).attr("x2", x(concHi)).attr("y1", y(1)).attr("y2", y(1)).attr("stroke", AOC_FILL);
  drawAxes(g, x, y);
  const fitLine = line_default().x((d) => x(d[0])).y((d) => y(d[1]));
  for (const c of dr.curves) {
    const color = curveColors.get(c.name);
    g.append("path").datum(c.fit.conc.map((v, i) => [v, c.fit.act[i]])).attr("d", fitLine).attr("fill", "none").attr("stroke", color).attr("stroke-width", 2).attr("stroke-dasharray", c.raw ? null : "5,3");
  }
  const conc2values = getMeasuredValues(dr.curves);
  for (const c of dr.curves) {
    if (!c.raw) continue;
    const color = curveColors.get(c.name);
    for (const [i, conc] of c.raw.conc.entries()) {
      const dot = g.append("g").attr("transform", `translate(${x(conc)},${y(c.raw.act[i])})`);
      dot.append("circle").attr("r", DOT_RADIUS).attr("fill", color).attr("stroke", "white").attr("stroke-width", 1);
      dot.append("circle").attr("r", DOT_HIT_RADIUS).attr("fill", "transparent").on("mouseover", (event) => {
        tip.clear();
        const d = tip.d.append("div").style("font-size", "0.9em");
        d.append("div").style("font-weight", "bold").text(`Concentration: ${formatValue(10 ** conc)} nM`);
        d.append("div").text("Relative survival");
        for (const [name, acts] of conc2values.get(conc)) {
          const row = d.append("div").style("padding-left", "8px");
          row.append("span").style("color", curveColors.get(name)).text("\u25CF ");
          row.append("span").text(`${name}: ${acts.map(formatValue).join(", ")}`);
        }
        tip.show(event.clientX, event.clientY);
      }).on("mouseout", () => tip.hide());
    }
  }
  renderCurveLegend(holder, dr.curves, curveColors);
}
function renderTitle(holder, text) {
  holder.append("svg").attr("data-testid", "sjpp-chemicalsensitivity-paneltitle").attr("width", MARGIN.left + PLOT_W + MARGIN.right).attr("height", TITLE_HEIGHT).style("display", "block").style("overflow", "visible").append("text").attr("y", TITLE_BASELINE).attr("font-size", TITLE_FONT_SIZE).attr("font-weight", "bold").text(text);
}
function getScales(doseResponses, curves) {
  const allConc = [
    ...doseResponses.flatMap((dr) => dr.concRange),
    ...curves.flatMap((c) => [...c.fit.conc, ...c.raw?.conc || []])
  ];
  const allAct = curves.flatMap((c) => [...c.fit.act, ...c.raw?.act || []]);
  const lo = Math.min(...allConc), hi = Math.max(...allConc);
  const xPad = Math.max(0.05, (hi - lo) * 0.04);
  const x = linear().domain([lo - xPad, hi + xPad]).range([0, PLOT_W]);
  const y = linear().domain([Math.min(0, ...allAct), Math.max(1.2, ...allAct)]).range([PLOT_H, 0]).nice();
  return { x, y };
}
function appendPlot(holder, testid) {
  return holder.append("svg").attr("data-testid", testid).attr("width", MARGIN.left + PLOT_W + MARGIN.right).attr("height", MARGIN.top + PLOT_H + MARGIN.bottom).append("g").attr("transform", `translate(${MARGIN.left},${MARGIN.top})`);
}
function drawAxes(g, x, y) {
  const xAxis = g.append("g").attr("transform", `translate(0,${PLOT_H})`).call(
    axisBottom(x).tickValues(getLogTicks(x.domain()[0], x.domain()[1])).tickFormat((v) => formatValue(10 ** v))
  );
  const yAxis = g.append("g").call(axisLeft(y).ticks(6));
  axisstyle({ axis: xAxis, color: "#555", fontsize: FONT_SIZE, showline: true });
  axisstyle({ axis: yAxis, color: "#555", fontsize: FONT_SIZE, showline: true });
  g.append("text").attr("x", PLOT_W / 2).attr("y", PLOT_H + 38).attr("text-anchor", "middle").attr("font-size", FONT_SIZE + 1).text("Concentration (nM)");
  g.append("text").attr("transform", `translate(-42,${PLOT_H / 2}) rotate(-90)`).attr("text-anchor", "middle").attr("font-size", FONT_SIZE + 1).text("Relative survival");
}
function getAverageCurve(dr) {
  return dr.curves.find((c) => !c.raw) || dr.curves[dr.curves.length - 1];
}
function getOverlayColors(selected) {
  const count = Math.max(selected.length, ...selected.map((d) => d.colorIndex + 1));
  const scheme = getColorScheme(count);
  return new Map(selected.map((d) => [d.name, scheme[d.colorIndex % scheme.length]]));
}
function renderDoseResponseOverlay(holder, arg) {
  renderTitle(holder, `${arg.drugs.length} drugs in ${arg.sampleName}`);
  const withData = arg.drugs.filter((d) => d.doseResponse);
  const curves = withData.map((d) => getAverageCurve(d.doseResponse));
  const paths = /* @__PURE__ */ new Map();
  const rows = /* @__PURE__ */ new Map();
  const emphasize = (name) => {
    for (const [n, p] of paths) {
      p.attr("opacity", name === void 0 || n == name ? null : 0.2).attr("stroke-width", n == name ? 3.5 : 2);
    }
    for (const [n, r] of rows) r.style("background-color", n == name ? "#eee" : null);
    arg.onHover(name);
  };
  if (curves.length) {
    const g = appendPlot(holder, "sjpp-chemicalsensitivity-overlay");
    const { x, y } = getScales(
      withData.map((d) => d.doseResponse),
      curves
    );
    drawAxes(g, x, y);
    const fitLine = line_default().x((d) => x(d[0])).y((d) => y(d[1]));
    for (const [i, d] of withData.entries()) {
      const points = curves[i].fit.conc.map((v, j) => [v, curves[i].fit.act[j]]);
      paths.set(
        d.name,
        g.append("path").attr("data-testid", "sjpp-chemicalsensitivity-overlay-curve").datum(points).attr("d", fitLine).attr("fill", "none").attr("stroke", d.color).attr("stroke-width", 2)
      );
      g.append("path").datum(points).attr("d", fitLine).attr("fill", "none").attr("stroke", "transparent").attr("stroke-width", 10).on("mouseover", () => emphasize(d.name)).on("mouseout", () => emphasize(void 0));
    }
  }
  const table = holder.append("table").attr("data-testid", "sjpp-chemicalsensitivity-overlaylegend").style("margin-left", `${MARGIN.left}px`).style("font-size", `${FONT_SIZE + 1}px`).style("border-collapse", "collapse");
  for (const d of arg.drugs) {
    const tr = table.append("tr").on("mouseover", () => emphasize(d.name)).on("mouseout", () => emphasize(void 0));
    rows.set(d.name, tr);
    const td = (text = "") => tr.append("td").style("padding", "3px 6px").text(text);
    renderSwatch(td(), d.color, { width: 3 });
    td(d.name);
    td(d.drugClass || "").style("opacity", 0.6);
    if (d.doseResponse) {
      const avg = getAverageCurve(d.doseResponse);
      td(`IC50 ${formatValue(avg.ic50)} nM`);
      td(`AOC ${formatValue(avg.aoc)}`);
    } else {
      td("No dose-response data").attr("colspan", 2).style("opacity", 0.6);
    }
    td().append("button").attr("aria-label", `Remove ${d.name}`).attr("title", `Remove ${d.name}`).style("border", "none").style("background", "none").style("cursor", "pointer").style("font-size", "1em").text("\u2715").on("click", () => {
      arg.onHover(void 0);
      arg.onRemove(d.name);
    });
  }
}
function renderCurveLegend(holder, curves, curveColors) {
  const table = holder.append("table").attr("data-testid", "sjpp-chemicalsensitivity-curvelegend").style("margin-left", `${MARGIN.left}px`).style("font-size", `${FONT_SIZE + 1}px`).style("border-spacing", "10px 3px");
  for (const c of curves) {
    const tr = table.append("tr");
    renderSwatch(tr.append("td"), curveColors.get(c.name), { width: 2, dashed: !c.raw, dot: !!c.raw });
    tr.append("td").text(c.name);
    tr.append("td").text(`IC50 ${formatValue(c.ic50)} nM`);
    tr.append("td").text(`AOC ${formatValue(c.aoc)}`);
  }
}
function renderSwatch(holder, color, opts) {
  const svg = holder.append("svg").attr("width", 24).attr("height", 12).style("vertical-align", "middle");
  svg.append("line").attr("x1", 0).attr("x2", 24).attr("y1", 6).attr("y2", 6).attr("stroke", color).attr("stroke-width", opts.width).attr("stroke-dasharray", opts.dashed ? "5,3" : null);
  if (opts.dot) svg.append("circle").attr("cx", 12).attr("cy", 6).attr("r", DOT_RADIUS).attr("fill", color);
}
function getMeasuredValues(curves) {
  const conc2values = /* @__PURE__ */ new Map();
  for (const c of curves) {
    if (!c.raw) continue;
    for (const [i, conc] of c.raw.conc.entries()) {
      if (!conc2values.has(conc)) conc2values.set(conc, /* @__PURE__ */ new Map());
      const name2acts = conc2values.get(conc);
      if (!name2acts.has(c.name)) name2acts.set(c.name, []);
      name2acts.get(c.name).push(c.raw.act[i]);
    }
  }
  return conc2values;
}
function getCurveColors(curves) {
  const scheme = getColorScheme(curves.filter((c) => c.raw).length);
  const colors = /* @__PURE__ */ new Map();
  let i = 0;
  for (const c of curves) colors.set(c.name, c.raw ? scheme[i++ % scheme.length] : AVERAGE_COLOR);
  return colors;
}
function getLogTicks(lo, hi) {
  const ticks = [];
  for (const steps of [[1], [1, 2, 5]]) {
    ticks.length = 0;
    for (let k = Math.floor(lo); k <= Math.ceil(hi); k++) {
      for (const s of steps) {
        const v = k + Math.log10(s);
        if (v >= lo && v <= hi) ticks.push(v);
      }
    }
    if (ticks.length >= 3) break;
  }
  return ticks;
}

// plots/chemicalSensitivity.ts
var INNER_RADIUS = 16;
var BAR_LENGTH = 218;
var LABEL_GAP = 4;
var LABEL_MIN_RADIUS = 105;
var LABEL_MAX_RADIUS = INNER_RADIUS + BAR_LENGTH + 16;
var FONT_SIZE2 = 10;
var CLASS_LABEL_GAP = 12;
var CLASS_FONT_SIZE = 13;
var FADED_OPACITY = 0.4;
var IC50_COLORS = ["#1f4c97", "#8cb4d8", "#eceffa"];
var AOC_TICKS = [0, 0.25, 1, 2, 4, 8, 16, 32];
var LEGEND_GAP = 12;
var LEGEND_SCALE = 0.62;
var ChemicalSensitivity = class _ChemicalSensitivity extends PlotBase {
  static {
    this.type = "chemicalSensitivity";
  }
  constructor(opts, api) {
    super(opts, api);
    this.type = _ChemicalSensitivity.type;
    if (this.opts.header) {
      this.opts.header.style("padding-left", "7px").style("color", "rgb(85, 85, 85)").html("Drug Sensitivity");
    }
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) throw `No plot with id='${this.id}' found`;
    return {
      config,
      genome: appState.vocab.genome,
      dslabel: appState.vocab.dslabel
    };
  }
  async init() {
    const holder = this.opts.holder.append("div").attr("data-testid", "sjpp-chemicalsensitivity-holder");
    this.dom = {
      holder,
      errdiv: holder.append("div").attr("class", "sja_errorbar").style("display", "none"),
      loadingDiv: holder.append("div").style("display", "none").style("padding", "24px").text("Loading ..."),
      chartDiv: holder.append("div").attr("data-testid", "sjpp-chemicalsensitivity-chart").style("padding", "10px"),
      radialDiv: null,
      doseResponseDiv: null,
      tip: new Menu({ padding: "5px" })
    };
    this.dom.radialDiv = this.dom.chartDiv.append("div").style("display", "inline-block").style("vertical-align", "top");
    this.dom.doseResponseDiv = this.dom.chartDiv.append("div").attr("data-testid", "sjpp-chemicalsensitivity-doseresponse-panel").style("display", "inline-block").style("vertical-align", "top").style("margin-left", "100px");
  }
  async main() {
    try {
      this.dom.tip.hide();
      this.toggleLoadingDiv();
      this.dom.errdiv.style("display", "none");
      const sample = this.state.config.sample;
      if (!sample) throw "no sample selected";
      const sequenceId = this.api.getSequenceId();
      const saved = this.state.config.drugs || [];
      let result;
      try {
        result = await fetchChemicalSensitivity(this.app.vocabApi, {
          genome: this.state.genome,
          dslabel: this.state.dslabel,
          sample,
          drugs: saved.length ? saved.map((d) => d.name) : void 0
        });
      } catch (e) {
        if (this.api.isStaleSequenceId(sequenceId)) return;
        throw e;
      }
      if (this.api.isStaleSequenceId(sequenceId)) return;
      this.drugNames = new Set(result.drugs.map((d) => d.name));
      const selected = this.getSelectedDrugs();
      this.toggleLoadingDiv("none");
      this.dom.radialDiv.selectAll("*").remove();
      this.dom.doseResponseDiv.selectAll("*").remove();
      const s = result.samples.find((s2) => s2.name == sample);
      if (!s || !result.results) throw "invalid response from termdb/chemicalSensitivity";
      const overlayColors = getOverlayColors(selected);
      const selectedColors = new Map(
        selected.map((d) => [d.name, selected.length == 1 ? "black" : overlayColors.get(d.name)])
      );
      const radial = renderRadialChart(this.dom.radialDiv, s, result, result.results, `sjpp-chemsens-${this.id}`, {
        selectedColors,
        onDrugClick: (d, add) => this.selectDrug(d, add)
      });
      if (selected.length == 1) {
        renderDoseResponse(this.dom.doseResponseDiv, {
          sampleName: s.name,
          drug: selected[0].name,
          doseResponse: result.doseResponses?.[0],
          moleculeImage: result.moleculeImage,
          tip: this.dom.tip
        });
      } else if (selected.length > 1) {
        renderDoseResponseOverlay(this.dom.doseResponseDiv, {
          sampleName: s.name,
          drugs: selected.map((d) => ({
            name: d.name,
            color: overlayColors.get(d.name),
            drugClass: result.drugs.find((x) => x.name == d.name)?.class,
            doseResponse: result.doseResponses?.find((dr) => dr.drug == d.name)
          })),
          onRemove: (d) => this.selectDrug(d, true),
          onHover: (d) => radial.highlightDrug(d)
        });
      }
      if (selected.length) {
        this.dom.doseResponseDiv.append("div").style("padding-top", "10px").style("font-size", "0.85em").style("opacity", 0.7).text("Shift-click bars to add or remove drugs");
      }
    } catch (e) {
      this.toggleLoadingDiv("none");
      this.printError(e);
    }
  }
  /** the selected drugs that are in the data (all of them before the data is loaded) */
  getSelectedDrugs() {
    const saved = this.state.config.drugs || [];
    return this.drugNames ? saved.filter((d) => this.drugNames.has(d.name)) : saved;
  }
  /** shows only this drug, or with add, adds it to the overlaid drugs or removes it from them. a drug that is not
  in the data is dropped from the selection */
  selectDrug(name, add) {
    const selected = this.getSelectedDrugs();
    let drugs;
    if (!add) {
      if (selected.length == 1 && selected[0].name == name) return;
      drugs = [{ name, colorIndex: 0 }];
    } else if (selected.some((d) => d.name == name)) {
      drugs = selected.filter((d) => d.name != name);
    } else {
      drugs = [...selected, { name, colorIndex: getFreeColorIndex(selected) }];
    }
    this.app.dispatch({ type: "plot_edit", id: this.id, config: { drugs } });
  }
  destroy() {
    this.dom?.tip?.destroy();
  }
};
async function makeChartBtnMenu(holder, chartsInstance) {
  const vocabApi = chartsInstance.app.vocabApi;
  const { genome, dslabel } = vocabApi.vocab;
  const div = holder.append("div").attr("data-testid", "sjpp-chemicalsensitivity-menu").style("max-height", "60vh").style("overflow-y", "auto");
  try {
    const { samples } = await fetchChemicalSensitivity(vocabApi, { genome, dslabel });
    for (const s of samples) {
      const option = div.append("div").attr("class", "sja_menuoption sja_sharp_border").attr("tabindex", 0).on("click", () => {
        chartsInstance.dom.tip.hide();
        chartsInstance.prepPlot({ config: { chartType: "chemicalSensitivity", sample: s.name } });
      }).on("keydown", (event) => {
        if (event.key == "Enter") option.node().click();
      });
      option.append("span").text(s.name);
      const detail = Object.values(s.attributes || {}).join(", ");
      if (detail) option.append("span").style("margin-left", "10px").style("opacity", 0.6).text(detail);
    }
  } catch (e) {
    div.append("div").attr("class", "sja_errorbar").text(e?.message || e);
  }
}
async function fetchChemicalSensitivity(vocabApi, body) {
  const headers = await vocabApi.mayGetAuthHeaders("termdb");
  const result = await vocabApi.dofetch3("termdb/chemicalSensitivity", { headers, body }, vocabApi.opts.fetchOpts);
  if (result?.error) throw result.error;
  if (!result?.samples) throw "invalid response from termdb/chemicalSensitivity";
  return result;
}
function renderRadialChart(holder, sample, data, results, gradientId, interaction) {
  const drug2result = new Map(results.map((r) => [r.drug, r]));
  const step = 2 * Math.PI / data.drugs.length;
  const lengthScale = sqrt().domain([0, data.aocMax || 1]).range([0, BAR_LENGTH]);
  const [ic50Min, ic50Max] = data.ic50Range;
  const colorScale = linear().domain([ic50Min, (ic50Min + ic50Max) / 2, ic50Max]).range(IC50_COLORS).clamp(true);
  const svg = holder.append("svg").attr("data-testid", "sjpp-chemicalsensitivity-svg");
  const title = svg.append("text").attr("font-size", TITLE_FONT_SIZE).attr("font-weight", "bold").attr("text-anchor", "middle").text(`${sample.name} Drug Sensitivity`);
  const chart = svg.append("g");
  const barArc = arc_default().innerRadius(INNER_RADIUS).outerRadius((d) => INNER_RADIUS + d.length).startAngle((d) => d.angle - step / 2).endAngle((d) => d.angle + step / 2).padAngle(2 / INNER_RADIUS).padRadius(INNER_RADIUS);
  let extent = LABEL_MAX_RADIUS;
  let classRadius = 0;
  const textBoxes = [];
  const drugElements = [];
  let highlighted = "none";
  const highlight = (h) => {
    const key = h === void 0 ? "none" : h == "area" ? "area" : h.drugClass ? `class ${h.drugClass}` : `drug ${h.index}`;
    if (key == highlighted) return;
    highlighted = key;
    highlightDrugClass(drugElements, h, classLabel, classRadius);
  };
  for (const [i, drug] of data.drugs.entries()) {
    const angle = Math.PI / 2 - i * step;
    const r = drug2result.get(drug.name);
    const length = r ? lengthScale(Math.max(0, r.aoc)) : 0;
    const elements = { drugClass: drug.class, angle, label: null };
    drugElements.push(elements);
    if (r) {
      const bar = chart.append("path").attr("data-testid", "sjpp-chemicalsensitivity-bar").attr("d", barArc({ angle, length })).attr("fill", colorScale(r.ic50));
      const outline = interaction?.selectedColors?.get(drug.name);
      if (outline) bar.attr("stroke", outline).attr("stroke-width", 2.5);
      const onClick = interaction?.onDrugClick;
      if (onClick) {
        bar.style("cursor", "pointer").attr("tabindex", 0).attr("role", "button").attr("aria-label", `${drug.name}: show the dose response, with shift to add or remove it`).on("click", (event) => onClick(drug.name, event.shiftKey)).on("keydown", (event) => {
          if (event.key == "Enter") onClick(drug.name, event.shiftKey);
        });
      }
      bar.on("focus", () => highlight({ drugClass: drug.class, index: i })).on("blur", () => highlight(void 0));
      elements.bar = bar;
    }
    const label = chart.append("text").attr("font-size", FONT_SIZE2).attr("dominant-baseline", "central").text(drug.name);
    elements.label = label;
    const labelWidth = label.node().getComputedTextLength();
    const barEnd = INNER_RADIUS + length;
    const outsideRadius = Math.max(barEnd + LABEL_GAP, LABEL_MIN_RADIUS);
    const inside = r && outsideRadius + labelWidth > LABEL_MAX_RADIUS && length - 2 * LABEL_GAP > labelWidth;
    const labelRadius = inside ? barEnd - LABEL_GAP : outsideRadius;
    const x = labelRadius * Math.sin(angle), y = -labelRadius * Math.cos(angle);
    const leftHalf = Math.sin(angle) < -1e-6;
    let rotation = angle * 180 / Math.PI - 90;
    if (leftHalf) rotation += 180;
    label.attr("transform", `translate(${x},${y}) rotate(${rotation})`).attr("text-anchor", leftHalf != !!inside ? "end" : "start").attr("fill", inside ? getTextColor(colorScale(r.ic50)) : "black");
    if (!inside) extent = Math.max(extent, labelRadius + labelWidth + FONT_SIZE2 / 2);
    const anchorStart = leftHalf == !!inside;
    textBoxes.push(
      getRotatedBox(x, y, rotation, anchorStart ? 0 : -labelWidth, anchorStart ? labelWidth : 0, FONT_SIZE2)
    );
    for (const a of [angle - step / 2, angle + step / 2])
      textBoxes.push([[(INNER_RADIUS + length) * Math.sin(a), -(INNER_RADIUS + length) * Math.cos(a)]]);
  }
  const classLabel = chart.append("text").attr("data-testid", "sjpp-chemicalsensitivity-classlabel").attr("font-size", CLASS_FONT_SIZE).attr("font-weight", "bold").attr("text-anchor", "middle").attr("dominant-baseline", "central").style("pointer-events", "none").style("display", "none");
  const pieRadius = extent;
  classRadius = pieRadius + CLASS_LABEL_GAP;
  extent = classRadius + CLASS_FONT_SIZE;
  chart.insert("circle", ":first-child").attr("r", pieRadius).attr("fill", "transparent");
  chart.on("mousemove", (event) => {
    const [x, y] = pointer_default(event, chart.node());
    const radius = Math.hypot(x, y);
    if (radius > pieRadius) return highlight(void 0);
    if (radius < INNER_RADIUS) return highlight("area");
    const index = getDrugIndexAtAngle(Math.atan2(x, -y), drugElements.length);
    highlight({ drugClass: drugElements[index].drugClass, index });
  }).on("mouseleave", () => highlight(void 0));
  for (const drugClass of new Set(drugElements.map((e) => e.drugClass).filter((c) => c !== void 0))) {
    const { x, y, rotation } = getClassLabelPlacement(drugElements, drugClass, classRadius);
    const t = chart.append("text").attr("font-size", CLASS_FONT_SIZE).attr("font-weight", "bold").text(drugClass);
    const w = t.node().getComputedTextLength();
    t.remove();
    textBoxes.push(getRotatedBox(x, y, rotation, -w / 2, w / 2, CLASS_FONT_SIZE));
  }
  const legends = svg.append("g");
  renderAocLegend(legends, lengthScale, data.aocMax, step);
  renderIc50Legend(legends.append("g").attr("transform", `translate(0,${BAR_LENGTH + 58})`), colorScale, gradientId, [
    ic50Min,
    ic50Max
  ]);
  const titleH = TITLE_HEIGHT;
  const legendsBox = legends.node().getBBox();
  const legendW = legendsBox.width * LEGEND_SCALE, legendH = legendsBox.height * LEGEND_SCALE;
  const bandBottom = pieRadius, bandTop = Math.max(-extent, pieRadius - legendH);
  let legendLeft = 0;
  for (const box of textBoxes) {
    const ys = box.map((c) => c[1]);
    if (Math.min(...ys) > bandBottom || Math.max(...ys) < bandTop) continue;
    legendLeft = Math.max(legendLeft, ...box.map((c) => c[0]));
  }
  legendLeft += LEGEND_GAP;
  const cx = extent, cy = titleH + extent;
  const width = Math.max(2 * extent, cx + legendLeft + legendW);
  const height = titleH + 2 * extent;
  chart.attr("transform", `translate(${cx},${cy})`);
  legends.attr(
    "transform",
    `translate(${cx + legendLeft - legendsBox.x * LEGEND_SCALE},${cy + bandTop - legendsBox.y * LEGEND_SCALE}) scale(${LEGEND_SCALE})`
  );
  title.attr("x", extent).attr("y", TITLE_BASELINE);
  svg.attr("width", width).attr("height", height);
  return {
    /** shows this drug as normal and fades the others, or with no drug shows all as normal */
    highlightDrug: (name) => {
      const index = name === void 0 ? -1 : data.drugs.findIndex((d) => d.name == name);
      highlight(index == -1 ? void 0 : { index });
    }
  };
}
function getFreeColorIndex(selected) {
  const used = new Set(selected.map((d) => d.colorIndex));
  let i = 0;
  while (used.has(i)) i++;
  return i;
}
function getDrugIndexAtAngle(angle, n) {
  const step = 2 * Math.PI / n;
  const i = Math.round((Math.PI / 2 - angle) / step);
  return (i % n + n) % n;
}
function highlightDrugClass(drugElements, hovered, classLabel, classRadius) {
  const drug = typeof hovered == "object" ? hovered : void 0;
  const isNormal = (e, i) => hovered === void 0 || (drug ? drug.drugClass ? e.drugClass == drug.drugClass : i == drug.index : false);
  for (const [i, e] of drugElements.entries()) {
    const opacity = isNormal(e, i) ? null : FADED_OPACITY;
    e.bar?.attr("opacity", opacity);
    e.label.attr("opacity", opacity);
  }
  const drugClass = drug?.drugClass;
  if (!drugClass) {
    classLabel.style("display", "none");
    return;
  }
  const { x, y, rotation } = getClassLabelPlacement(drugElements, drugClass, classRadius);
  classLabel.attr("transform", `translate(${x},${y}) rotate(${rotation})`).text(drugClass).style("display", null);
}
function getClassLabelPlacement(drugElements, drugClass, classRadius) {
  const members = drugElements.filter((e) => e.drugClass == drugClass);
  const angle = Math.atan2(
    members.reduce((sum, e) => sum + Math.sin(e.angle), 0),
    members.reduce((sum, e) => sum + Math.cos(e.angle), 0)
  );
  let rotation = angle * 180 / Math.PI;
  if (Math.cos(angle) < -1e-6) rotation += 180;
  return { x: classRadius * Math.sin(angle), y: -classRadius * Math.cos(angle), rotation };
}
function getRotatedBox(x, y, rotation, x0, x1, h) {
  const a = rotation * Math.PI / 180;
  const cos = Math.cos(a), sin = Math.sin(a);
  return [
    [x0, -h / 2],
    [x1, -h / 2],
    [x1, h / 2],
    [x0, h / 2]
  ].map(([u, v]) => [x + u * cos - v * sin, y + u * sin + v * cos]);
}
function renderAocLegend(g, lengthScale, aocMax, step) {
  const halfWidth = (len) => (INNER_RADIUS + len) * step / 2;
  const top = halfWidth(BAR_LENGTH), bottom = halfWidth(0);
  const cx = top;
  g.append("text").attr("x", cx).attr("y", -13).attr("text-anchor", "middle").attr("font-size", 16).text("AOC");
  g.append("path").attr("d", `M${cx - bottom},${BAR_LENGTH} L${cx - top},0 L${cx + top},0 L${cx + bottom},${BAR_LENGTH} Z`).attr("fill", "none").attr("stroke", "#aaa");
  const ticks = AOC_TICKS.filter((v) => v <= aocMax);
  for (const v of ticks) {
    const len = lengthScale(v);
    const y = BAR_LENGTH - len;
    const w = halfWidth(len);
    g.append("line").attr("x1", cx - w).attr("x2", cx + w + 10).attr("y1", y).attr("y2", y).attr("stroke", "#aaa");
    g.append("text").attr("x", cx + top + 16).attr("y", y).attr("dominant-baseline", "central").attr("font-size", 13).text(v);
  }
}
function renderIc50Legend(g, colorScale, gradientId, [lo, hi]) {
  const barW = 16, barH = 156;
  g.append("text").attr("x", barW / 2).attr("y", -13).attr("font-size", 16).text("IC50 (nM)");
  const gradient = g.append("defs").append("linearGradient").attr("id", gradientId).attr("x1", 0).attr("x2", 0).attr("y1", 1).attr("y2", 0);
  for (const offset of [0, 0.5, 1]) {
    gradient.append("stop").attr("offset", offset).attr("stop-color", colorScale(lo + offset * (hi - lo)));
  }
  g.append("rect").attr("width", barW).attr("height", barH).attr("fill", `url(#${gradientId})`);
  const y = linear().domain([lo, hi]).range([barH, 0]);
  for (const k of getLog10Ticks(lo, hi)) {
    g.append("line").attr("x1", barW).attr("x2", barW + 6).attr("y1", y(k)).attr("y2", y(k)).attr("stroke", "#555");
    g.append("text").attr("x", barW + 10).attr("y", y(k)).attr("dominant-baseline", "central").attr("font-size", 13).text(formatPower10(k));
  }
}
function getLog10Ticks(lo, hi) {
  const all = [];
  for (let k = Math.ceil(lo); k <= Math.floor(hi); k++) all.push(k);
  if (all.length <= 6) return all;
  return all.filter((k) => k % 2 == 0);
}
function formatPower10(k) {
  return k < -2 ? `1e${k}` : String(10 ** k);
}
function getTextColor(fill) {
  const { r, g, b } = rgb(fill);
  return 0.299 * r + 0.587 * g + 0.114 * b < 150 ? "white" : "black";
}
async function getPlotConfig(opts) {
  const config = {
    chartType: "chemicalSensitivity",
    /** name of the sample whose chart is shown, set by the chart button menu */
    sample: void 0,
    /** drugs whose dose responses are shown, set by clicking (one drug) and shift-clicking (more drugs) bars */
    drugs: []
  };
  copyMerge(config, opts);
  return config;
}
var chemicalSensitivityInit = getCompInit(ChemicalSensitivity);
var componentInit = chemicalSensitivityInit;
export {
  chemicalSensitivityInit,
  componentInit,
  formatPower10,
  getDrugIndexAtAngle,
  getFreeColorIndex,
  getLog10Ticks,
  getPlotConfig,
  makeChartBtnMenu
};
//# sourceMappingURL=chemicalSensitivity-22TRJSYO.js.map
