import {
  makeJunctionCustomTerm,
  withSampleTypes
} from "./chunk-FZEW76JF.js";
import {
  initLocusHeatmapRows,
  locusHeatmapHeight,
  renderLocusHeatmap
} from "./chunk-VPTR5Z4J.js";
import {
  getFilterName,
  makelabel,
  printCategory,
  printSvPair,
  print_mname,
  rangequery_rglst,
  setLeftlabelsMaxWidth
} from "./chunk-QUONZDBR.js";
import "./chunk-LVFWXUUX.js";
import {
  rehydrateFilter
} from "./chunk-VLKJ6IXY.js";
import "./chunk-XRYCFRWP.js";
import {
  legend_newrow
} from "./chunk-TWAXFI6R.js";
import "./chunk-V2OJLJSK.js";
import "./chunk-RMY53PYD.js";
import "./chunk-CHZW26V2.js";
import {
  axisstyle,
  filterInit,
  font,
  renderTable,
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
  dofetch3,
  guessSsmid
} from "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import {
  Blues_default,
  JT_a3ss,
  JT_a5ss,
  JT_canonical,
  JT_exonaltuse,
  JT_exonskip,
  JT_ir,
  JT_mxe,
  JTypes,
  TermTypes,
  axisRight,
  bplen,
  collide_default,
  dtcnv,
  dtfusionrna,
  dtitd,
  dtsnvindel,
  dtsv,
  exoncolor,
  junctionShareMeasure,
  mclass,
  mclassfusionrna,
  mclasssv,
  simulation_default,
  x_default,
  y_default
} from "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import {
  linear,
  log
} from "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import {
  roundValueAuto
} from "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import {
  selectAll_default,
  select_default
} from "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// j2/legend.js
function initLegend(tk, block) {
  if (!block.legend) return;
  if (!tk.legend) tk.legend = {};
  tk.legend.tip = new Menu({ padding: "0px" });
  const [tr, td, td0] = legend_newrow(block, getTkName(tk));
  tk.legend.headTd = td0;
  tk.tr_legend = tr;
  const table = td.append("table").style("border-spacing", "5px").style("border-collapse", "separate");
  tk.legend.table = table;
  create_type(tk, block);
}
function getTkName(tk) {
  if (tk.custom_data || (tk.diffSplice || tk.sampleName) && tk.name) return tk.name;
  return tk.sampleName || tk.dslabel;
}
function updateLegend(data, tk, block) {
  if (!tk.legend) {
    return;
  }
  update_type(tk);
}
function create_type(tk, block) {
  if (!tk.legend.type) tk.legend.type = {};
  if (!tk.legend.type.hiddenvalues) tk.legend.type.hiddenvalues = /* @__PURE__ */ new Set();
  if (tk.hiddentypes) {
    for (const c of tk.hiddentypes.split(",")) tk.legend.type.hiddenvalues.add(c);
    delete tk.hiddentypes;
  }
  tk.legend.type.row = tk.legend.table.append("tr");
  tk.legend.type.row.append("td").attr("data-testid", "sjpp-j2-legend-row-type").style("text-align", "right").style("opacity", 0.7).text(tk.deltaPsiGroups ? tk.deltaPsiGroups.label || "PSI" : "Type");
  tk.legend.type.holder = tk.legend.type.row.append("td");
}
function update_type(tk) {
  if (tk.deltaPsiGroups) return update_deltaPsi(tk);
  const type2count = /* @__PURE__ */ new Map();
  for (const j of tk.data) {
    for (const t of j.types) {
      type2count.set(t, 1 + (type2count.get(t) || 0));
    }
  }
  tk.legend.type.holder.selectAll("*").remove();
  for (const [t, c] of [...type2count].sort((i, j) => j[1] - i[1])) {
    if (!JTypes[t]) {
      console.log(`unknown splice junction event: '${t}'`);
      continue;
    }
    printCategory({
      holder: tk.legend.type.holder,
      key: t,
      label: JTypes[t].name,
      color: JTypes[t].color,
      count: c,
      testid: "sjpp-j2-legend-row-type-item",
      click: (event) => {
        const opts = [
          {
            label: "Hide",
            callback: () => {
              tk.legend.type.hiddenvalues.add(t);
            }
          },
          {
            label: "Show only",
            callback: () => {
              for (const t2 of type2count.keys()) {
                tk.legend.type.hiddenvalues.add(t2);
              }
              tk.legend.type.hiddenvalues.delete(t);
            }
          },
          {
            label: "Show all",
            isVisible: () => tk.legend.type.hiddenvalues.size,
            callback: () => {
              tk.legend.type.hiddenvalues.clear();
            }
          }
        ];
        tk.legend.tip.clear().showunder(event.target);
        for (const o of opts) {
          if (o.isVisible && o.isVisible() == false) continue;
          tk.legend.tip.d.append("div").attr("class", "sja_menuoption").attr("data-testid", `sjpp-legend-option-${o.label.toLowerCase().replace(/\s/g, "-")}`).style("border-radius", "0px").text(o.label).on("click", () => {
            o.callback();
            tk.legend.tip.hide();
            tk.load();
          });
        }
        const descDiv = tk.legend.tip.d.append("div").style("padding", "10px").style("font-size", ".8em").style("width", "150px");
        descDiv.append("span").style("color", JTypes[t].color).text(JTypes[t].name);
        descDiv.append("div").style("color", "black").text(JTypes[t].desc);
      }
    });
  }
  for (const c of tk.legend.type.hiddenvalues) {
    let loading = false;
    tk.legend.type.holder.append("div").style("display", "inline-block").attr("class", "sja_clb").style("text-decoration", "line-through").style("opacity", 0.7).text(JTypes[c].name).on("click", async (event) => {
      if (loading) return;
      loading = true;
      tk.legend.type.hiddenvalues.delete(c);
      event.target.innerHTML = "Updating...";
      await tk.load();
    });
  }
}
function update_deltaPsi(tk) {
  tk.legend.type.holder.selectAll("*").remove();
  const { case: _case, control } = tk.deltaPsiGroups;
  const categories = [
    { key: "case", label: `${_case.name} > ${control.name}`, color: _case.color },
    { key: "control", label: `${control.name} > ${_case.name}`, color: control.color },
    {
      key: void 0,
      label: tk.deltaPsiGroups.noneLabel || "Equal or missing",
      color: tk.deltaPsiGroups.noneColor || "#858585"
    }
  ];
  for (const c of categories) {
    const count = tk.data.filter((j) => j.higherPsiIn == c.key).length;
    if (!count && !c.key) continue;
    printCategory({
      holder: tk.legend.type.holder,
      key: c.key || "none",
      label: c.label,
      color: c.color,
      count,
      testid: "sjpp-j2-legend-row-type-item"
    });
  }
  if (tk.groupTest) describeGroupTest(tk);
}
function describeGroupTest(tk) {
  const { control, case: _case } = tk.deltaPsiGroups;
  const { minSamples, minShare } = tk.groupTest;
  const r = tk.groupRegion;
  const lines = [
    `How junctions are compared: for each sample, a junction's share is its reads divided by all the junction reads of its gene${r ? ` (${r.chr}:${r.start + 1}-${r.stop})` : " in view"}. Shares, not read counts, are compared, so that a gene expressed more does not by itself make its junctions differ.`,
    `The shares of ${_case.name} and ${control.name} are compared with a two-sided Wilcoxon rank-sum test, and q is the Benjamini\u2013Hochberg adjusted p over all the junctions tested.`,
    `Not tested: a junction in fewer than ${minSamples} samples, with a mean share below ${minShare * 100}% in both groups, or joining two genes or none.`,
    `Height: the difference of the groups' mean shares, in percentage points. Color: the group with the larger share, where q < ${tk.deltaPsiGroups.q}. Number in a disc: the samples with at least ${tk.readcountCutoff || 1} read${tk.readcountCutoff > 1 ? "s" : ""} of the junction.`,
    "Click a junction, then Details: the junction's share per sample, the value tested, and its read count per sample."
  ];
  tk.legend.type.holder.append("div").attr("data-testid", "sjpp-j2-legend-group-test").style("max-width", "700px").style("margin-top", "5px").style("font-size", ".8em").style("opacity", 0.8).selectAll("div").data(lines).enter().append("div").text((d) => d);
}

// j2/compareMutation.ts
var alterationQueries = ["snvindel", "cnv", "svfusion", "itd"];
function mayAddCompareMutationButton(holder, junctionTerm, tk, block, getSamples = getJunctionAndAlteredSamples) {
  if (tk.sampleName || tk.groupTw) return;
  if (!tk.termdbConfig?.variant2samples) return;
  if (!alterationQueries.some((query) => tk.termdbConfig.queries?.[query])) return;
  holder.append("button").attr("type", "button").attr("data-testid", "sjpp-junction-comparemutation").text("Compare mutation").on("click", async (event) => {
    event.currentTarget.remove();
    const div = holder.append("div").style("margin-top", "5px");
    await showAlterationTable(div, junctionTerm, tk, block, getSamples);
  });
}
async function showAlterationTable(div, junctionTerm, tk, block, getSamples) {
  const wait = div.append("div").text("Loading...");
  try {
    const alterationRequest = getAlterationRequest(tk, block);
    const sampleRows = makeSampleRows(await getSamples(junctionTerm, alterationRequest, tk));
    wait.remove();
    div.append("div").attr("data-testid", "sjpp-junction-comparemutation-summary").style("margin-bottom", "5px").text(getSummary(sampleRows, alterationRequest));
    if (!sampleRows.length) return;
    renderTable({
      div: div.append("div"),
      columns: [
        { label: "Sample", sortable: true },
        { label: "Read count", sortable: true },
        { label: "Alteration", sortable: true }
      ],
      rows: sampleRows.map((r) => r.row),
      header: { allowSort: true },
      download: { fileName: `${junctionTerm.name} alterations.tsv` },
      dataTestId: "sjpp-junction-comparemutation-table",
      // the cell of the alterations has their text, as the table downloads and sorts it: shown one per line
      afterRender: () => {
        for (const r of sampleRows) fillAlterationCell(r.row[2].__td, r.alterations);
      }
    });
  } catch (e) {
    wait.attr("data-testid", "sjpp-junction-comparemutation-error").text(`Error: ${e.message || e}`);
    console.error(e);
  }
}
function getAlterationRequest(tk, block) {
  const regions = {};
  rangequery_rglst(tk, block, regions);
  const par = { genome: block.genome.name, dslabel: tk.dslabel, rglst: regions.rglst };
  if (tk.filter0) par.filter0 = tk.filter0;
  if (tk.filterObj?.lst?.length) par.filterObj = tk.filterObj;
  const cnv = tk.termdbConfig.queries.cnv;
  for (const k of ["cnvMaxLength", "cnvGainCutoff", "cnvLossCutoff"]) if (cnv?.[k]) par[k] = cnv[k];
  return par;
}
async function getJunctionAndAlteredSamples(junctionTerm, alterationRequest, tk) {
  const [sample2readCount, sample2altered, ssmId2alteration] = await Promise.all([
    getSample2readCount(junctionTerm, tk),
    getSample2altered(alterationRequest, tk),
    getSsmId2alteration(alterationRequest, tk)
  ]);
  return { sample2readCount, sample2altered, ssmId2alteration };
}
async function getSample2readCount(junctionTerm, tk) {
  const tw = {
    $id: "readCount",
    term: tk.sampleTypes ? withSampleTypes(junctionTerm, tk) : junctionTerm,
    q: { mode: "continuous", readcountCutoff: tk.readcountCutoff }
  };
  const data = await tk.vocabApi.getAnnotatedSampleData({ terms: [tw], filter: tk.filterObj, filter0: tk.filter0 });
  if (!data) throw new Error(tk.vocabApi.tokenVerificationMessage || "no access to the data of samples");
  const sample2readCount = /* @__PURE__ */ new Map();
  for (const s of data.lst) sample2readCount.set(String(s._ref_.label), s[tw.$id].value);
  return sample2readCount;
}
async function getSample2altered(alterationRequest, tk) {
  const data = await fetchMds3({ ...alterationRequest, variant2samples: 1, get: "samples" }, tk);
  if (!Array.isArray(data.variant2samples?.samples)) throw new Error("variant2samples.samples[] is not an array");
  return new Map(data.variant2samples.samples.map((s) => [String(s.sample_id), s]));
}
async function getSsmId2alteration(alterationRequest, tk) {
  const hiddenmclasslst = JSON.stringify([dtcnv, dtitd]);
  const data = await fetchMds3({ ...alterationRequest, forTrack: 1, skewer: 1, hiddenmclasslst }, tk);
  if (!Array.isArray(data.skewer)) throw new Error("skewer[] is not an array");
  return new Map(data.skewer.map((m) => [m.ssm_id, m]));
}
async function fetchMds3(body, tk) {
  const headers = { "Content-Type": "application/json", Accept: "application/json" };
  if (tk.token) headers["X-Auth-Token"] = tk.token;
  const data = await dofetch3("termdb/mds3", { body, headers });
  if (data.error) throw new Error(data.error);
  return data;
}
function makeSampleRows(samples) {
  const sampleRows = [...samples.sample2readCount].map(([sample, readCount]) => {
    const alterations = getAlterations(samples.sample2altered.get(sample), samples.ssmId2alteration);
    const row = [
      { value: sample },
      { value: readCount },
      { value: alterations.map(getAlterationText).join("; ") }
    ];
    return { row, readCount, alterations };
  });
  sampleRows.sort(
    (a, b) => Math.sign(b.alterations.length) - Math.sign(a.alterations.length) || b.readCount - a.readCount
  );
  return sampleRows.map(({ row, alterations }) => ({ row, alterations }));
}
function getAlterations(sample, ssmId2alteration) {
  if (!sample) return [];
  let pairArrayIdx = 0;
  return sample.ssm_id_lst.map((id) => {
    const alteration = ssmId2alteration.get(id) || getAlterationOfId(id);
    if (alteration.dt != dtsv && alteration.dt != dtfusionrna) return alteration;
    return { ...alteration, pair: sample._pairArray?.[pairArrayIdx++]?.[0] };
  });
}
function getAlterationOfId(id) {
  const { dt, l } = guessSsmid(id);
  if (dt == dtsnvindel) return { dt, chr: l[0], pos: l[1], ref: l[2], alt: l[3] };
  if (dt == dtsv || dt == dtfusionrna) {
    return { dt, chr: l[1], pos: l[2], mname: l[5], class: dt == dtsv ? mclasssv : mclassfusionrna };
  }
  return { dt, chr: l[0], start: l[1], stop: l[2], class: l[3], value: l[4] };
}
function getAlterationText(m) {
  if (m.dt == dtsnvindel) return m.mname ? `${m.mname} ${mclass[m.class].label.toUpperCase()}` : getSnvindelPosition(m);
  if (m.dt == dtsv || m.dt == dtfusionrna) return `${mclass[m.class].label} ${m.mname}`;
  return getSegmentText(m);
}
function fillAlterationCell(td, alterations) {
  td.selectAll("*").remove();
  td.text("");
  for (const m of alterations) {
    const div = td.append("div").style("white-space", "nowrap");
    if (m.dt == dtsnvindel) {
      if (m.mname) print_mname(div, m);
      else div.text(getSnvindelPosition(m));
    } else if (m.dt == dtsv || m.dt == dtfusionrna) {
      if (m.pair) {
        div.append("span").text(mclass[m.class].label).style("font-size", ".8em").style("margin-right", "5px");
        printSvPair(m.pair, div);
      } else {
        div.text(getAlterationText(m));
      }
    } else {
      div.text(getSegmentText(m));
    }
  }
}
function getSnvindelPosition(m) {
  return `${m.chr}:${m.pos + 1} ${m.ref}>${m.alt}`;
}
function getSegmentText(m) {
  return `${mclass[m.class].label}${Number.isFinite(m.value) ? ` ${m.value}` : ""} (${bplen(m.stop - m.start)})`;
}
function getSummary(sampleRows, alterationRequest) {
  if (!sampleRows.length) return "No sample has this junction.";
  const locus = alterationRequest.rglst.map((r) => `${r.chr}:${r.start + 1}-${r.stop}`).join(", ");
  const n = sampleRows.length;
  const altered = sampleRows.filter((r) => r.alterations.length).length;
  const cnvLimit = alterationRequest.cnvMaxLength ? ` Copy number changes of ${bplen(alterationRequest.cnvMaxLength)} or longer are not listed.` : "";
  return `${n} sample${n > 1 ? "s have" : " has"} this junction; ${altered} of them ${altered == 1 ? "has" : "have"} an alteration in ${locus}.${cnvLimit}`;
}

// j2/mxeDiagram.ts
var clickedColor = "#99004d";
var junctionColor = "black";
var flankWidth = 40;
var fontsize = 14;
var countHeight = fontsize;
var junctionHeight = 20;
var exonHeight = 20;
var rowPad = 10;
var rowHeight = countHeight + junctionHeight + exonHeight + rowPad;
var singleRowHeight = countHeight + junctionHeight + exonHeight + junctionHeight + countHeight;
var xpad = 10;
var ypad = 10;
var labelPad = 8;
var labelFontsize = 12;
var countPlaceholder = "...";
function junctionKey(j) {
  return `${j.start}.${j.stop}.${j.strand}`;
}
function mergeMxeEvents(events) {
  const pathKey = (p) => JSON.stringify([!!p.current, p.elements.map((e) => [e.type, e.start, e.stop, "strand" in e ? e.strand : null])]);
  const merged = /* @__PURE__ */ new Map();
  for (const [i, event] of events.entries()) {
    let key;
    try {
      key = [event.gene, ...event.paths.map(pathKey).sort()].join(" ");
    } catch (_) {
      merged.set(String(i), event);
      continue;
    }
    const into = merged.get(key);
    if (!into) {
      merged.set(key, structuredClone(event));
      continue;
    }
    for (const p of event.paths) {
      const path = into.paths.find((i2) => pathKey(i2) == pathKey(p));
      path.isoforms = [.../* @__PURE__ */ new Set([...path.isoforms || [], ...p.isoforms || []])];
    }
  }
  return [...merged.values()];
}
function getMxeLayout(event, clicked) {
  const paths = resolvePaths(event, clicked);
  const x = makeScale(paths);
  const width = x.width + flankWidth * 2;
  const reversed = clicked.strand == "-";
  const toX = (pos) => reversed ? width - flankWidth - x.get(pos) : flankWidth + x.get(pos);
  const span = (a, b) => {
    const [x1, x2] = [toX(a), toX(b)];
    return x1 < x2 ? { x1, x2 } : { x1: x2, x2: x1 };
  };
  const others = /* @__PURE__ */ new Map();
  const rows = paths.map((p) => {
    const junctions = p.junctions.map((j) => {
      if (!j.isClicked) others.set(junctionKey(j), { start: j.start, stop: j.stop, strand: j.strand });
      return { ...j, ...span(j.start + 1, j.stop) };
    });
    const [left, right] = p.junctions;
    const flanks = [
      { x1: toX(left.start + 1) - (reversed ? 0 : flankWidth), x2: toX(left.start + 1) + (reversed ? flankWidth : 0) },
      { x1: toX(right.stop) - (reversed ? flankWidth : 0), x2: toX(right.stop) + (reversed ? 0 : flankWidth) }
    ];
    if (reversed) {
      junctions.reverse();
      flanks.reverse();
    }
    return {
      isoforms: p.isoforms,
      isCurrent: p.isCurrent,
      exon: { start: p.exon.start, stop: p.exon.stop, ...span(p.exon.start, p.exon.stop) },
      junctions,
      flanks
    };
  });
  rows.sort((a, b) => Number(b.isCurrent) - Number(a.isCurrent));
  return { chr: clicked.chr, rows, width, reversed, singleRow: isSingleRow(paths), others: [...others.values()] };
}
function renderMxeDiagram(layout, clicked, holder) {
  const svg = holder.append("svg").attr("data-testid", "sjpp-junction-mxe-diagram").style("display", "block");
  const g = svg.append("g").attr("transform", `translate(${xpad},${ypad})`);
  const diagram = { svg, countTexts: /* @__PURE__ */ new Map(), exonBoxes: [] };
  const self = { layout, clicked, diagram };
  let labelWidth = 0;
  let height = 0;
  if (layout.singleRow) {
    const rowG = g.append("g");
    const [current, other] = layout.rows;
    const exonMid = countHeight + junctionHeight + exonHeight / 2;
    renderPath(rowG, other, self, { down: true, flankNumbers: flanksApart(current, other) });
    renderPath(rowG, current, self, { down: false, flankNumbers: [true, true] });
    labelWidth = Math.max(
      renderPathLabel(rowG, current, layout, exonMid - labelFontsize * 0.7),
      renderPathLabel(rowG, other, layout, exonMid + labelFontsize * 0.7)
    );
    height = singleRowHeight;
  } else {
    for (const [i, row] of layout.rows.entries()) {
      const rowG = g.append("g").attr("transform", `translate(0,${i * rowHeight})`);
      renderPath(rowG, row, self, { down: false, flankNumbers: [true, true] });
      const w = renderPathLabel(rowG, row, layout, countHeight + junctionHeight + exonHeight / 2);
      labelWidth = Math.max(labelWidth, w);
    }
    height = layout.rows.length * rowHeight - rowPad;
  }
  svg.attr("width", xpad + layout.width + labelPad + Math.ceil(labelWidth) + xpad).attr("height", ypad + height + ypad);
  return diagram;
}
function setExonNumbers(exonBoxes, gms) {
  for (const box of exonBoxes) {
    const gm = gms.find((i) => i.isoform == box.isoform);
    if (!Array.isArray(gm?.exon)) continue;
    const idx = gm.exon.findIndex((e) => e[0] == box.exon.start && e[1] == box.exon.stop);
    if (idx == -1) continue;
    const number = idx + 1 + (gm.strand == "-" ? -box.flank : box.flank);
    if (number < 1 || number > gm.exon.length) continue;
    box.text.textContent = "e" + number;
  }
}
function resolvePaths(event, clicked) {
  if (!Array.isArray(event?.paths) || event.paths.length < 2) throw new Error("mxe event: paths[] of 2 or more missing");
  const flagged = event.paths.some((p) => p?.current);
  return event.paths.map((p) => {
    const el = p?.elements;
    if (!Array.isArray(el) || el.length != 3) throw new Error("mxe event: a path needs 3 elements");
    const [j1, exon, j2] = el;
    if (j1?.type != "junction" || exon?.type != "exon" || j2?.type != "junction")
      throw new Error("mxe event: the elements of a path are not junction, exon, junction");
    if (!Number.isInteger(exon.start) || !Number.isInteger(exon.stop) || exon.start >= exon.stop)
      throw new Error("mxe event: invalid exon position");
    const junctions = [j1, j2].map((j) => {
      if (j.start == void 0 && j.stop == void 0)
        return { start: clicked.start, stop: clicked.stop, strand: clicked.strand, isClicked: true };
      if (!Number.isInteger(j.start) || !Number.isInteger(j.stop) || j.start >= j.stop)
        throw new Error("mxe event: invalid junction position");
      const stranded = j.strand == "+" || j.strand == "-";
      const isClicked = j.start == clicked.start && j.stop == clicked.stop && (!stranded || j.strand == clicked.strand);
      return { start: j.start, stop: j.stop, strand: isClicked ? clicked.strand : j.strand || "?", isClicked };
    });
    if (junctions[0].start >= exon.start || junctions[1].stop <= exon.stop - 1)
      throw new Error("mxe event: the exon of a path is not between its junctions");
    return {
      isoforms: Array.isArray(p.isoforms) ? p.isoforms : [],
      // when no path is flagged, the one of the junction without coordinates
      isCurrent: flagged ? !!p.current : j1.start == void 0 || j2.start == void 0,
      exon: { start: exon.start, stop: exon.stop },
      junctions
    };
  });
}
function isSingleRow(paths) {
  if (paths.length != 2) return false;
  const [a, b] = paths;
  if (Math.min(a.exon.stop, b.exon.stop) > Math.max(a.exon.start, b.exon.start)) return false;
  const start = Math.min(a.exon.start, b.exon.start);
  const stop = Math.max(a.exon.stop, b.exon.stop);
  return paths.every((p) => p.junctions[0].start + 1 <= start && p.junctions[1].stop >= stop);
}
function makeScale(paths) {
  const boundaries = /* @__PURE__ */ new Set();
  for (const p of paths) {
    boundaries.add(p.exon.start).add(p.exon.stop);
    for (const j of p.junctions) boundaries.add(j.start + 1).add(j.stop);
  }
  const sorted = [...boundaries].sort((a, b) => a - b);
  const pos2x = /* @__PURE__ */ new Map();
  let x = 0;
  for (const [i, pos] of sorted.entries()) {
    if (i > 0) x += gapWidth(pos - sorted[i - 1]);
    pos2x.set(pos, x);
  }
  return { width: x, get: (pos) => pos2x.get(pos) };
}
function gapWidth(bp) {
  return Math.round(14 + 8 * Math.log10(Math.max(1, bp)));
}
function flanksApart(current, other) {
  return [0, 1].map((i) => other.flanks[i].x2 <= current.flanks[i].x1 || other.flanks[i].x1 >= current.flanks[i].x2);
}
function renderPath(g, row, self, opts) {
  const { layout, clicked, diagram } = self;
  const exonY = countHeight + junctionHeight;
  const isoform = row.isoforms[0];
  const box = (s, filled, flank, numbered) => {
    const rect = g.append("rect").attr("x", s.x1).attr("y", exonY).attr("width", s.x2 - s.x1).attr("height", exonHeight).attr("fill", filled ? exoncolor : "white").attr("stroke", filled ? "none" : exoncolor).attr("shape-rendering", "crispEdges");
    if (!numbered || !isoform) return rect;
    const text = g.append("text").attr("data-testid", "sjpp-junction-mxe-exonnumber").attr("x", (s.x1 + s.x2) / 2).attr("y", exonY + exonHeight / 2).attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("font-size", fontsize).attr("fill", filled ? "white" : exoncolor).attr("pointer-events", "none");
    diagram.exonBoxes.push({
      isoform,
      exon: { start: row.exon.start, stop: row.exon.stop },
      // as drawn to as on the genome
      flank: layout.reversed && flank ? -flank : flank,
      text: text.node()
    });
    return rect;
  };
  box(row.flanks[0], true, -1, opts.flankNumbers[0]);
  box(row.flanks[1], true, 1, opts.flankNumbers[1]);
  box(row.exon, row.isCurrent, 0, true).attr("data-testid", "sjpp-junction-mxe-exon").append("title").text(`Exon ${layout.chr}:${row.exon.start + 1}-${row.exon.stop}`);
  const baseY = opts.down ? exonY + exonHeight : exonY;
  const tipY = opts.down ? baseY + junctionHeight : countHeight;
  for (const j of row.junctions) {
    const mid = (j.x1 + j.x2) / 2;
    g.append("path").attr("d", `M${j.x1},${baseY}L${mid},${tipY}L${j.x2},${baseY}`).attr("fill", "none").attr("stroke", j.isClicked ? clickedColor : junctionColor).append("title").text(`Junction ${layout.chr}:${j.start + 1}-${j.stop + 1}${j.isClicked ? ", this junction" : ""}`);
    const text = g.append("text").text(j.isClicked ? clicked.medianReadCount ?? "?" : countPlaceholder).attr("data-testid", "sjpp-junction-mxe-count").attr("x", mid).attr("y", opts.down ? tipY + 2 : tipY - 2).attr("dominant-baseline", opts.down ? "hanging" : "auto").attr("text-anchor", "middle").attr("font-size", fontsize).attr("font-family", font).attr("fill", j.isClicked ? clickedColor : junctionColor);
    if (j.isClicked) continue;
    const key = junctionKey(j);
    if (!diagram.countTexts.has(key)) diagram.countTexts.set(key, []);
    diagram.countTexts.get(key).push(text.node());
  }
}
function renderPathLabel(g, row, layout, y) {
  const more = row.isoforms.length - 1;
  const label = (row.isoforms[0] || "") + (more > 0 ? ` +${more} more` : "");
  const text = g.append("text").text(label).attr("data-testid", "sjpp-junction-mxe-label").attr("x", layout.width + labelPad).attr("y", y).attr("dominant-baseline", "central").attr("font-size", labelFontsize).attr("font-family", font);
  if (more > 0) text.append("title").text(row.isoforms.join(", "));
  return text.node().getBBox?.().width || label.length * labelFontsize * 0.55;
}

// j2/render.js
var minfontsize = 12;
var lineopacity = 0.5;
var discopacity = 0.5;
function renderTk(data, tk, block) {
  if (data) {
    tk.rows.jug.yAxisKey = getYAxisKey(data, tk);
    tk.rows.heatmap.data = data.matrix;
    tk.totalJunctionCount = data.totalCount;
    if (data.junctions?.length == 0) {
      tk.data = [];
      tk.leftlabels?.doms?.jug?.text(junctionCountLabel(0, tk));
      renderHeatmap(tk, block);
      return;
    }
    if (tk.rows.jug.yAxisKey == "medianReadCount" && !Number.isFinite(data.maxReadCount))
      throw new Error("data.maxReadCount is not number");
    if (rawdata2track(data.junctions, tk, block)) {
      tk.data = [];
      data.junctions = [];
      tk.leftlabels.doms.jug.text(junctionCountLabel(0, tk));
      renderHeatmap(tk, block);
      return;
    }
  } else {
  }
  tk.leftlabels.doms.jug.text(junctionCountLabel(tk.data.length, tk));
  const viewpxwidth = block.width + block.subpanels.reduce((i, j) => i + j.leftpad + j.width, 0);
  setColor(tk);
  tk.rows.jug.g.selectAll("*").remove();
  const mg = tk.rows.jug.g;
  tk.data.sort((a, b) => {
    return a._x - b._x;
  });
  setDiscRadius(tk, mg);
  tk.rows.jug.yscale = tk.rows.jug.yAxisKey == "medianReadCount" ? (tk.yscaleUseLog ? log() : linear()).domain([
    tk.readcountCutoff || 1,
    tk.data.reduce((max, j) => Math.max(max, j.readcountBoxplot?.[4] ?? j.medianReadCount), 0)
  ]) : linear().domain([
    0,
    getYDomainMax(
      tk.rows.jug.yAxisKey,
      tk.data.map((j) => yValue(j, tk))
    )
  ]).nice();
  tk.rows.jug.yscale.range([tk.rows.jug.axisheight, getYRangeTop(tk)]);
  for (const j of tk.data) {
    if (j.axisy == void 0) {
      j.axisy = tk.rows.jug.axisheight - tk.rows.jug.yscale(yValue(j, tk));
    }
  }
  tk.rows.jug.height = tk.rows.jug.axisheight + tk.rows.jug.neckheight + tk.rows.jug.legheight;
  mg.attr("transform", `translate(0,${tk.pointDown ? 0 : tk.rows.jug.height})`);
  {
    const dir = jugDirection(tk);
    const axisStart = tk.rows.jug.legheight + tk.rows.jug.neckheight;
    const axisEnd = axisStart + tk.rows.jug.axisheight;
    mg.append("line").attr("x1", 0).attr("y1", dir * axisEnd).attr("y2", dir * axisEnd).attr("x2", viewpxwidth).attr("stroke", "#858585").attr("stroke-opacity", 0.2).attr("shape-rendering", "crispEdges");
    mg.append("line").attr("x1", 0).attr("y1", dir * axisStart).attr("y2", dir * axisStart).attr("x2", viewpxwidth).attr("stroke", "#858585").attr("stroke-opacity", 0.2).attr("shape-rendering", "crispEdges");
    const [minv, maxv] = tk.rows.jug.yscale.domain();
    let v = 10;
    while (v <= minv) v *= 10;
    while (tk.rows.jug.yAxisKey == "medianReadCount" && v <= maxv) {
      const y = dir * (axisEnd - tk.rows.jug.yscale(v));
      mg.append("line").attr("x1", 0).attr("y1", y).attr("y2", y).attr("x2", viewpxwidth).attr("stroke", "#858585").attr("stroke-opacity", 0.2).attr("stroke-dasharray", "4,4").attr("shape-rendering", "crispEdges");
      v *= 10;
    }
  }
  const jug = mg.selectAll().data(tk.data).enter().append("g").attr("class", "sja_jug").attr("transform", (d) => set_jug(d)).each(function(j) {
    j.jugg = this;
  });
  jug.append("line").attr("stroke", (d) => d.color).attr("x1", (d) => set_leg_x1(d)).attr("y2", jugDirection(tk) * tk.rows.jug.legheight).attr("stroke-opacity", lineopacity).attr("class", "sja_jug_leg1").each(function(d) {
    d.leg1 = this;
  });
  jug.append("line").attr("stroke", (d) => d.color).attr("x2", (d) => set_leg_x2(d)).attr("y1", jugDirection(tk) * tk.rows.jug.legheight).attr("stroke-opacity", lineopacity).attr("class", "sja_jug_leg2").each(function(d) {
    d.leg2 = this;
  });
  const jug2 = jug.append("g").attr("class", "sja_jug_jug2").attr("transform", (d) => set_jug2(d, tk));
  jug2.append("line").attr("stroke", (d) => d.color).attr("class", "sja_jug_stem").attr("stroke-dasharray", "2,2").attr("shape-rendering", "crispEdges").attr("y1", (d) => -jugDirection(tk) * d.radius).attr("y2", (d) => {
    return -jugDirection(tk) * (tk.rows.jug.neckheight + d.axisy);
  }).attr("stroke-opacity", lineopacity).each(function(d) {
    d.stem = this;
  });
  jug2.append("circle").each(function(d) {
    d.disc = this;
  }).attr("r", (d) => d.radius).attr("fill", (d) => d.color).attr("stroke", "white").attr("fill-opacity", discopacity);
  jug2.filter((d) => d.sampleCount > 1).append("text").text((d) => d.sampleCount).attr("font-size", (d) => Math.max(minfontsize, d.radius)).attr("class", "sja_jug_discnum").attr("fill", "white").attr("font-family", "Arial").attr("text-anchor", "middle").attr("dominant-baseline", "central");
  jug2.append("circle").attr("r", (d) => d.radius).attr("stroke", (d) => d.color).attr("fill", "white").attr("fill-opacity", 0).attr("stroke-opacity", 0).on("mouseover", (event, d) => {
    event.stopPropagation();
    select_default(d.disc).attr("fill-opacity", 0.8);
    select_default(d.stem).attr("stroke-opacity", 1);
    select_default(d.leg1).attr("stroke-opacity", 1);
    select_default(d.leg2).attr("stroke-opacity", 1);
    mouseoverSpanBackground(d, tk, block, viewpxwidth);
    mouseoverBoxplot(d, tk);
    const col = tk.rows.heatmap.colOf?.get(d);
    if (col !== void 0) tk.rows.heatmap.highlight?.(col);
    showTipBesideDisc(tk.hovertip, event);
    showOneJunction(d, tk, tk.hovertip.d, block);
  }).on("mouseout", (event, d) => {
    tk.hovertip.hide();
    tk.rows.heatmap.highlight?.(-1);
    tk.pica.g.selectAll("*").remove();
    block.cursorhlbar.attr("fill", block.cursorhlbarFillColor);
    select_default(d.disc).attr("fill-opacity", discopacity);
    select_default(d.stem).attr("stroke-opacity", lineopacity);
    select_default(d.leg1).attr("stroke-opacity", lineopacity);
    select_default(d.leg2).attr("stroke-opacity", lineopacity);
  }).on("mousedown", (event) => {
    event.stopPropagation();
  }).on("mousemove", (event) => {
    event.stopPropagation();
  }).on("click", (event, d) => {
    tk.hovertip.hide();
    showTipBesideDisc(tk.itemtip, event);
    showOneJunction(d, tk, tk.itemtip.d.append("div"), block, true);
  });
  renderHeatmap(tk, block);
  doForceLayout(tk, block, viewpxwidth).then(() => {
    set_all(tk);
    renderHeatmap(tk, block);
    tk.rows.jug.axis.selectAll(".sjpp-j2-ytitle").remove();
    const yTitle = getYAxisTitle(tk.rows.jug.yAxisKey, tk);
    const axisBottom = tk.pointDown ? tk.rows.jug.height : tk.rows.jug.axisheight;
    if (yTitle)
      tk.rows.jug.axis.append("text").attr("class", "sjpp-j2-ytitle").attr("text-anchor", "start").attr("transform", `translate(-8, ${axisBottom}) rotate(-90)`).text(yTitle);
    const tickCount = tk.rows.jug.yAxisKey ? Math.floor(tk.rows.jug.axisheight / 20) : 0;
    const yAxis = axisRight().scale(sectionYscale(tk)).ticks(tickCount, tk.rows.jug.yAxisKey == "medianReadCount" ? ".0f" : void 0);
    if (tk.rows.jug.yAxisKey == "medianReadCount")
      yAxis.tickValues(tk.rows.jug.yscale.ticks(tickCount).filter(Number.isInteger));
    axisstyle({
      axis: tk.rows.jug.axis.transition().call(yAxis),
      color: "black",
      showline: true
    });
  });
}
function renderHeatmap(tk, block) {
  const jug = tk.rows.jug;
  const cols = [];
  const matrix = tk.rows.heatmap.data;
  if (tk.sampleHeatmap && matrix && tk.data?.length) {
    const byKey = new Map(tk.data.map((j) => [j.chr + "." + j.start + "." + j.stop + "." + j.strand, j]));
    for (const m of matrix.junctions) {
      const j = byKey.get(m.chr + "." + m.start + "." + m.stop + "." + m.strand);
      if (j) cols.push({ j, readcounts: m.readcounts });
    }
    cols.sort((a, b) => a.j.x - b.j.x);
  }
  tk.rows.heatmap.colOf = new Map(cols.map((c, i) => [c.j, i]));
  if (!cols.length && !locusHeatmapHeight(tk)) return;
  const n = cols.length ? cols[0].readcounts.length : 0;
  const weight = Array.from({ length: n }, (_, i) => cols.reduce((sum, c) => sum + c.readcounts[i], 0));
  const idx = weight.map((_, i) => i).sort((a, b) => weight[b] - weight[a]);
  const max = Math.max(1, ...cols.flatMap((c) => c.readcounts));
  const coord = (j) => `${j.chr}:${j.start + 1}-${j.stop + 1} ${j.strand}`;
  const h = renderLocusHeatmap(tk, block, {
    rows: idx.map((i) => String(matrix.samples?.[i] ?? "")),
    cols: cols.map((c) => {
      const col = { values: idx.map((i) => Math.log(c.readcounts[i] + 1) / Math.log(max + 1)) };
      if (!tk.pointDown) {
        col.x = c.j.x;
        col.dy = jug.axisheight - c.j.axisy - c.j.radius;
      }
      return col;
    }),
    color: (v) => v ? Blues_default(0.15 + 0.85 * v) : "white",
    missingColor: "white",
    note: [`${n} samples`, `${cols.length} most frequent junctions`, `read count 0 to ${max}, log scale`],
    onHover: (event, col, row) => {
      const c = cols[col];
      tk.data.forEach((j) => select_default(j.disc).attr("fill-opacity", j == c.j ? 0.9 : discopacity));
      tk.hovertip.clear();
      const table = table2col({ holder: tk.hovertip.d });
      if (row >= 0 && matrix.samples) table.addRow("Sample", matrix.samples[idx[row]]);
      table.addRow("Junction", coord(c.j));
      if (row >= 0) table.addRow("Read count", c.readcounts[idx[row]]);
      table.addRow("Samples", c.j.sampleCount);
      tk.hovertip.show(event.clientX, event.clientY);
    },
    onOut: () => {
      tk.hovertip.hide();
      tk.data.forEach((j) => select_default(j.disc).attr("fill-opacity", discopacity));
    }
  });
  select_default(jug.g.node().parentNode).attr("transform", `translate(0,${h})`);
  tk.leftlabels.g.attr("transform", `translate(0,${17 + h})`);
}
function discCount(j, tk) {
  return (tk.sampleName ? j.medianReadCount : j.sampleCount) ?? 1;
}
function setDiscRadius(tk, mg) {
  const maxcount = tk.data.reduce((max, j) => Math.max(max, discCount(j, tk)), 0);
  const radius = 5;
  let mrd = 0;
  const w = Math.pow(radius, 2) * Math.PI;
  if (maxcount <= 10) {
    mrd = w * maxcount * 0.9;
  } else if (maxcount <= 100) {
    mrd = w * 10;
  } else if (maxcount <= 1e3) {
    mrd = w * 14;
  } else {
    mrd = w * 20;
  }
  const sf_discradius = linear().domain([1, maxcount * 0.5 + 0.1, maxcount * 0.6 + 0.1, maxcount * 0.7 + 0.1, maxcount * 0.8 + 0.1, maxcount]).range([w, w + (mrd - w) * 0.8, w + (mrd - w) * 0.85, w + (mrd - w) * 0.9, w + (mrd - w) * 0.95, mrd]);
  let maxradius = 0;
  for (const j of tk.data) {
    j.radius = Math.sqrt(sf_discradius(discCount(j, tk)) / Math.PI);
    if (j.sampleCount > 1) {
      mg.append("text").attr("font-family", "Arial").attr("font-size", Math.max(minfontsize, j.radius)).text(j.sampleCount).each(function() {
        const b = this.getBBox();
        const newrad = Math.sqrt(Math.pow(b.width, 2) + Math.pow(b.height, 2)) / 2;
        j.radius = Math.max(j.radius, newrad);
      }).remove();
    }
    j.rimwidth = j.rimcount ? Math.max(2, j.radius / 6) : 0;
    j.radius2 = j.radius + j.rimwidth + (j.rimwidth > 0 ? 1 : 0);
    maxradius = Math.max(maxradius, j.radius2);
  }
  tk.maxradius = maxradius;
}
function rawdata2track(raw, tk, block) {
  const viewpxwidth = block.width + block.subpanels.reduce((i, j) => i + j.leftpad + j.width, 0);
  const junctions = [];
  for (const j of raw) {
    if (j.sv && j.chr == j.sv.mate.chr) {
      if (j.start > j.sv.mate.start) {
        const p = j.start;
        j.start = j.stop = j.sv.mate.start;
        j.sv.mate.start = j.sv.mate.stop = p;
        const q = j.strand;
        j.strand = j.sv.mate.strand;
        j.sv.mate.strand = q;
      }
    }
    const e = j2block(j, block, viewpxwidth);
    if (e) {
      console.log(
        "junction not in view range: " + j.chr + ":" + j.start + "-" + (j.sv ? j.sv.mate.chr + ":" + j.sv.mate.start : j.stop)
      );
      continue;
    }
    junctions.push(j);
  }
  if (tk.data) {
    const map = /* @__PURE__ */ new Map();
    tk.data.forEach((j) => map.set(j.chr + "." + j.start + "." + j.stop + "." + j.strand, j));
    const pannedpx = Number.isInteger(block.pannedpx) ? block.pannedpx : 0;
    for (const i of junctions) {
      const j = map.get(i.chr + "." + i.start + "." + i.stop + "." + i.strand);
      if (j) {
        i.x = j.x + pannedpx;
        i.axisy = j.axisy;
      }
    }
  }
  if (junctions.length == 0) {
    return "no junctions in view range";
  }
  tk.data = junctions;
}
function showTipBesideDisc(tip, event) {
  const p = event.target.getBoundingClientRect();
  tip.clear().show(p.right, p.top - 50);
  if (window.innerWidth - p.right < 200) {
    tip.d.style("left", null).style("right", window.innerWidth - p.left - window.scrollX + tip.offsetX + "px");
  }
}
function junctionCountLabel(n, tk) {
  const total = tk.totalJunctionCount;
  const hasTotal = Number.isInteger(total);
  return `${hasTotal ? n + "/" + total : n} junction${(hasTotal ? total : n) == 1 ? "" : "s"}`;
}
function j2block(j, block, viewpxwidth) {
  let starthit;
  let stophit;
  {
    const l = block.seekcoord(j.chr, j.start);
    for (const hit of l) {
      if (hit.ridx != void 0 && block.subpanels) {
        if (hit.x < 0 || hit.x > block.width) {
          continue;
        }
      }
      starthit = hit;
    }
  }
  {
    const l = block.seekcoord(j.sv ? j.sv.mate.chr : j.chr, j.sv ? j.sv.mate.start : j.stop);
    for (const hit of l) {
      if (hit.ridx != void 0 && block.subpanels) {
        if (hit.x < 0 || hit.x > block.width) {
          continue;
        }
      }
      stophit = hit;
    }
  }
  const startMapped = !!starthit, stopMapped = !!stophit;
  if (starthit) {
    if (!stophit) {
      stophit = starthit;
    }
  } else {
    if (stophit) {
      starthit = stophit;
    } else {
      return true;
    }
  }
  const startout = !startMapped || starthit.x < 0 || starthit.x > viewpxwidth;
  const stopout = !stopMapped || stophit.x < 0 || stophit.x > viewpxwidth;
  if (startout && stopout) {
    return true;
  }
  j.startOut = startout;
  j.stopOut = stopout;
  j.x0 = starthit.x;
  j.x1 = stophit.x;
  j.x = (j.x0 + j.x1) / 2;
  j._x = j.x;
  return false;
}
function yValue(j, tk) {
  if (tk.rows.jug.yAxisKey == "psi") return Number.isFinite(j.psi) ? j.psi : 0;
  return tk.rows.jug.yAxisKey ? j[tk.rows.jug.yAxisKey] : 0;
}
function getYAxisKey(data, tk) {
  if (data.groups) return "absDeltaPsi";
  if (!tk.custom_data) return tk.diffSplice && !tk.psiError ? tk.yAxis : "medianReadCount";
  if (data.junctions.every((j) => Number.isFinite(j.negLog10p))) return "negLog10p";
  if (data.junctions.every((j) => Number.isFinite(j.absDeltaPsi))) return "absDeltaPsi";
  return Number.isFinite(data.maxReadCount) ? "medianReadCount" : void 0;
}
function getYAxisTitle(yAxisKey, tk) {
  if (yAxisKey == "psi") return "PSI";
  if (yAxisKey == "absDeltaPsi" && tk.groupTw && !tk.custom_data) return "|\u0394 share|, points";
  if (yAxisKey == "negLog10p") return "-log10(p)";
  if (yAxisKey == "absDeltaPsi") return "|\u0394PSI|";
}
function getYDomainMax(yAxisKey, values) {
  if (yAxisKey == "psi") return 1;
  const max = Math.max(0, ...values);
  return yAxisKey == "absDeltaPsi" ? max || 1 : Math.max(1, max);
}
function getYRangeTop(tk) {
  const y = tk.rows.jug.yscale.range([tk.rows.jug.axisheight, 0]);
  return tk.data.reduce((top, j) => y(yValue(j, tk)) < j.radius2 ? Math.max(top, j.radius2) : top, 0);
}
function setColor(tk) {
  for (const j of tk.data) {
    delete j.color;
    const d = tk.deltaPsiGroups && j.psi_case != null && j.psi_control != null ? j.psi_case - j.psi_control : 0;
    j.higherPsiIn = d > 0 ? "case" : d < 0 ? "control" : void 0;
    if (j.higherPsiIn) {
      j.color = tk.deltaPsiGroups[j.higherPsiIn].color;
    } else if (tk.deltaPsiGroups || tk.custom_data && !j.types.length) {
      j.color = tk.deltaPsiGroups?.noneColor || "#858585";
    } else {
      j.color = JTypes[j.types[0]]?.color;
      if (j.color == void 0) throw new Error("unknown j.type");
    }
  }
}
function set_jug(d) {
  return "translate(" + d.x + ",0)";
}
function set_leg_x1(d) {
  return d.x0 - d.x;
}
function set_leg_x2(d) {
  return d.x1 - d.x;
}
function set_jug2(d, tk) {
  return `translate(0,${jugDirection(tk) * (tk.rows.jug.legheight + tk.rows.jug.neckheight + d.axisy)})`;
}
function jugDirection(tk) {
  return tk.pointDown ? 1 : -1;
}
function sectionYscale(tk) {
  const { yscale, height } = tk.rows.jug;
  return tk.pointDown ? yscale.copy().range(yscale.range().map((y) => height - y)) : yscale;
}
function set_all(tk) {
  const mg = tk.rows.jug;
  tk.data.forEach((j) => j.axisy = mg.axisheight - mg.yscale(yValue(j, tk)));
  const dur = 500;
  const dir = jugDirection(tk);
  mg.g.selectAll(".sja_jug_leg1").transition().duration(dur).attr("y2", dir * mg.legheight).attr("x1", (d) => set_leg_x1(d));
  mg.g.selectAll(".sja_jug_leg2").transition().duration(dur).attr("y1", dir * mg.legheight).attr("x2", (d) => set_leg_x2(d));
  mg.g.selectAll(".sja_jug_jug2").transition().duration(dur).attr("transform", (d) => set_jug2(d, tk));
  mg.g.selectAll(".sja_jug").transition().duration(dur).attr("transform", (d) => set_jug(d));
  mg.g.selectAll(".sja_jug_stem").transition().duration(dur).attr("y2", (d) => -dir * (mg.neckheight + d.axisy));
}
function doForceLayout(tk, block, viewpxwidth) {
  const nodes = [];
  let sumdiscwidth = 0;
  tk.data.map((j) => {
    let tox;
    if (j.x0 < 0) {
      tox = j.x1 - j.radius2 * 2;
    } else if (j.x1 > viewpxwidth) {
      tox = j.x0 + j.radius2 * 2;
    } else {
      tox = j._x;
    }
    nodes.push({
      junction: j,
      tox,
      x: tox,
      y: tk.rows.jug.axisheight - tk.rows.jug.yscale(yValue(j, tk))
    });
    sumdiscwidth += j.radius2 * 2;
  });
  nodes.sort((i, j) => i.tox - j.tox);
  nodes.forEach((n, i) => n.index = i);
  const collidestrength = sumdiscwidth <= viewpxwidth ? 1 : viewpxwidth / sumdiscwidth;
  return new Promise((resolve, reject) => {
    simulation_default(nodes).force(
      "y",
      y_default((d) => {
        return tk.rows.jug.axisheight - tk.rows.jug.yscale(yValue(d.junction, tk));
      }).strength(1)
    ).force("x", x_default((d) => d.tox).strength(0.1)).force(
      "collide",
      collide_default((d) => {
        return d.junction.radius2 + 2;
      }).strength(collidestrength)
    ).alphaMin(0.5).on("end", () => {
      nodes.forEach((n) => {
        n.junction.x = n.x;
      });
      resolve();
    });
  });
}
function mouseoverSpanBackground(j, tk, block, viewpxwidth) {
  let xleft = Math.min(j.x0, j.x1);
  let xright = Math.max(j.x0, j.x1);
  if (block.usegm && block.usegm.strand == "-") {
    xleft = j.x1;
    xright = j.x0;
  }
  if (xleft >= 0 && xright <= viewpxwidth) {
    block.cursorhlbar.attr("x", block.leftheadw + block.lpad + xleft).attr("y", 0).attr("width", xright - xleft).attr("height", block.totalheight()).attr("fill", "url(#" + tk.gradient4spanBackground.mid.id + ")");
    return;
  }
  const boxwidth = 50;
  if (xleft >= 0) {
    block.cursorhlbar.attr("x", block.leftheadw + block.lpad + xleft).attr("fill", "url(#" + tk.gradient4spanBackground.left.id + ")");
  } else {
    block.cursorhlbar.attr("x", block.leftheadw + block.lpad + xright - boxwidth).attr("fill", "url(#" + tk.gradient4spanBackground.right.id + ")");
  }
  block.cursorhlbar.attr("y", 0).attr("width", boxwidth).attr("height", block.totalheight());
}
function mouseoverBoxplot(j, tk) {
  if (!j.readcountBoxplot || tk.rows.jug.yAxisKey != "medianReadCount") return;
  const color = "black";
  const yscale = sectionYscale(tk);
  const p5 = yscale(j.readcountBoxplot[0]);
  const p25 = yscale(j.readcountBoxplot[1]);
  const p50 = yscale(j.readcountBoxplot[2]);
  const p75 = yscale(j.readcountBoxplot[3]);
  const p95 = yscale(j.readcountBoxplot[4]);
  const w = 10;
  tk.pica.g.selectAll("*").remove();
  tk.pica.g.attr("transform", "translate(" + j.x + "," + (locusHeatmapHeight(tk) + p50) + ")");
  const g = tk.pica.g.append("g").attr("transform", "translate(" + (-5 - w - j.radius2) + ",0)");
  g.append("line").attr("x1", w / 2).attr("x2", w / 2).attr("y1", p95 - p50).attr("y2", p5 - p50).attr("stroke", color).attr("shape-rendering", "crispEdges");
  g.append("line").attr("x1", 0).attr("x2", w).attr("y1", p5 - p50).attr("y2", p5 - p50).attr("stroke", color).attr("shape-rendering", "crispEdges");
  g.append("line").attr("x1", 0).attr("x2", w).attr("y1", p95 - p50).attr("y2", p95 - p50).attr("stroke", color).attr("shape-rendering", "crispEdges");
  g.append("rect").attr("y", Math.min(p25, p75) - p50).attr("width", w).attr("height", Math.abs(p25 - p75)).attr("stroke", color).attr("fill", "white").attr("shape-rendering", "crispEdges");
  if (Math.abs(p25 - p75) > 3) {
    g.append("line").attr("x2", w).attr("stroke", color).attr("shape-rendering", "crispEdges");
  }
}
function showOneJunction(j, tk, holder, block, isClickMenu = false) {
  const table = table2col({ holder, margin: "0px" });
  {
    const [t1, t2] = table.addRow();
    t1.text("Junction");
    const div = t2.append("div");
    const pos = (text, out) => out ? `<span style="background-color:black;color:white;padding:0px 2px;">${text}</span>` : text;
    if (!j.sv || j.chr == j.sv.mate.chr) {
      const stop = j.sv ? j.sv.mate.start : j.stop;
      div.html(
        bplen(Math.abs(j.start - stop)) + ' <span style="font-size:.8em;">' + j.chr + ":" + pos(j.start + 1, j.startOut) + "-" + pos(stop + 1, j.stopOut) + "</span>"
      );
    } else {
      div.html(
        '<span style="font-size:.8em;">' + pos(j.chr + ":" + (j.start + 1), j.startOut) + "-" + pos(j.sv.mate.chr + ":" + (j.sv.mate.start + 1), j.stopOut) + "</span>"
      );
    }
    const d2 = t2.append("div");
    if (j.strand) {
      d2.append("span").attr("class", "sja_mcdot").style("padding", "1px 5px").style("background-color", "#555").style("margin-right", "5px").text(j.strand);
    }
    if (j.info.site) {
      d2.append("span").style("font-size", ".7em").style("margin-right", "5px").text(j.info.site);
    }
    for (const t of j.types) {
      d2.append("span").attr("class", "sja_mcdot").style("padding", "1px 5px").style("background-color", JTypes[t]?.color || "black").style("margin-right", "5px").text(JTypes[t]?.name || "?");
    }
  }
  if (Number.isFinite(j.p)) table.addRow("p-value", roundValueAuto(j.p));
  if (Number.isFinite(j.q)) table.addRow("q-value", roundValueAuto(j.q));
  const [psiControl, psiCase] = j.groupShares || [j.psi_control, j.psi_case];
  if (j.groupShares || "psi_control" in j || "psi_case" in j) {
    const psi = (v) => v == null ? "NA" : j.groupShares ? `${roundValueAuto(v * 100)}%` : roundValueAuto(v);
    const label = j.gene ? `Share of ${j.gene} junction reads` : tk.deltaPsiGroups?.label || "PSI";
    table.addRow(`${label}, ${tk.deltaPsiGroups?.control.name || "control"}`, psi(psiControl));
    table.addRow(`${label}, ${tk.deltaPsiGroups?.case.name || "case"}`, psi(psiCase));
    if (psiControl != null && psiCase != null)
      table.addRow(
        j.groupShares ? "Difference" : "\u0394PSI",
        j.groupShares ? `${roundValueAuto((psiCase - psiControl) * 100)} percentage points` : roundValueAuto(psiCase - psiControl)
      );
  }
  if ("psi" in j) {
    table.addRow("PSI", j.psi == null ? "NA" : roundValueAuto(j.psi));
    if (j.events) table.addRow("Event", j.events);
    if (j.splicing_class) table.addRow("Splicing class", j.splicing_class);
  }
  let samplesCell;
  if (Number.isFinite(j.medianReadCount)) {
    const [t1, t2] = table.addRow();
    if (!(j.sampleCount > 1)) {
      t1.text("Sample");
      const sndiv = t2.append("div");
      sndiv.text(j.sampleName || "single sample");
      t2.append("div").html(j.medianReadCount + ' <span style="font-size:.7em">read count</span>');
    } else {
      t1.text("Samples");
      t2.append("div").html(`${j.sampleCount} <span style="font-size:.7em">samples</span>
			<br>${j.medianReadCount} <span style="font-size:.7em">median read count</span>`);
    }
    samplesCell = t2;
  }
  if (isClickMenu && tk.massApp) {
    const buttonCell = samplesCell ? samplesCell.append("div") : table.addRow()[1];
    const share = tk.groupTw && j.gene && tk.groupRegion ? makeJunctionTerm(j, junctionShareMeasure, tk.groupRegion) : null;
    addTermButtons(buttonCell, tk, makeJunctionTerm(j), "sjpp-junction", share);
  }
  if (isClickMenu && samplesCell) mayAddCompareMutationButton(samplesCell.append("div"), makeJunctionTerm(j), tk, block);
  if (j.IR) {
    const [t1, t2] = table.addRow();
    t1.text("Intron retention");
    const n = j.IR.sampleCount;
    t2.append("div").html(`${n} <span style="font-size:.7em">sample${n > 1 ? "s" : ""}</span>`);
    t2.append("div").html(
      `${roundValueAuto(j.IR.medianRatio)} <span style="font-size:.7em">${n > 1 ? "median " : ""}IR ratio</span>`
    );
    if (isClickMenu && tk.massApp) addTermButtons(t2.append("div"), tk, makeJunctionTerm(j, JT_ir), "sjpp-junction-ir");
  }
  const type2elst = /* @__PURE__ */ new Map();
  for (const e of j.info?.events || []) {
    if (e.type == JT_ir) continue;
    if (!type2elst.has(e.type)) type2elst.set(e.type, []);
    type2elst.get(e.type).push(e);
  }
  const endInGene = ["exonleft", "exonleftin", "intronleft", "exonright", "exonrightin", "intronright"].some(
    (k) => j.info?.[k]?.length
  );
  const hasDiagram = type2elst.size > 0 || endInGene;
  if (!isClickMenu) {
    if (hasDiagram)
      holder.append("div").style("font-size", ".7em").style("opacity", 0.7).text("Click the junction to show diagrams.");
    return;
  }
  for (const [type, elst] of type2elst) {
    if (type == JT_mxe) listMxeEvents(elst, table, j, tk, block);
    else listAllEvents(elst, table, j, tk, block);
  }
  if (type2elst.size == 0 && j.info && Object.keys(j.info).length) {
    const [t1, t2] = table.addRow();
    t1.text("Diagram");
    showJunctionDiagram(j, tk, t2);
  }
}
function makeJunctionTerm(j, measure, region) {
  const position = `${j.chr}:${j.start + 1}-${j.stop + 1}`;
  const term = {
    type: TermTypes.JUNCTION,
    id: `${j.chr}:${j.start}-${j.stop}:${j.strand}`,
    name: j.name || `${position} (${j.strand})`,
    chr: j.chr,
    start: j.start,
    stop: j.stop,
    strand: j.strand,
    info: j.info || {}
  };
  if (measure == JT_ir) {
    term.measure = JT_ir;
    term.id += `:${JT_ir}`;
    term.name += " IR ratio";
  } else if (measure == junctionShareMeasure) {
    if (!j.gene || !region) throw new Error("a junction share term needs the gene and region");
    term.measure = junctionShareMeasure;
    term.gene = j.gene;
    term.region = { chr: region.chr, start: region.start, stop: region.stop };
    term.id += `:${junctionShareMeasure}`;
    term.name += `, % of ${j.gene} junction reads`;
  } else if (measure) {
    throw new Error(`invalid junction term measure='${measure}'`);
  }
  return term;
}
function addTermButtons(holder, tk, term, testidPrefix, shareTerm = null) {
  holder.append("button").attr("data-testid", `${testidPrefix}-details`).text("Details").on("click", async () => {
    tk.itemtip.hide();
    const counts = shareTerm ? { ...term, name: `${term.name}, read count` } : term;
    for (const t of [counts, shareTerm]) {
      if (!t) continue;
      await tk.massApp.dispatch({
        type: "plot_create",
        config: {
          chartType: "summary",
          // read for the sample types the track shows, chosen in the genome browser's sample type row
          term: { term: tk.sampleTypes ? withSampleTypes(t, tk) : t, q: { mode: "continuous" } },
          ...tk.groupTw ? { term2: structuredClone(tk.groupTw) } : {}
        }
      });
    }
  });
  holder.append("button").attr("data-testid", `${testidPrefix}-select`).text("Select").on("click", async (event) => {
    await addJunctionCustomTerm(tk, [term], event.currentTarget, msgDiv);
  });
  const msgDiv = holder.append("div").style("font-size", ".7em");
}
function showJunctionDiagram(j, tk, holder) {
  if (typeof j.info != "object" || Object.keys(j.info).length == 0) {
    return;
  }
  const leftgenes = /* @__PURE__ */ new Map();
  if (j.info.exonleft) j.info.exonleft.forEach((i) => leftgenes.set(i.isoform, { gene: i.gene, strand: i.strand }));
  if (j.info.exonleftin) j.info.exonleftin.forEach((i) => leftgenes.set(i.isoform, { gene: i.gene, strand: i.strand }));
  if (j.info.intronleft) j.info.intronleft.forEach((i) => leftgenes.set(i.isoform, { gene: i.gene, strand: i.strand }));
  const rightgenes = /* @__PURE__ */ new Map();
  if (j.info.exonright) j.info.exonright.forEach((i) => rightgenes.set(i.isoform, { gene: i.gene, strand: i.strand }));
  if (j.info.exonrightin) j.info.exonrightin.forEach((i) => rightgenes.set(i.isoform, { gene: i.gene, strand: i.strand }));
  if (j.info.intronright) j.info.intronright.forEach((i) => rightgenes.set(i.isoform, { gene: i.gene, strand: i.strand }));
  let isoform;
  let strand;
  if (leftgenes.size) {
    if (rightgenes.size) {
      for (const [n, a] of leftgenes) {
        if (rightgenes.has(n)) {
          isoform = n;
          strand = a.strand;
          break;
        }
      }
    } else {
      const a = [...leftgenes][0];
      isoform = a[0];
      strand = a[1].strand;
    }
  } else if (rightgenes.size) {
    const a = [...rightgenes][0];
    isoform = a[0];
    strand = a[1].strand;
  }
  if (isoform) {
    if (strand != "+" && strand != "-") {
      holder.text("unknown strand for " + isoform);
      return;
    }
    import("./spliceevent.noeventdiagram-IXZU75CO.js").then((p) => {
      p.samegene({
        isoform,
        reverse: strand == "-",
        ongene: j.info,
        holder
      });
    });
    return;
  }
  import("./spliceevent.noeventdiagram-IXZU75CO.js").then((p) => {
    p.differentgenes({
      ongene: j.info,
      holder
    });
  });
}
function showEventdiagram_a53ss(j, e, tk, holder, block) {
  const e2 = {
    junctionB: {
      start: j.start,
      stop: j.stop,
      strand: j.strand,
      v: j.medianReadCount
    },
    a5ss: e.type == JT_a5ss,
    a3ss: e.type == JT_a3ss,
    altinintron: e.altinintron,
    altinexon: e.altinexon,
    frame: e.frame,
    exon5idx: e.exon5idx,
    strand: e.strand,
    sitedist: e.sitedist
  };
  const otherJs = [];
  if (e.junctionA) {
    e2.junctionA = { start: e.junctionA.start, stop: e.junctionA.stop, strand: e.junctionA.strand, v: "..." };
    const aj = structuredClone(e.junctionA);
    aj.name = `E${e.exon5idx + 1}-E${e.exon5idx + 1 + 1}`;
    otherJs.push(aj);
  }
  mayGroupSelect(tk, block, j, otherJs, `${e.gene} ${e.isoform} E${e.exon5idx + 1} ${e.type}`, holder);
  import("./spliceevent.a53ss.diagram-3HQVSEGD.js").then((p) => {
    const text = p.default({
      event: e2,
      holder
    });
    if (!text) return;
    setTimeout(() => {
      if (text.node().getBoundingClientRect().top == 0) return;
      const strandA = e.junctionA.strand;
      fetchReadcount4junctionAbyjunctionBsamples(
        tk,
        block,
        j,
        /* @__PURE__ */ new Map([[e.junctionA.start + "." + e.junctionA.stop + "." + strandA, text]]),
        [[e.junctionA.start, e.junctionA.stop, strandA]]
      );
    }, 1e3);
  });
}
function showEventdiagram_skipalt_fetchreadcount(j, e, tk, holder, block) {
  const e2 = {
    gm: {
      // confirm if can delete
      name: e.gene,
      isoform: e.isoform
    },
    junctionB: {
      data: [{ v: j.medianReadCount }]
    },
    skippedexon: e.skippedexon,
    isskipexon: e.type == JT_exonskip,
    isaltexon: e.type == JT_exonaltuse,
    frame: e.frame,
    junctionAlst: [],
    color: "#99004d"
  };
  const otherJs = [];
  const firstSkipped = Math.min(...e.skippedexon) + 1;
  const lastSkipped = Math.max(...e.skippedexon) + 1;
  if (e.junctionAlst) {
    for (const [i, jA] of e.junctionAlst.entries()) {
      if (jA) {
        const aj = structuredClone(jA);
        aj.name = `E${firstSkipped - 1 + i}-E${firstSkipped + i}`;
        otherJs.push(aj);
        jA.data = [{ v: "..." }];
        e2.junctionAlst.push(jA);
        continue;
      }
      e2.junctionAlst.push(null);
    }
  }
  if (e.up1junction) {
    const uj = structuredClone(e.up1junction);
    uj.name = `E${firstSkipped - 2}-E${firstSkipped - 1}`;
    otherJs.push(uj);
    e.up1junction.data = [{ v: "..." }];
    e2.up1junction = e.up1junction;
  }
  if (e.down1junction) {
    const dj = structuredClone(e.down1junction);
    dj.name = `E${lastSkipped + 1}-E${lastSkipped + 2}`;
    otherJs.push(dj);
    e.down1junction.data = [{ v: "..." }];
    e2.down1junction = e.down1junction;
  }
  const jc = structuredClone({
    // duplicate j.info{} just in case
    chr: j.chr,
    start: j.start,
    stop: j.stop,
    strand: j.strand,
    info: j.info
  });
  jc.name = `E${firstSkipped - 1}-E${lastSkipped + 1}`;
  mayGroupSelect(
    tk,
    block,
    jc,
    otherJs,
    `${e.gene} ${e.isoform} ${e.skippedexon.map((i) => "E" + (i + 1)).join(",")} ${e.type}`,
    holder
  );
  import("./spliceevent.exonskip.diagram-AC3MQI4Z.js").then((p) => {
    const [junction2readcounttext, junctionlst] = p.default({
      event: e2,
      holder,
      nophrase: true
    });
    setTimeout(() => {
      for (const [k, text] of junction2readcounttext) {
        if (text.node().getBoundingClientRect().top == 0) {
          return;
        }
      }
      fetchReadcount4junctionAbyjunctionBsamples(tk, block, j, junction2readcounttext, junctionlst);
    }, 1e3);
  });
}
function mayGroupSelect(tk, block, mainJ, otherJs, eventlabel, holder) {
  if (!tk.massApp) return;
  for (const j of otherJs) {
    j.chr = mainJ.chr;
    j.info = {
      type: JT_canonical
    };
  }
  holder.append("button").attr("data-testid", "sjpp-junction-select").text(`Select ${otherJs.length + 1} junctions`).on("click", async (event) => {
    await addJunctionCustomTerm(
      tk,
      [makeJunctionTerm(mainJ), ...otherJs.map((o) => makeJunctionTerm(o))],
      event.currentTarget,
      msgDiv,
      eventlabel
    );
  });
  const msgDiv = holder.append("div").style("font-size", ".7em");
}
async function addJunctionCustomTerm(tk, junctions, button, msgDiv, eventlabel) {
  await tk.massApp.dispatch({
    type: "add_customTerm",
    // read for the sample types the track shows, as Details is
    obj: makeJunctionCustomTerm(junctions, eventlabel, tk)
  });
  button.remove();
  msgDiv.text(
    eventlabel ? `${junctions.length} junctions can now be found through variable selection under ${eventlabel}.` : "This junction can now be found through variable selection."
  );
}
function listAllEvents(lst, table, j, tk, block) {
  if (lst.length == 1) {
    const [t1, t2] = table.addRow();
    const e = lst[0];
    t1.append("div").text(e.gene);
    t1.append("div").text(e.isoform).style("font-size", ".8em");
    showEvent(j, e, tk, t2, block);
    return;
  }
  const map = /* @__PURE__ */ new Map();
  for (const e of lst) {
    const f = structuredClone(e);
    const v = e.isoform;
    delete f.isoform;
    const key = JSON.stringify(f);
    if (map.has(key)) map.get(key).push(e.isoform);
    else map.set(key, [e.isoform]);
  }
  for (const [key, isolst] of map) {
    const eo = JSON.parse(key);
    eo.isoform = isolst[0];
    const [t1, t2] = table.addRow();
    t1.append("div").text(eo.gene);
    {
      const s = isolst.length >= 5 ? 0.7 : 0.8;
      for (const i of isolst)
        t1.append("div").text(i).style("font-size", s + "em");
    }
    showEvent(j, eo, tk, t2, block);
  }
}
function listMxeEvents(lst, table, j, tk, block) {
  const key2texts = /* @__PURE__ */ new Map();
  const otherJs = /* @__PURE__ */ new Map();
  const exonBoxes = [];
  const genes = /* @__PURE__ */ new Set();
  for (const e of mergeMxeEvents(lst)) {
    const [t1, t2] = table.addRow();
    t1.append("div").text(e.gene);
    t1.append("div").style("font-size", ".8em").text(`${e.paths?.length || 0} alternative exons`);
    let layout;
    try {
      layout = getMxeLayout(e, j);
    } catch (err) {
      t2.text(err.message || err);
      continue;
    }
    mayGroupSelect(
      tk,
      block,
      j,
      layout.others.map((o) => ({ ...o })),
      [e.gene, layout.rows[0].isoforms[0], e.type].filter(Boolean).join(" "),
      t2
    );
    const diagram = renderMxeDiagram(layout, j, t2);
    exonBoxes.push(...diagram.exonBoxes);
    genes.add(e.gene);
    for (const o of layout.others) otherJs.set(junctionKey(o), [o.start, o.stop, o.strand]);
    for (const [key, texts] of diagram.countTexts) {
      if (!key2texts.has(key)) key2texts.set(key, []);
      key2texts.get(key).push(...texts);
    }
  }
  if (exonBoxes.length) showMxeExonNumbers(exonBoxes, genes, block);
  if (!otherJs.size) return;
  setTimeout(() => {
    const junction2readcounttext = /* @__PURE__ */ new Map();
    for (const [key, texts] of key2texts) {
      if (texts[0].getBoundingClientRect().top == 0) return;
      junction2readcounttext.set(key, selectAll_default(texts));
    }
    fetchReadcount4junctionAbyjunctionBsamples(tk, block, j, junction2readcounttext, [...otherJs.values()]);
  }, 1e3);
}
async function showMxeExonNumbers(exonBoxes, genes, block) {
  try {
    for (const gene of genes) {
      const data = await dofetch3("genelookup", { body: { genome: block.genome.name, input: gene, deep: 1 } });
      if (data.error) throw new Error(data.error);
      if (Array.isArray(data.gmlst)) setExonNumbers(exonBoxes, data.gmlst);
    }
  } catch (e) {
    console.error(e.message || e);
  }
}
function showEvent(j, e, tk, holder, block) {
  if (e.type == JT_exonskip || e.type == JT_exonaltuse) {
    showEventdiagram_skipalt_fetchreadcount(j, e, tk, holder, block);
  } else if (e.type == JT_a5ss || e.type == JT_a3ss) {
    showEventdiagram_a53ss(j, e, tk, holder, block);
  }
}
async function fetchReadcount4junctionAbyjunctionBsamples(tk, block, jB, junction2readcounttext, jAlst) {
  const [body, headers] = getParameter(tk, block);
  delete body.rglst;
  delete body.hiddenTypes;
  body.junctionB = { chr: jB.chr, start: jB.start, stop: jB.stop, strand: jB.strand };
  body.junctionAposlst = jAlst;
  try {
    const data = await dofetch3("termdb/junctions/AbyB", { body, headers });
    if (data.error) throw new Error(data.error);
    if (!Array.isArray(data.lst)) throw new Error(".lst[] missing");
    for (const j of data.lst) {
      const key = j.start + "." + j.stop + "." + j.strand;
      if (junction2readcounttext.has(key)) {
        junction2readcounttext.get(key).text(j.v);
      }
    }
  } catch (e) {
    console.error(e.message || e);
  }
}

// j2/makeTk.js
var labyspace = 5;
async function makeTk(tk, block) {
  if ("yscaleUseLog" in tk) {
    if (typeof tk.yscaleUseLog != "boolean") throw new Error("tk.yscaleUseLog not boolean");
  } else {
    tk.yscaleUseLog = true;
  }
  if ("pointDown" in tk && typeof tk.pointDown != "boolean") throw new Error("tk.pointDown not boolean");
  if (tk.diffSplice) {
    if (typeof tk.diffSplice.request != "object") throw new Error("tk.diffSplice.request not object");
    if (tk.diffSplice.group != "control" && tk.diffSplice.group != "case")
      throw new Error("tk.diffSplice.group not control or case");
    if (tk.custom_data) throw new Error("tk.diffSplice is not for custom junctions");
    if (tk.psiCutoff == void 0) tk.psiCutoff = 0;
    else if (!Number.isFinite(tk.psiCutoff) || tk.psiCutoff < 0 || tk.psiCutoff > 1)
      throw new Error("tk.psiCutoff not a number from 0 to 1");
    if (tk.yAxis == void 0) tk.yAxis = "psi";
    else if (tk.yAxis != "psi" && tk.yAxis != "medianReadCount") throw new Error("tk.yAxis not psi or medianReadCount");
  }
  if ("sampleName" in tk) {
    if (typeof tk.sampleName != "string" || !tk.sampleName) throw new Error("tk.sampleName not a non-empty string");
    if (tk.custom_data) throw new Error("tk.sampleName is not for custom junctions");
    if (tk.diffSplice) throw new Error("tk.sampleName is not for a track with tk.diffSplice");
  }
  if (tk.hiddentypes) {
    if (typeof tk.hiddentypes != "string") throw new Error("tk.hiddentypes not string");
  }
  if (tk.readcountCutoff == void 0) {
    tk.readcountCutoff = tk.custom_data ? 0 : 5;
  } else if (!Number.isInteger(tk.readcountCutoff) || tk.readcountCutoff < 0) {
    throw new Error("tk.readcountCutoff is not non-negative integer");
  }
  {
    const pale = "#FFFEAB";
    const dark = "#F7F69E";
    const id1 = Math.random().toString();
    const id2 = Math.random().toString();
    const id3 = Math.random().toString();
    const defs = tk.gleft.append("defs");
    const left = defs.append("linearGradient").attr("id", id1);
    left.append("stop").attr("offset", 0).attr("stop-color", dark);
    left.append("stop").attr("offset", 1).attr("stop-color", "white");
    const mid = defs.append("linearGradient").attr("id", id2);
    mid.append("stop").attr("offset", 0).attr("stop-color", pale);
    mid.append("stop").attr("offset", 0.5).attr("stop-color", "white");
    mid.append("stop").attr("offset", 1).attr("stop-color", pale);
    const right = defs.append("linearGradient").attr("id", id3);
    right.append("stop").attr("offset", 0).attr("stop-color", "white");
    right.append("stop").attr("offset", 1).attr("stop-color", dark);
    tk.gradient4spanBackground = {
      left: { id: id1, gradient: left },
      mid: { id: id2, gradient: mid },
      right: { id: id3, gradient: right }
    };
  }
  tk.leftlabels = {
    // all labels are rendered here, except track label
    g: tk.gleft.append("g").attr("transform", "translate(0,17)"),
    doms: {},
    // keys: label name, value: label dom
    // to avoid having to delete all labels upon tk rendering
    laby: 0,
    // cumulative height, 0 for no labels
    xoff: 0,
    maxwidth: 0
    // set default 0 in case track runs into err, can still render tk
  };
  tk.leftlabels.doms.jug = makelabel(tk, block, 0);
  {
    const g = tk.glider.append("g");
    tk.rows = {
      jug: {
        height: 0,
        // total height of the jug section
        g: g.append("g"),
        axis: g.append("g"),
        yAxisKey: void 0
        // key of the junction attribute for y axis, set in renderTk()
      }
    };
    initLocusHeatmapRows(tk);
  }
  setH(tk, "axisheight", 200);
  setH(tk, "legheight", 50);
  setH(tk, "neckheight", 50);
  tk._finish = loadTk_finish_closure(tk, block);
  tk.hovertip = new Menu();
  tk.itemtip = new Menu();
  tk.menutip = new Menu({ padding: "" });
  tk.load = _load(tk, block);
  if (!tk.custom_data) await initTermdb(tk, block);
  if (tk.filterObj) {
    if (tk.custom_data) throw new Error("tk.filterObj is not supported for custom junctions");
    await Promise.all(rehydrateFilter(tk.filterObj, tk.vocabApi));
    makeSampleFilterLabel(tk, block);
  }
  if (tk.diffSplice) makePsiErrorLabel(tk, block);
  tk.tklabel.text(getTkName(tk) || tk.name);
  tk.clear = () => {
    tk.rows.jug.g.selectAll("*").remove();
  };
  tk.config_handle = block.maketkconfighandle(tk).on("click", () => {
    configPanel(tk, block);
  });
  mayTestGroups(tk);
  initLegend(tk, block);
}
function setH(tk, prop, v) {
  const customv = tk[prop];
  if (customv != void 0) {
    if (!Number.isFinite(customv) || customv <= 0) throw new Error("invalid tk." + prop);
    tk.rows.jug[prop] = customv;
    delete tk[prop];
    return;
  }
  tk.rows.jug[prop] = v;
}
function loadTk_finish_closure(tk, block) {
  return (data) => {
    const name = getTkName(tk);
    tk.legend?.headTd.text(
      name == tk.dslabel && tk.filterObj && !tk.custom_data ? name + " - " + getFilterName(tk.filterObj) : name
    );
    tk.leftlabels.doms.filterObj?.text(getFilterName(tk.filterObj));
    tk.leftlabels.doms.psiError?.attr("display", tk.psiError ? "" : "none");
    if (data) {
      if (data.error) {
        tk.rows.jug.height = 40;
      } else {
        if (data.junctions?.length == 0) {
          tk.rows.jug.g.selectAll("*").remove();
          tk.rows.jug.axis.selectAll("*").remove();
          tk.rows.jug.g.transition().attr("transform", "translate(0,0)");
          tk.rows.jug.g.append("text").text("No splice junctions").attr("y", 25).attr("x", block.width / 2).attr("text-anchor", "middle").attr("dominant-baseline", "center");
          tk.rows.jug.height = 40;
        }
        if (data.alert) {
          console.log("TODO print this alert in tk", data.alert);
        }
      }
    }
    tk.height_main = locusHeatmapHeight(tk) + Math.max(tk.rows.jug.height, tk.leftlabels.laby + 20) + tk.toppad + tk.bottompad;
    if (data) {
      updateLegend(data, tk, block);
    }
    setLeftlabelsMaxWidth(tk);
    tk.leftLabelMaxwidth = Math.max(tk.leftlabels.maxwidth + tk.leftlabels.xoff, tk.rows.heatmap.leftWidth), block.tkcloakoff(tk, { error: data ? data.error : null });
    block.block_setheight();
    block.setllabel();
    tk.callbackOnRender?.(tk, block);
  };
}
function makeSampleFilterLabel(tk, block) {
  const y = labyspace + block.labelfontsize;
  tk.leftlabels.doms.filterObj = makelabel(tk, block, y).attr("data-testid", "sjpp-j2-leftlabel-samplefilter").text(getFilterName(tk.filterObj)).on("click", (event) => {
    tk.menutip.clear().showunder(event.target);
    filterInit({
      holder: tk.menutip.d.append("div").style("margin", "10px"),
      vocabApi: tk.vocabApi,
      callback: (f) => {
        tk.filterObj = f;
        tk.load();
      }
    }).main(tk.filterObj);
  });
  tk.leftlabels.laby = y + labyspace + block.labelfontsize;
}
function makePsiErrorLabel(tk, block) {
  const y = tk.leftlabels.laby || labyspace + block.labelfontsize;
  tk.leftlabels.doms.psiError = makelabel(tk, block, y).attr("data-testid", "sjpp-j2-leftlabel-psierror").attr("fill", "#b00").attr("display", "none").text("PSI unavailable").on("click", (event) => {
    tk.menutip.clear().showunder(event.target);
    tk.menutip.d.append("div").style("margin", "10px").style("max-width", "400px").text(`The PSI of the junctions could not be read: ${tk.psiError}`);
  });
  tk.leftlabels.laby = y + labyspace + block.labelfontsize;
}
async function initTermdb(tk, block) {
  if (!tk.dslabel) {
    throw new Error("tk.dslabel missing");
  }
  if (!tk.vocabApi) {
    const arg = {
      vocab: {
        genome: block.genome.name,
        dslabel: tk.dslabel
      }
    };
    const _ = await import("./vocabulary-VRPZKPIJ.js");
    tk.vocabApi = _.vocabInit(arg);
    if (!tk.vocabApi.app) {
      tk.vocabApi.app = { opts: { genome: block.genome } };
    }
  }
  if (!tk.termdbConfig) {
    tk.termdbConfig = await tk.vocabApi.getTermdbConfig();
  }
  if (!tk.termdbConfig.queries?.junction) throw new Error("queries.junction missing");
}
function _load(tk, block) {
  return async () => {
    return await loadTk(tk, block);
  };
}
function configPanel(tk, block) {
  block.showtkconfigtip(tk);
  const holder = tk.tkconfigtip.d;
  if (!tk.custom_data) {
    const row = holder.append("div").style("margin-bottom", "15px");
    row.append("span").html("Read count cutoff&nbsp;");
    row.append("input").property("value", tk.readcountCutoff || 0).attr("type", "number").style("width", "50px").on("keyup", (event) => {
      if (event.code != "Enter" && event.code != "NumpadEnter") return;
      let v = Number(event.target.value);
      if (!v || v < 0) {
        v = 0;
      }
      if (v == 0) {
        if (tk.readcountCutoff) {
          tk.readcountCutoff = 0;
          loadTk(tk, block, true);
        } else {
        }
        return;
      }
      if (tk.readcountCutoff) {
        if (tk.readcountCutoff == v) {
        } else {
          tk.readcountCutoff = v;
          loadTk(tk, block, true);
        }
      } else {
        tk.readcountCutoff = v;
        loadTk(tk, block, true);
      }
    });
    row.append("div").style("font-size", ".7em").style("color", "#858585").text(
      tk.sampleName ? "Junctions with read count lower than cutoff will not be shown." : "For a junction, samples with read count lower than cutoff will not be shown."
    );
  }
  if (tk.diffSplice) {
    const row = holder.append("div").style("margin-bottom", "15px");
    row.append("span").html("PSI cutoff&nbsp;");
    row.append("input").property("value", tk.psiCutoff).attr("type", "number").attr("min", 0).attr("max", 1).attr("step", 0.05).style("width", "50px").on("keyup", (event) => {
      if (event.code != "Enter" && event.code != "NumpadEnter") return;
      const v = Number(event.target.value);
      const cutoff = Number.isFinite(v) && v > 0 ? Math.min(v, 1) : 0;
      event.target.value = cutoff;
      if (cutoff == tk.psiCutoff) return;
      tk.psiCutoff = cutoff;
      loadTk(tk, block);
    });
    row.append("div").style("font-size", ".7em").style("color", "#858585").text("Junctions with PSI lower than cutoff will not be shown. A junction without PSI counts as 0.");
  }
  if (!tk.custom_data && !tk.sampleName) {
    const row = holder.append("div").style("margin-bottom", "15px");
    const id = Math.random();
    row.append("input").attr("type", "checkbox").style("margin-right", "10px").attr("id", id).property("checked", !!tk.sampleHeatmap).on("change", () => {
      tk.sampleHeatmap = !tk.sampleHeatmap;
      tk.tkconfigtip.hide();
      loadTk(tk, block);
    });
    row.append("label").text("Heatmap of samples by the most frequent junctions").attr("for", id);
  }
  {
    const k = tk.rows.jug;
    const row = holder.append("div").style("margin-bottom", "15px");
    row.append("span").text("Track height");
    row.append("button").html("&nbsp;&nbsp;+&nbsp;&nbsp;").style("margin-left", "10px").on("click", () => {
      k.axisheight += 30;
      k.legheight = k.axisheight / 4;
      renderTk(null, tk, block);
      block.block_setheight();
    });
    row.append("button").html("&nbsp;&nbsp;-&nbsp;&nbsp;").style("margin-left", "5px").on("click", () => {
      if (k.axisheight <= 90) return;
      k.axisheight -= 30;
      k.legheight = k.axisheight / 4;
      renderTk(null, tk, block);
      block.block_setheight();
    });
  }
  if (tk.diffSplice) {
    const row = holder.append("div").style("margin-bottom", "15px");
    row.append("span").text("Y axis").style("margin-right", "10px");
    const name = Math.random().toString();
    for (const [value, label] of [
      ["psi", "PSI"],
      ["medianReadCount", "Median read count"]
    ]) {
      const id = Math.random().toString();
      row.append("input").attr("type", "radio").attr("name", name).attr("id", id).property("checked", tk.yAxis == value).on("change", () => {
        tk.yAxis = value;
        tk.tkconfigtip.hide();
        loadTk(tk, block);
      });
      row.append("label").attr("for", id).style("margin-right", "10px").text(label);
    }
  }
  if (tk.rows.jug.yAxisKey == "medianReadCount") {
    const row = holder.append("div").style("margin-bottom", "1px");
    const id = Math.random();
    const input = row.append("input").attr("type", "checkbox").style("margin-right", "10px").attr("id", id).on("change", () => {
      tk.yscaleUseLog = !tk.yscaleUseLog;
      renderTk(null, tk, block);
    });
    if (tk.yscaleUseLog) {
      input.property("checked", 1);
    }
    row.append("label").text("Use log10 for Y scale read count").attr("for", id);
  }
}
var groupColors = ["#1b9e77", "#d95f02"];
function mayTestGroups(tk) {
  if (!tk.groupTw || tk.custom_data || tk.sampleName) return;
  const groups = (tk.groupTw.q?.groups || []).filter((g) => g.in !== false);
  if (groups.length != 2) throw new Error("tk.groupTw must have two groups");
  const [control, _case] = groups.map((g, i) => ({
    name: g.name,
    color: tk.groupTw.term?.values?.[g.name]?.color || groupColors[i]
  }));
  tk.deltaPsiGroups = {
    control,
    case: _case,
    label: "Share of gene's junction reads",
    // the q below which a junction is colored, for the legend
    q: groupTestQ,
    noneLabel: `q \u2265 ${groupTestQ} or not tested`,
    // pale, as a group may be gray too, e.g. a reference
    noneColor: "#e4e4e4"
  };
}

// j2/tk.js
async function loadTk(tk, block) {
  block.tkcloakon(tk);
  block.block_setheight();
  try {
    if (tk.uninitialized) {
      await makeTk(tk, block);
      delete tk.uninitialized;
    }
    const data = await getTkData(tk, block);
    renderTk(data, tk, block);
    tk._finish(data);
  } catch (e) {
    if (tk.clear) tk.clear();
    if (tk.rows?.heatmap.data) {
      tk.data = [];
      delete tk.rows.heatmap.data;
      renderHeatmap(tk, block);
    }
    if (!tk.data) tk.data = [];
    if (tk._finish) tk._finish({ error: e.message || e });
    if (e.stack) console.log(e.stack);
  }
}
function getParameter(tk, block) {
  const par = {
    genome: block.genome.name,
    dslabel: tk.dslabel,
    filter0: tk.filter0,
    readcountCutoff: tk.readcountCutoff
  };
  if (tk.filterObj?.lst?.length) par.filterObj = tk.filterObj;
  if (tk.sampleTypes) par.sampleTypes = tk.sampleTypes;
  if (tk.sampleName) par.sampleName = tk.sampleName;
  if (tk.groupTw && !tk.custom_data && !tk.sampleName) {
    par.groupTw = tk.groupTw;
    if (tk.groupRegion) par.groupRegion = tk.groupRegion;
  }
  const headers = { "Content-Type": "application/json", Accept: "application/json" };
  rangequery_rglst(tk, block, par);
  if (tk.legend?.type?.hiddenvalues?.size) par.hiddenTypes = [...tk.legend.type.hiddenvalues].join(",");
  if (tk.sampleHeatmap && !tk.sampleName) par.matrixTop = tk.heatmapTop || 20;
  return [par, headers];
}
async function getTkData(tk, block) {
  let data;
  if (tk.custom_data) {
    data = await dataFromCustomData(tk, block);
  } else {
    const [body, headers] = getParameter(tk, block);
    const [junctionData, psi] = await Promise.all([
      dofetch3("termdb/junctions", { body, headers }),
      tk.diffSplice ? getDiffSplicePsi(tk.diffSplice, body.rglst).catch((e) => ({ error: e.message || e })) : null
    ]);
    if (junctionData.error) throw new Error(junctionData.error);
    tk.psiError = psi?.error;
    data = psi && !psi.error ? filterByPsi(addJunctionPsi(junctionData, psi), tk.psiCutoff) : junctionData;
  }
  if (data.error) throw new Error(data.error);
  if (data.groups) {
    setGroupTest(data);
    tk.groupTest = data.groupTest;
  }
  return data;
}
async function getDiffSplicePsi(diffSplice, rglst) {
  const intronRegions = rglst.map((r) => ({ chr: r.chr, start: r.start, stop: r.stop }));
  const out = await dofetch3("termdb/diffSplice", { body: { ...diffSplice.request, intronRegions } });
  if (out.error) throw new Error(out.error);
  return psiJunctionsFromClusters(out.clusters, diffSplice.group);
}
function psiJunctionsFromClusters(clusters, group) {
  const psiIndex = group == "case" ? 6 : 5;
  return clusters.flatMap((c) => {
    const chr = c.cluster_id.split(":")[0];
    const strand = c.cluster_id.split("_").pop();
    return c.introns.map((intron) => ({
      chr,
      start: intron[0] - 1,
      stop: intron[1] - 1,
      strand,
      psi: intron[psiIndex],
      events: intron[4],
      splicing_class: intron[2]
    }));
  });
}
function addJunctionPsi(data, psiJunctions) {
  const byKey = new Map(psiJunctions.map((p) => [junctionKey2(p), p]));
  const junctions = (data.junctions || []).map((j) => {
    const p = byKey.get(junctionKey2(j));
    return p ? { ...j, psi: p.psi, events: p.events, splicing_class: p.splicing_class } : j;
  });
  return { ...data, junctions };
}
function junctionKey2(j) {
  return `${String(j.chr).replace(/^chr/i, "")}-${j.start}-${j.stop}-${j.strand}`;
}
function filterByPsi(data, cutoff) {
  if (!cutoff) return data;
  return { ...data, junctions: (data.junctions || []).filter((j) => (Number.isFinite(j.psi) ? j.psi : 0) >= cutoff) };
}
async function dataFromCustomData(tk, block) {
  const hidden = tk.legend?.type?.hiddenvalues;
  const junctions = tk.custom_data.flatMap((j) => {
    if (typeof j.chr != "string" || !Number.isInteger(j.start) || !Number.isInteger(j.stop))
      throw new Error("custom junction requires chr, start and stop");
    const types = (j.types || []).filter((t) => !hidden?.has(t));
    if (j.types?.length && !types.length) return [];
    const info = { ...j.info };
    if (info.events) {
      info.events = info.events.filter((e) => !hidden?.has(e.type));
      if (!info.events.length) delete info.events;
    }
    const j2 = { ...j, types, info };
    if (hidden?.has(JT_ir)) delete j2.IR;
    if (j.sv) j2.sv = { ...j.sv, mate: { ...j.sv.mate } };
    if (Number.isFinite(j.p)) j2.negLog10p = -Math.log10(Math.max(j.p, Number.MIN_VALUE));
    if (tk.deltaPsiGroups && Number.isFinite(j.psi_control) && Number.isFinite(j.psi_case))
      j2.absDeltaPsi = Math.abs(j.psi_case - j.psi_control);
    return [j2];
  });
  const data = { junctions };
  if (junctions.every((j) => Number.isFinite(j.medianReadCount)))
    data.maxReadCount = Math.max(...junctions.map((j) => j.medianReadCount));
  return data;
}
var groupTestQ = 0.05;
function setGroupTest(data) {
  for (const j of data.junctions) {
    j.absDeltaPsi = j.groupShares ? Math.abs(j.groupShares[1] - j.groupShares[0]) * 100 : 0;
    if (j.groupShares && j.q < groupTestQ) [j.psi_control, j.psi_case] = j.groupShares;
  }
}
export {
  addJunctionPsi,
  filterByPsi,
  getParameter,
  groupTestQ,
  loadTk,
  psiJunctionsFromClusters,
  setGroupTest
};
//# sourceMappingURL=tk-EWQACTM7.js.map
