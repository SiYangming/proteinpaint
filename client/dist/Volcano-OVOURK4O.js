import {
  VolcanoModel,
  getGroupColors
} from "./chunk-YN6Y24LG.js";
import {
  launchMethylationBrowser
} from "./chunk-4A7BVF76.js";
import {
  CCRE_TRACK_NAME
} from "./chunk-65KGERFQ.js";
import {
  getDefaultVolcanoSettings,
  validateVolcanoSettings
} from "./chunk-LKZPCZUQ.js";
import {
  DataPointInteractions,
  GeneSetEditUI,
  MultiTermWrapperEditUI,
  PlotBase,
  SCAN_Y_AXIS_OPTIONS,
  axisstyle,
  controlsInit,
  downloadTable,
  elementNoun,
  enabledTermTypes,
  fileDateStamp,
  fillTermWrapper,
  findVolcanoHandler,
  getCombinedTermFilter,
  getDNAMethTermName,
  getDNAMethUnit,
  getGEunit,
  getGroupFilterEntry,
  getGroupForRegion,
  getPlottedEffect,
  getSamplelstFilter,
  getVolcanoHandler,
  isScanPlot,
  renderTable,
  sayerror,
  sendsConfounders,
  startElapsedTimer,
  table2col,
  to_svg,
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
import "./chunk-Q5FTV2XM.js";
import {
  uiLabel
} from "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import {
  DMR_SCAN_ELEMENT_TYPE,
  DNA_METHYLATION,
  GENE_EXPRESSION,
  HYPER_COLOR,
  HYPO_COLOR,
  axisBottom,
  axisLeft,
  bplen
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
import {
  roundValueAuto
} from "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import {
  selectAll_default,
  select_default
} from "./chunk-I6Y4O3RR.js";
import {
  rgb
} from "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/volcano/viewModel/VolcanoViewModel.ts
function shortenGroupName(name) {
  if (name.length >= 25) return name.substring(0, 20) + "...";
  return name;
}
var DEPTH_RATIO_WARN = 1.5;
var VolcanoViewModel = class {
  constructor(config, response, settings, termdbConfig) {
    this.numSignificant = 0;
    this.numNonSignificant = 0;
    /** The significant count split by direction, from the server so it reflects every
     * significant row rather than the maxInteractiveDots-capped `dots`. */
    this.numSignificantUp = 0;
    this.numSignificantDown = 0;
    this.minLogFoldChange = 0;
    this.maxLogFoldChange = 0;
    //Used for the y axis domain
    this.minLogPValue = 0;
    this.maxLogPValue = 0;
    //Unpadded extents — used for the visible axis labels/ticks (only span real data)
    this.minLogFoldChangeAxis = 0;
    this.maxLogFoldChangeAxis = 0;
    this.minLogPValueAxis = 0;
    this.maxLogPValueAxis = 0;
    //Dot radius in pixels (from server) — overlay rings size to match the PNG
    this.dotRadiusPx = 2;
    //Used in place of 0 p values that cannot be log transformed
    this.minNonZeroPValue = 1e-9;
    this.offset = 10;
    this.bottomPad = 60;
    this.horizPad = 70;
    this.topPad = 40;
    this.config = config;
    this.termdbConfig = termdbConfig;
    this.response = response;
    this.plotX = this.horizPad + this.offset * 2;
    this.dataRows = response.data.dots;
    const { caseColor, controlColor } = getGroupColors(this.config);
    const barplot = { colorNegative: controlColor, colorPositive: caseColor };
    this.termType = config.termType;
    this.handler = getVolcanoHandler(config.termType);
    this.scan = response.scan;
    this.singlePValue = !!this.handler.fdrOnly || !!this.scan;
    this.pValueLabel = this.setPValueLabel(settings);
    this.settings = settings;
    const { columns, effectIndex } = this.getTableColumns();
    this.tableColumns = columns;
    this.pValueTable = {
      // the effect-size column is drawn as a bar
      columns: columns.map(
        (c, i) => i == effectIndex ? { label: c.label, barplot, sortable: true } : { label: c.label, sortable: true }
      ),
      /** Filled in setPointData(), one row per threshold-passing dot. Populated even when the
       * table is hidden — the download reads it. */
      rows: [],
      rowKeys: /* @__PURE__ */ new Map(),
      height: settings.height + this.topPad
    };
    this.dataType = this.setDataType();
    this.setMinMaxValues();
    const plotDim = this.setPlotDimensions();
    const pointData = this.setPointData(plotDim, controlColor, caseColor);
    this.viewData = {
      images: response.images || [],
      termInfo: this.setTermInfo(plotDim),
      plotDim,
      pointData,
      pValueTableData: this.pValueTable,
      statsData: this.setStatsData(),
      scan: this.scan,
      pValueLabel: this.pValueLabel,
      singlePValue: this.singlePValue,
      numSignificantUp: this.numSignificantUp,
      numSignificantDown: this.numSignificantDown,
      xOffset: this.response.data.xOffset ?? 0,
      centered: !!this.response.data.centered,
      provenance: this.setProvenance(),
      userActions: this.setUserActions(),
      deltaBetaAxisLabel: this.setDeltaBetaAxisLabel(),
      deltaPsiAxisLabel: this.setDeltaPsiAxisLabel(),
      volcanoPng: response.data.volcanoPng,
      plotExtent: response.data.plotExtent
    };
  }
  /* The delta-beta axis used to read "Δβ (case − control)". Those are positional roles, not
  	names, so the plot showed the size of an effect but not its direction -- you had to already
  	know which group landed in which slot, or open a downloaded file and read the provenance line.
  	Name the groups instead, in subtraction order (case first), so the axis states what it plots.
  
  	Returns undefined when the group names are not available; the view falls back to the old
  	wording rather than rendering a broken label. */
  setDeltaBetaAxisLabel() {
    const groups = this.config?.samplelst?.groups;
    const control = groups?.[0]?.name;
    const cases = groups?.[1]?.name;
    if (!control || !cases) return void 0;
    const centered = this.response.data.centered ? " \u2212 median" : "";
    return `\u0394\u03B2${centered} (${shortenGroupName(cases)} \u2212 ${shortenGroupName(control)})`;
  }
  // same as setDeltaBetaAxisLabel, for ΔPSI
  setDeltaPsiAxisLabel() {
    const groups = this.config?.samplelst?.groups;
    const control = groups?.[0]?.name;
    const cases = groups?.[1]?.name;
    if (!control || !cases) return void 0;
    return `\u0394PSI (${shortenGroupName(cases)} \u2212 ${shortenGroupName(control)})`;
  }
  /** What the y axis and the p column are called. Named here once so the axis, the table header,
   * the hover rows and the multi-hit table cannot disagree. */
  setPValueLabel(settings) {
    if (this.handler.fdrOnly) return "FDR";
    if (this.scan)
      return SCAN_Y_AXIS_OPTIONS.find((o) => o.value == (this.scan.yAxis ?? "min_smoothed_fdr")).label;
    return `${settings.pValueType} p-value`;
  }
  /** what a dot is, plural: names the stats rows */
  setDataType() {
    return this.handler.getRowNoun(this.settings);
  }
  setMinMaxValues() {
    const ext = this.response.data.plotExtent;
    this.minLogFoldChange = ext.xMin;
    this.maxLogFoldChange = ext.xMax;
    this.minLogPValue = ext.yMin;
    this.maxLogPValue = ext.yMax;
    this.minLogFoldChangeAxis = ext.xMinUnpadded;
    this.maxLogFoldChangeAxis = ext.xMaxUnpadded;
    this.minLogPValueAxis = ext.yMinUnpadded;
    this.maxLogPValueAxis = ext.yMaxUnpadded;
    this.dotRadiusPx = ext.dotRadiusPx;
    if (ext.minNonZeroPValue > 0) this.minNonZeroPValue = ext.minNonZeroPValue;
  }
  setPlotDimensions() {
    const ext = this.response.data.plotExtent;
    const plotW = ext.pixelWidth;
    const plotH = ext.pixelHeight;
    const xPlotScale = linear().domain([this.minLogFoldChange, this.maxLogFoldChange]).range([0, plotW]);
    const yPlotScale = linear().domain([this.minLogPValue, this.maxLogPValue]).range([plotH, 0]);
    const xScale = linear().domain([this.minLogFoldChangeAxis, this.maxLogFoldChangeAxis]).range([xPlotScale(this.minLogFoldChangeAxis), xPlotScale(this.maxLogFoldChangeAxis)]);
    const yScale = linear().domain([this.minLogPValueAxis, this.maxLogPValueAxis]).range([yPlotScale(this.minLogPValueAxis), yPlotScale(this.maxLogPValueAxis)]);
    return {
      svg: {
        //20 is for the term info above the plot
        height: plotH + this.topPad + this.bottomPad * 2 + this.offset * 3,
        width: plotW + this.horizPad * 2
      },
      top: {
        x: this.plotX,
        y: 5
      },
      xAxisLabel: {
        x: this.horizPad + plotW / 2 + this.offset,
        y: this.topPad + plotH + this.bottomPad + this.offset
      },
      xScale: {
        scale: xScale,
        x: this.plotX,
        y: plotH + this.topPad + this.offset * 2
      },
      yAxisLabel: {
        text: `-log10(${this.pValueLabel})`,
        x: this.horizPad / 3,
        y: this.topPad + plotH / 2
      },
      yScale: {
        scale: yScale,
        x: this.horizPad,
        y: this.topPad
      },
      plot: {
        height: plotH,
        width: plotW,
        x: this.plotX,
        y: this.topPad
      },
      logFoldChangeLine: {
        x: xPlotScale(0) + this.plotX,
        y1: this.topPad,
        y2: plotH + this.offset * 4
      },
      xPlotScale,
      yPlotScale
    };
  }
  setTermInfo(plotDim) {
    if (!enabledTermTypes.has(this.termType)) return;
    const [first, second] = this.handler.getGroupLabels?.(this.config, this.response) || [
      `${this.config.samplelst.groups[0].name} (${this.response.sample_size1})`,
      `${this.config.samplelst.groups[1].name} (${this.response.sample_size2})`
    ];
    return {
      //Set slightly above the plot
      y: plotDim.top.y + 10,
      first: {
        // color: controlColor || this.settings.defaultSignColor,
        label: shortenGroupName(first),
        x: 0
        // rectX: this.settings.width/2 - 10,
      },
      second: {
        // color: caseColor || this.settings.defaultSignColor,
        label: shortenGroupName(second),
        x: this.settings.width
        // rectX: this.settings.width/2 + 10,
      }
    };
  }
  setPointData(_plotDim, controlColor, caseColor) {
    const radius = this.dotRadiusPx;
    this.pValueTable.rows = [];
    this.pValueTable.rowKeys.clear();
    const tableRows = this.handler.pValueTableRows;
    const run = { settings: this.settings, config: this.config, scan: this.scan };
    const entries = [];
    const dataCopy = structuredClone(this.dataRows);
    for (const d of dataCopy) {
      const highlightKey = this.handler.getRowKey(d);
      d.highlighted = this.config?.highlightedData?.includes(highlightKey);
      d.significant = true;
      this.getGenesColor(d, d.significant, controlColor, caseColor);
      if (d.significant) {
        this.numSignificant++;
        for (const source of tableRows ? tableRows.getRows(d, run) : [d]) {
          const row = this.tableColumns.map((c) => ({ value: c.value(source) }));
          entries.push({ source, row });
          this.pValueTable.rowKeys.set(row, highlightKey);
        }
      } else {
        this.numNonSignificant++;
      }
      d.x = d.pixel_x + this.plotX;
      d.y = d.pixel_y + this.topPad;
      d.radius = radius;
    }
    this.numSignificant = this.response.data.totalSignificantRows;
    this.numNonSignificant = Math.max(0, this.response.data.totalRows - this.numSignificant);
    this.numSignificantUp = this.response.data.totalSignificantUp ?? 0;
    this.numSignificantDown = this.response.data.totalSignificantDown ?? 0;
    this.pValueTable.rows = this.sortTableRows(entries);
    dataCopy.sort((a, b) => a.highlighted - b.highlighted);
    return dataCopy;
  }
  /** The p-value table's rows in their default order, for the rendered table and the downloaded
   * one alike: the handler's order when it splits dots into rows, else by effect size, the one
   * column drawn as a bar */
  sortTableRows(entries) {
    const tableRows = this.handler.pValueTableRows;
    if (tableRows) entries.sort((a, b) => tableRows.compare(a.source, b.source));
    else {
      const foldChangeIdx = this.pValueTable.columns.findIndex((c) => c.barplot);
      entries.sort((a, b) => b.row[foldChangeIdx].value - a.row[foldChangeIdx].value);
    }
    return entries.map((e) => e.row);
  }
  getGenesColor(d, significant, controlColor, caseColor) {
    if (!this.handler.getRowKey(d)) throw new Error(`Missing the row key in data: ${JSON.stringify(d)}`);
    if (significant) {
      const { field } = getPlottedEffect(this.handler, this.settings);
      const x = field == "delta_beta" ? d.delta_beta - (this.response.data.xOffset ?? 0) : d[field];
      if (controlColor && caseColor) d.color = x > 0 ? caseColor : controlColor;
      else d.color = this.settings.defaultSignColor;
    } else d.color = this.settings.defaultNonSignColor;
  }
  /** One line describing what produced this result: which groups, how many samples actually
   * entered the model, and every setting that changes the numbers.
   *
   * This exists because an exported table is the artifact that outlives the session. Re-running
   * a contrast months later and getting different counts is impossible to diagnose when the
   * original run's group sizes and options were never written down anywhere -- the file, the
   * screenshot and the memory of it all look identical regardless of how it was configured.
   * Only settings that can change the result are listed; cosmetic ones are deliberately left
   * out so the line stays readable and a difference in it always means a real difference. */
  setProvenance() {
    const s = this.settings;
    const parts = [];
    if (this.config.samplelst?.groups?.length == 2) {
      const [g1, g2] = this.config.samplelst.groups;
      parts.push(`group1 (control) "${g1.name}" n=${this.response.sample_size1}`);
      parts.push(`group2 (case) "${g2.name}" n=${this.response.sample_size2}`);
    }
    const sent = this.termType != DNA_METHYLATION || sendsConfounders(s, this.termdbConfig);
    const conf = sent ? this.config.confounderTws?.map((t) => t?.term?.name || t?.term?.id).filter(Boolean) : [];
    parts.push(`confounders: ${conf?.length ? conf.join(" + ") : "none"}`);
    parts.push(...this.handler.getProvenance?.(s, this.response, this.scan) || []);
    const axis = this.handler.getEffectAxis?.(s) || { cutoff: s.foldChangeCutoff };
    const effect = `|${getPlottedEffect(this.handler, s).provenance}| > ${axis.cutoff}`;
    parts.push(`significance: ${s.pValueType} p < ${roundValueAuto(Math.pow(10, -s.pValue))}, ${effect}`);
    return parts.join("; ");
  }
  setStatsData() {
    const tableRows = [
      {
        label: `Percentage of significant ${this.dataType}`,
        value: roundValueAuto(this.numSignificant * 100 / (this.numSignificant + this.numNonSignificant))
      },
      {
        label: `Number of significant ${this.dataType}`,
        value: this.numSignificant
      },
      {
        label: `Number of total ${this.dataType}`,
        value: this.numSignificant + this.numNonSignificant
      }
    ];
    const groups = this.config.samplelst?.groups;
    const sizeLabels = this.handler.comparesGroups ? [`${groups[0].name} sample size (control group)`, `${groups[1].name} sample size (case group)`] : this.handler.sampleSizeLabels;
    if (sizeLabels)
      tableRows.push(
        { label: sizeLabels[0], value: this.response.sample_size1 },
        { label: sizeLabels[1], value: this.response.sample_size2 }
      );
    if (this.response.bcv !== void 0 && this.response.bcv !== null) {
      tableRows.push({
        label: "Biological coefficient of variation",
        value: roundValueAuto(this.response.bcv)
      });
    }
    if (this.scan) tableRows.push(...this.setScanStats(this.scan));
    return tableRows;
  }
  /* The whole-scan facts, every one of them over the scan as returned -- before the volcano's
  thresholds -- and over the same set of DMRs (those meeting the CpG floor), so no two lines here
  have different denominators. The counts the thresholds select are the three rows above. */
  setScanStats(s) {
    const run = s.runChromosomes || s.chromosomes;
    const rows = [
      { label: "Chromosomes scanned", value: run.length },
      // the counts below are over the chromosome shown, the run's genome-wide facts say so in their labels
      ...s.chromosomes.length < run.length ? [{ label: "Chromosomes shown", value: s.chromosomes.join(", ") }] : [],
      { label: "CpGs analyzed", value: s.totalProbesAnalyzed },
      { label: "DMRs called", value: s.called },
      { label: `DMRs with ${s.minCpgs}+ CpGs`, value: s.kept },
      // what the rows below, the Manhattan and the browser track count
      ...s.minDeltaBeta ? [{ label: `\u2026 and |\u0394\u03B2| > ${s.minDeltaBeta}`, value: s.shown }] : [],
      { label: "Hypermethylated", value: s.hyper },
      { label: "Hypomethylated", value: s.hypo },
      // not on the volcano: no evidence to plot, rather than evidence of no change
      ...s.withoutStatistic ? [{ label: `DMRs with no ${this.pValueLabel} (not plotted)`, value: s.withoutStatistic }] : [],
      ...s.withoutDeltaBeta ? [{ label: "DMRs with no \u0394\u03B2 (not plotted or counted)", value: s.withoutDeltaBeta }] : []
    ];
    if (s.width)
      rows.push({
        label: "DMR width, median (IQR)",
        value: `${bplen(s.width.median)} (${bplen(s.width.q1)} \u2013 ${bplen(s.width.q3)})`
      });
    if (s.regionMask)
      rows.push({
        label: `DMRs removed by artifact mask (${s.regionMask.sources.join(", ")}; \u2265${Math.round(
          s.regionMask.overlapFrac * 100
        )}% masked)`,
        value: s.regionMask.dmrsDropped
      });
    const gm = s.globalMethylation;
    if (gm) {
      const [g1, g2] = this.config.samplelst?.groups?.map((g) => g.name) || ["group 1", "group 2"];
      const one = run.length == 1 ? run[0] : null;
      const meanLabel = (g) => one ? `${g} mean \u03B2 on ${one}` : `${g} genome-wide mean \u03B2`;
      rows.push(
        { label: meanLabel(g1), value: gm.controlMeanBeta.toFixed(4) },
        { label: meanLabel(g2), value: gm.caseMeanBeta.toFixed(4) },
        {
          label: one ? `\u03B2 shift on ${one} (case \u2212 control)` : "Genome-wide \u03B2 shift (case \u2212 control)",
          value: `${gm.shift >= 0 ? "+" : ""}${gm.shift.toFixed(4)}`
        }
      );
      const dc = gm.controlMeanDepth, dk = gm.caseMeanDepth;
      if (dc != null && dk != null) {
        rows.push(
          { label: `${g1} mean reads per CpG`, value: dc.toFixed(2) },
          { label: `${g2} mean reads per CpG`, value: dk.toFixed(2) }
        );
        const ratio = Math.max(dc, dk) / Math.min(dc, dk);
        if (ratio > DEPTH_RATIO_WARN) {
          const deeper = dk > dc ? g2 : g1;
          const differ = Number.isFinite(ratio) ? `${deeper} has ${ratio.toFixed(1)}\xD7 the reads per CpG` : `Only ${deeper} has reads`;
          const floor = s.minDeltaBeta ? `only those with |\u0394\u03B2| > ${s.minDeltaBeta} are counted.` : "set Min \u0394\u03B2 to count only DMRs whose beta moved.";
          rows.push({
            label: "\u26A0 Read depth differs between groups",
            value: `${differ}. DMRcate calls DMRs from read-count ratios that shift with depth, so DMRs with little beta change may reflect depth rather than methylation; ${floor}`
          });
        }
      }
    }
    const pf = s.profileSummary;
    if (pf) {
      const pct = (v) => `${(100 * v).toFixed(1)}%`;
      rows.push(
        {
          label: `Methylome profile: ${pf.bins.toLocaleString()} bins measured`,
          value: `${pct(pf.fractionHyper)} hyper`
        },
        {
          label: "Methylome profile: per-bin \u0394\u03B2, median (IQR)",
          value: `${pf.median >= 0 ? "+" : ""}${pf.median.toFixed(4)} (${pf.q1.toFixed(4)} \u2013 ${pf.q3.toFixed(4)})`
        },
        { label: "Methylome profile: bins moving |\u0394\u03B2| > 0.05", value: pct(pf.fractionBeyond05) },
        { label: "Methylome profile: bins moving |\u0394\u03B2| > 0.10", value: pct(pf.fractionBeyond10) }
      );
    }
    const r = s.resources;
    if (r) {
      const top = r.perChromosome[0];
      rows.push(
        {
          label: "Compute: workers \xD7 threads",
          value: `${r.workers} \xD7 ${r.threadsPerWorker} (${r.workers * r.threadsPerWorker} core${r.workers * r.threadsPerWorker == 1 ? "" : "s"})`
        },
        { label: "Compute: wall time", value: `${(r.wallMs / 1e3).toFixed(1)} s` },
        {
          label: "Compute: peak memory per worker",
          value: `${Math.round(r.peakWorkerMemoryMb).toLocaleString()} MB${top ? ` (${top.chr}, ${top.probes.toLocaleString()} CpGs)` : ""}`
        },
        { label: "Compute: peak memory, worker pool", value: `${Math.round(r.peakPoolMemoryMb).toLocaleString()} MB` },
        { label: "Compute: worker CPU time", value: `${r.workerCpuSeconds.toFixed(1)} s` },
        {
          label: "Compute: server process",
          value: `+${Math.round(r.nodeRssDeltaMb).toLocaleString()} MB, ${r.nodeCpuSeconds.toFixed(1)} s CPU`
        }
      );
    }
    return rows;
  }
  /** The p-value table's columns: the columns naming a row, the effect size, the columns of the data
   * type, then the p-values. Each column holds its header and its cell, so the two cannot drift
   * apart. effectIndex is the index of the effect-size column. */
  getTableColumns() {
    const run = { settings: this.settings, config: this.config, scan: this.scan };
    if (this.handler.pValueTableRows) return this.handler.pValueTableRows.getColumns(run);
    const effect = this.handler.getTableEffectColumn?.(run) || {
      label: "log\u2082(fold-change)",
      value: (d) => roundValueAuto(d.fold_change)
    };
    const pValues = this.singlePValue ? [{ label: this.pValueLabel, value: (d) => roundValueAuto(d.original_p_value) }] : [
      { label: "Original p-value", value: (d) => roundValueAuto(d.original_p_value) },
      {
        label: "Adjusted p-value",
        value: (d) => d.adjusted_p_value != void 0 ? roundValueAuto(d.adjusted_p_value) : ""
      }
    ];
    const idColumns = this.handler.getIdColumns(this.settings, this.termdbConfig);
    return {
      columns: [...idColumns, effect, ...this.handler.getExtraColumns?.(run) || [], ...pValues],
      effectIndex: idColumns.length
    };
  }
  /** the actions of the data type that this run cannot offer */
  setUserActions() {
    const run = { settings: this.settings, config: this.config, scan: this.scan, termdbConfig: this.termdbConfig };
    return { noShow: new Set(this.handler.getHiddenActions?.(run) || []) };
  }
};

// plots/volcano/groupColors.ts
function groupColors(config) {
  const g = config?.samplelst?.groups;
  if (!g?.length) return {};
  const values = config?.tw?.term?.values;
  const pick = (i) => values?.[g[i]?.name]?.color || g[i]?.color;
  const out = {};
  const c1 = pick(0);
  const c2 = pick(1);
  if (c1) out.group1 = c1;
  if (c2) out.group2 = c2;
  return out;
}

// plots/volcano/interactions/VolcanoInteractions.ts
var VolcanoInteractions = class {
  constructor(app, id, dom) {
    this.app = app;
    this.dom = dom;
    this.id = id;
    this.pValueTableData = [];
    this.data = [];
    this.totalSignificantRows = 0;
    this.provenance = "";
  }
  /** Launches a multi-term select tree
   * On submit, dispatches a plot_edit action with the new confounders */
  async confoundersMenu() {
    const state = this.app.getState();
    const config = state.plots.find((p) => p.id === this.id);
    if (!findVolcanoHandler(config.termType)?.actions.includes("confounders")) return;
    const allowedGroupNames = /* @__PURE__ */ new Set([config.samplelst.groups[0].name, config.samplelst.groups[1].name]);
    const grpTerms = new Set(
      (this.app?.vocabApi?.state.groups || []).filter((g) => allowedGroupNames.has(g.name)).flatMap(
        (g) => g.filter.lst.flatMap((f) => {
          if (f.tvs?.term) return f.tvs.term;
          else return f.lst.map((l) => l.tvs.term);
        })
      )
    );
    const disable_terms = grpTerms.size ? Array.from(grpTerms) : [];
    const maxNum = config.settings.volcano.method == "edgeR" ? 1 : 2;
    const ui = new MultiTermWrapperEditUI({
      app: this.app,
      callback: async (tws) => {
        this.dom.actionsTip.hide();
        await this.app.dispatch({
          type: "plot_edit",
          id: this.id,
          config: { confounderTws: tws }
        });
      },
      holder: this.dom.actionsTip.d,
      headerText: "Select confounders",
      maxNum,
      state,
      twList: config.confounderTws,
      disable_terms
    });
    await ui.renderUI();
  }
  download(termType) {
    this.dom.actionsTip.clear().showunder(this.dom.controls.select("div").node());
    const starburst = this.dom.holder.select('[data-testid="sjpp-volcano-starburst"]:not([hidden]) svg').node();
    const opts = [
      {
        text: starburst ? "Download volcano plot" : "Download plot",
        callback: () => {
          const svg = this.dom.holder.select("#sjpp-volcano-svg").node();
          to_svg(svg, `Differential ${termType} analysis volcano`, { apply_dom_styles: true });
        }
      },
      ...starburst ? [
        {
          text: "Download starburst plot",
          callback: () => to_svg(starburst, "Methylation and expression by isoform", { apply_dom_styles: true })
        }
      ] : [],
      {
        // DAP volcanoes report a single FDR rather than a p-value.
        text: findVolcanoHandler(termType)?.fdrOnly ? "Download FDR table" : "Download p-value table",
        callback: (itemDiv) => this.downloadPvalueTable(termType, itemDiv)
      }
    ];
    for (const opt of opts) {
      const itemDiv = this.dom.actionsTip.d.append("div").attr("class", "sja_menuoption").text(opt.text);
      itemDiv.on("click", () => opt.callback(itemDiv));
    }
  }
  /* The interactive table only holds the most-significant maxInteractiveDots rows, because the
  	dot overlay has to stay responsive. The download has no such constraint, so it should be the
  	COMPLETE set of significant rows: when the two differ, re-request with the cap lifted and write
  	those rows instead.
  
  	That second request is cheap. volcanoRender is deliberately not part of the DA cache key (see
  	dmKeyInputs in server/src/diffMeth/dmCache.ts), so lifting the cap re-uses the cached R result
  	and pays only for a re-render.
  
  	If the re-request fails the download still happens, with the capped rows and a note saying so --
  	losing the file entirely would be a worse outcome than a disclosed subset. */
  async downloadPvalueTable(termType, itemDiv) {
    const date = fileDateStamp();
    const label = findVolcanoHandler(termType)?.fdrOnly ? "fdr" : "p-value";
    let { rows, columns } = this.pValueTableData;
    let subsetNote;
    const tableRows = findVolcanoHandler(termType)?.pValueTableRows;
    const sortedBy = tableRows?.sortedBy || "fold-change";
    const dotCount = tableRows ? this.data.length : rows.length;
    const cappedNote = (reason) => `Top ${dotCount.toLocaleString()} of ${this.totalSignificantRows.toLocaleString()} significant results, selected by adjusted p-value and sorted by ${sortedBy}. This file is not the complete result set (${reason}).`;
    if (this.totalSignificantRows > dotCount) {
      if (!this.fetchAllRows) subsetNote = cappedNote("complete set unavailable");
      else {
        const restore = itemDiv?.text();
        itemDiv?.text(`Preparing ${this.totalSignificantRows.toLocaleString()} rows...`);
        try {
          const full = await this.fetchAllRows();
          rows = full.rows;
          columns = full.columns;
        } catch (e) {
          subsetNote = cappedNote(`could not retrieve the complete set: ${e?.message || e}`);
        } finally {
          if (restore) itemDiv?.text(restore);
        }
      }
    }
    const note = [subsetNote, this.provenance && `Run: ${this.provenance}`].filter(Boolean).join(" | ");
    downloadTable(rows, columns, `${label}-table-${date}.tsv`, note || void 0);
  }
  async highlightDataPoint(value) {
    const config = this.app.getState().plots.find((p) => p.id === this.id);
    const highlightedData = config.highlightedData.includes(value) ? config.highlightedData.filter((d) => d !== value) : [...config.highlightedData, value];
    await this.app.dispatch({
      type: "plot_edit",
      id: this.id,
      config: { highlightedData }
    });
  }
  /** Launches a plot of a dot, such as one that a handler builds, in a separate sandbox */
  launchPlot(config) {
    this.app.dispatch({ type: "plot_create", config });
  }
  /** When clicking on a gene, launches the box plot of its expression in a separate sandbox */
  launchBoxPlot(value) {
    const config = this.app.getState().plots.find((p) => p.id === this.id);
    const values = {};
    for (const group of config.samplelst.groups) {
      values[group.name] = {
        key: group.name,
        label: group.name,
        list: group.values
      };
    }
    this.app.dispatch({
      type: "plot_create",
      config: {
        chartType: "summary",
        childType: "boxplot",
        term: { q: { mode: "continuous" }, term: { gene: value, name: value, type: GENE_EXPRESSION } },
        term2: {
          q: { groups: config.tw.q.groups, type: "custom-samplelst" },
          term: config.tw.term
        }
      }
    });
  }
  /** Launch a violin plot for a gene expression data point. */
  launchViolinGeneExp(value) {
    const config = this.app.getState().plots.find((p) => p.id === this.id);
    this.app.dispatch({
      type: "plot_create",
      config: {
        chartType: "summary",
        childType: "violin",
        term: {
          q: { mode: "continuous" },
          term: {
            gene: value,
            name: value,
            type: config.termType
          }
        },
        term2: {
          q: { groups: config.tw.q.groups, type: "custom-samplelst" },
          term: config.tw.term
        }
      }
    });
  }
  /** Per-sample methylation along a gene, next to its expression, or over a region, with the volcano's groups as a
   * strip. dmrFile: the track file of this volcano's scan, whose DMRs the track then marks */
  launchMethylationLocus(at, dmrFile) {
    const state = this.app.getState();
    const config = state.plots.find((p) => p.id === this.id);
    const groups = withOthersGroup(config.tw.q.groups, state.termfilter);
    return launchMethylationBrowser(
      this.app,
      at,
      { q: { groups, type: "custom-samplelst" }, term: config.tw.term },
      dmrFile,
      config.filter
    );
  }
  /** Every gene's promoter and body methylation change against its expression change, for this volcano's groups */
  launchStarburst() {
    const config = this.app.getState().plots.find((p) => p.id === this.id);
    const s = config.settings.volcano;
    this.app.dispatch({
      type: "plot_create",
      config: {
        chartType: "methylationStarburst",
        tw: { q: { groups: config.tw.q.groups }, term: config.tw.term },
        // this volcano's own sample filter, when it has one
        filter: config.filter,
        excludeSexChr: !!s.excludeSexChr
      }
    });
  }
  /** show or hide the starburst beside a DMR scan's volcano: its own setting, which the volcano's state leaves out, so
   * the volcano does not re-run */
  openEmbeddedStarburst(open) {
    return this.app.dispatch({
      type: "plot_edit",
      id: this.id,
      config: { settings: { methylationStarburst: { open } } }
    });
  }
  launchGeneSetEdit() {
    const plotConfig = this.app.getState().plots.find((p) => p.id === this.id);
    const holder = this.dom.actionsTip.d.append("div").style("padding", "5px");
    const rowKey = getVolcanoHandler(plotConfig.termType).getRowKey;
    const limitedGenesList = this.data.map((d) => rowKey(d));
    new GeneSetEditUI({
      holder,
      genome: this.app.opts.genome,
      vocabApi: this.app.vocabApi,
      limitedGenesList,
      geneList: plotConfig.highlightedData.map((d) => {
        return { gene: d };
      }),
      customInputs: [
        {
          label: "Cancel highlight",
          getDisplayStyle: () => plotConfig.highlightedData.length > 0 ? "" : "none",
          showInput: async () => {
            await this.app.dispatch({
              type: "plot_edit",
              id: this.id,
              config: { highlightedData: [] }
            });
            this.dom.actionsTip.hide();
          }
        }
      ],
      callback: async (result) => {
        const highlightedData = result.geneList.map((d) => d.gene);
        await this.app.dispatch({
          type: "plot_edit",
          id: this.id,
          config: { highlightedData }
        });
        this.dom.actionsTip.hide();
      }
    });
  }
  /** Opens the region view on a DMR of a scan: a window on the scan's own DMRcate run -- its
   * chromosomes, lambda, C and FDR -- so it draws the DMRs the volcano drew, from the cache. Takes the
   * scan rather than a region alone so it cannot be opened from an element class, whose hits come
   * from another test: a per-element comparison that DMRcate's de novo calls need not agree with. */
  async launchDmr(d, scan) {
    const config = this.app.getState().plots.find((p) => p.id === this.id);
    const colors = groupColors(config);
    const s = config.settings.volcano;
    const termfilter = this.app.getState().termfilter;
    const groups = withOthersGroup(config.samplelst.groups, termfilter);
    const sent = this.daRequest ?? termfilter;
    const k = scan.dmrcate;
    const dmrConfig = {
      chartType: "dmr",
      headerText: `DMR: ${d.chr}:${d.start}-${d.stop}`,
      coordinateOverride: { chr: d.chr, start: d.start, stop: d.stop },
      // the samples of each group, or the filter of a group that is defined by one
      group1: getGroupForRegion(groups[0]),
      group2: getGroupForRegion(groups[1]),
      group1Name: groups[0].name,
      group2Name: groups[1].name,
      settings: {
        colors,
        lambda: k?.lambda ?? s.lambda,
        C: k?.C ?? s.C,
        fdr_cutoff: k?.fdr_cutoff ?? s.fdrCutoff,
        // the floor the scan's counts were made with, which the control may since have left
        minDeltaBeta: scan.minDeltaBeta
      },
      scanChromosomes: scan.runChromosomes,
      // the scan's confounding factors, as its request sent them (VolcanoModel.addConfounderTw, sendsConfounders)
      ...sendsConfounders(s, this.app.vocabApi.termdbConfig) ? { tw: config.confounderTws?.[0], tw2: config.confounderTws?.[1] } : {},
      // the filter the scan request sent, which leaves out the samples with no value of a factor in it
      filter: sent.filter,
      // the scan drops DMRs with fewer CpGs; the region view drops them too
      minCpgs: scan.minCpgs,
      // and the DMRs without its y-axis statistic
      yAxis: scan.yAxis,
      /* the cohort filter the scan request sent, which resolves a filter-defined group that carries none
      of its own; a different cohort would be a different run */
      filter0: sent.filter0,
      ...scan.globalMethylation?.controlMeanDepth != null && scan.globalMethylation?.caseMeanDepth != null ? {
        readDepth: {
          control: scan.globalMethylation.controlMeanDepth,
          case: scan.globalMethylation.caseMeanDepth
        }
      } : {}
    };
    this.app.dispatch({
      type: "plot_create",
      config: dmrConfig
    });
  }
  /* Open a genome browser on a scan's DMR, with the scan's own DMRs as a track. The scan wrote
  every DMR it called to a bedj file in the server's cache (at the CpG floor the volcano counts
  at), so the track is an ordinary file tk: the browser reads whatever region is in view from it,
  including after the reader types another position into the search box. Opened on the DMR with
  room either side. */
  /** A genome browser on a methylation hit: a scan's DMR, with the scan's DMRs as a track, or an element-class hit
   * (promoter, cCRE), with the genes and cCREs around it and no DMR track, since no DMRs were called */
  async launchMethylationGenomeBrowser(d, scan) {
    const tracks = [];
    const ccre = (this.app.opts.genome?.tracks || []).find((t) => t.name == CCRE_TRACK_NAME);
    if (ccre) tracks.push(structuredClone(ccre));
    if (scan?.bedjFile) {
      tracks.push({
        type: "bedj",
        name: "Scan DMRs",
        // the file is under the server's bedj cache dir, not the tp dir
        isCache: true,
        file: scan.bedjFile,
        stackheight: 14,
        // drives both the fill and the block legend, which counts each class in view
        categories: {
          hyper: { label: "Hypermethylated DMR", color: HYPER_COLOR },
          hypo: { label: "Hypomethylated DMR", color: HYPO_COLOR }
        }
      });
    }
    const pad = Math.max(5e3, d.stop - d.start);
    this.app.dispatch({
      type: "plot_create",
      config: {
        chartType: "genomeBrowser",
        // a coordinate with no gene: genomic mode, whatever mode the dataset defaults the browser to
        blockIsProteinMode: false,
        geneSearchResult: { chr: d.chr, start: Math.max(0, d.start - pad), stop: d.stop + pad },
        tracks
      }
    });
  }
  /* Open the genome browser at the selected intron cluster.
     Create one junction track for each group: 
         The control group's junctions point up.
  	   The case group's junctions point down.
     Each track displays all junctions from the dataset's junction file,
     using read counts from the samples in that group.
     For junctions that are introns of a cluster of the analysis, anywhere the browser goes,
         show the group's PSI value, splicing event, and splicing class in the tooltip.
     A track holds the analysis request, as the volcano config holds its settings, and not the introns: it reads
     those in view from the server on each load, see getDiffSplicePsi() in j2/tk.js. */
  launchSpliceGenomeBrowser(d) {
    if (!d.introns) {
      sayerror(
        this.dom.error.style("display", ""),
        "This result has no intron data. Please re-run the analysis to open the genome browser."
      );
      return;
    }
    const cluster = d.cluster_id.slice(d.cluster_id.indexOf(":") + 1);
    const pad = Math.max(500, Math.round((d.stop - d.start) * 0.2));
    const request = { ...this.daRequest };
    delete request.volcanoRender;
    const groups = request.samplelst.groups;
    const track = (i, group) => ({
      type: "j2",
      name: `${groups[i].name}${d.genes ? " " + d.genes : ""} ${cluster}`,
      ...groupTrackFilters(groups[i]),
      diffSplice: { request, group },
      ...i == 1 ? { pointDown: true } : {}
    });
    this.app.dispatch({
      type: "plot_create",
      config: {
        chartType: "genomeBrowser",
        blockIsProteinMode: false,
        // cluster start/stop are the 1-based exon boundaries
        geneSearchResult: { chr: d.chr, start: Math.max(0, d.start - 1 - pad), stop: d.stop + pad },
        tracks: [track(0, "control"), track(1, "case")]
      }
    });
  }
  /** Launch a violin/box plot for a DNA methylation promoter.
   * Creates a methylation term using the promoter's chr/start/stop coordinates.
   * The tw handler fills in id and unit from termdbConfig. */
  launchDNAMethViolin(d) {
    const config = this.app.getState().plots.find((p) => p.id === this.id);
    const elementType = config?.settings?.volcano?.elementType;
    const genomicFeatureType = elementType === DMR_SCAN_ELEMENT_TYPE ? "region" : d.promoter_id ? "promoter" : "gene";
    const featureName = genomicFeatureType === "gene" ? d.gene_name?.split(",")[0]?.trim() || "" : "";
    const term = {
      genomicFeatureType,
      featureName,
      type: DNA_METHYLATION,
      chr: d.chr,
      start: d.start,
      stop: d.stop
    };
    if (genomicFeatureType === "promoter" && elementType) term.elementType = elementType;
    if (genomicFeatureType !== "gene") {
      const noun = elementNoun(elementType).one;
      const unit = term.elementType && this.app.vocabApi.termdbConfig.queries?.dnaMethylation?.unit || getDNAMethUnit(genomicFeatureType, this.app.vocabApi);
      term.unit = unit;
      term.name = getDNAMethTermName(term, unit, noun);
    }
    this.app.dispatch({
      type: "plot_create",
      config: {
        chartType: "summary",
        childType: "violin",
        term: {
          q: { mode: "continuous" },
          term
        },
        term2: {
          q: { groups: config.tw.q.groups, type: "custom-samplelst" },
          term: config.tw.term
        }
      }
    });
  }
  /** Launches hierCluster of the up to 100 significant rows with the smallest adjusted p-values, as the terms of
   * the handler's clusterTerms: the gene expression of each row's gene when the handler has none */
  async launchDEGClustering() {
    const volcanoConfig = this.app.getState().plots.find((p) => p.id === this.id);
    const cluster = getVolcanoHandler(volcanoConfig.termType).clusterTerms || geneClusterTerms;
    const tws = [...this.data].sort((a, b) => Number(a.adjusted_p_value) - Number(b.adjusted_p_value)).map((d) => cluster.getTerm(d, this.app.vocabApi)).filter((term) => term).slice(0, 100).map((term) => ({ term, q: {} }));
    const group = { lst: tws, type: "hierCluster" };
    const customVariable = volcanoConfig.tw;
    const annotationGroup = { lst: [customVariable] };
    const config = {
      chartType: "hierCluster",
      termgroups: [group, annotationGroup],
      dataType: cluster.dataType,
      filter: getGroupsFilter(customVariable)
    };
    await this.app.dispatch({
      type: "plot_create",
      config: structuredClone(config)
    });
  }
};
function getGroupsFilter(tw) {
  if (!tw.q?.groups?.some((g) => g.filter && !Array.isArray(g.values))) {
    return { in: true, join: "", type: "tvslst", lst: [{ type: "tvs", tvs: { term: tw.term } }] };
  }
  const lst = tw.q.groups.map((g) => getGroupFilterEntry(tw, g.name));
  return { in: true, join: lst.length > 1 ? "or" : "", type: "tvslst", lst };
}
var geneClusterTerms = {
  dataType: GENE_EXPRESSION,
  getTerm: (d, vocabApi) => {
    if (!d.gene_name || d.unknownGene) return;
    return { gene: d.gene_name, name: `${d.gene_name} ${getGEunit(vocabApi)}`, type: GENE_EXPRESSION };
  }
};
function groupTrackFilters(group) {
  if (group.filter && !Array.isArray(group.values)) {
    return {
      filterObj: structuredClone(group.filter),
      ...group.filter0 !== void 0 ? { filter0: structuredClone(group.filter0) } : {}
    };
  }
  return { filterObj: getSamplelstFilter(group.values.map((v) => v.sampleId)) };
}

// plots/volcano/view/VolcanoPlotView.ts
var VolcanoPlotView = class {
  constructor(dom, interactions, termType) {
    this.dom = dom;
    this.interactions = interactions;
    this.termType = termType;
    const actions = this.dom.holder.append("div").attr("id", "sjpp-volcano-actions").style("display", "block").style("z-index", 1).style("position", "relative");
    this.row = this.dom.holder.append("div").attr("id", "sjpp-volcano-row").style("display", "flex").style("flex-wrap", "wrap").style("gap", "20px").style("align-items", "flex-start");
    const svg = this.row.append("svg").style("display", "block").attr("id", "sjpp-volcano-svg");
    this.starburstDiv = this.row.append("div").attr("data-testid", "sjpp-volcano-starburst").property("hidden", true).style("inline-size", "min-content").style("white-space", "normal");
    this.volcanoDom = {
      actions,
      svg,
      pValueTable: void 0,
      top: void 0,
      xAxis: void 0,
      xAxisLabel: void 0,
      yAxis: void 0,
      yAxisLabel: void 0,
      plot: void 0
    };
  }
  /** looked up on use, not in the constructor: a volcano of an unsupported type is still created,
   * and fails when it asks for data */
  get handler() {
    return getVolcanoHandler(this.termType);
  }
  render(settings, viewData) {
    this.settings = settings;
    this.viewData = viewData;
    const plotDim = this.viewData.plotDim;
    this.initDom();
    this.renderUserActions();
    this.renderPlot(plotDim);
    renderDataPoints(this);
    this.renderFoldChangeLine(plotDim);
    this.attachInteractions(plotDim);
    if (this.settings.showPValueTable) this.renderPValueTable();
  }
  initDom() {
    this.volcanoDom.actions.selectAll("*").remove();
    this.volcanoDom.svg.selectAll("*").remove();
    const svg = this.volcanoDom.svg;
    this.volcanoDom.top = svg.append("g").attr("id", "sjpp-volcano-top");
    this.volcanoDom.xAxis = svg.append("g").attr("id", "sjpp-volcano-xAxis");
    this.volcanoDom.yAxis = svg.append("g").attr("id", "sjpp-volcano-yAxis");
    this.volcanoDom.xAxisLabel = svg.append("text").attr("id", "sjpp-volcano-xAxisLabel").attr("text-anchor", "middle");
    this.volcanoDom.yAxisLabel = svg.append("text").attr("id", "sjpp-volcano-yAxisLabel").attr("text-anchor", "middle");
    this.volcanoDom.plot = svg.append("g").attr("id", "sjpp-volcano-plot");
    this.dom.holder.select("#sjpp-volcano-pValueTable").remove();
    if (!this.settings.showPValueTable) return;
    this.volcanoDom.pValueTable = this.row.append("div").attr("id", "sjpp-volcano-pValueTable").attr("data-testid", "sjpp-volcano-pValueTable").style("display", "inline-block").style("vertical-align", "top");
  }
  renderUserActions() {
    this.dom.actionsTip.d.style("overflow", "hidden");
    this.volcanoDom.actions.style("margin-left", "20px").style("padding", "5px");
    this.addActionButton("Confounding factors", "confounders", () => this.interactions.confoundersMenu());
    this.addActionButton("Highlight genes", "highlight", () => this.interactions.launchGeneSetEdit());
    this.addActionButton(
      "Statistics",
      "statistics",
      () => {
        this.renderStatsMenu();
      },
      { whenOpen: "Hide statistics" }
    );
    if (hasIsoformStarburst(this.interactions.app.vocabApi.termdbConfig)) {
      const label = "Methylation vs expression by isoform";
      if (!this.viewData.scan) this.addActionButton(label, "starburst", () => this.interactions.launchStarburst());
      else {
        const isOpen = () => !!this.interactions.app.getState().plots.find((p) => p.id == this.interactions.id)?.settings?.methylationStarburst?.open;
        const text = (open) => open ? `Hide ${label.toLowerCase()}` : label;
        this.addActionButton(text(isOpen()), "starburst", async (button) => {
          this.dom.actionsTip.hide();
          const open = !isOpen();
          button.text(text(open));
          await this.interactions.openEmbeddedStarburst(open);
        });
      }
    }
    const SIG_PREFIX = "Number of significant ";
    const sigRow = this.viewData.statsData.find((d) => d.label.startsWith(SIG_PREFIX));
    const numSigGenes = Number(sigRow?.value ?? 0);
    if (numSigGenes) {
      const n = numSigGenes.toLocaleString();
      const up = this.viewData.numSignificantUp;
      const down = this.viewData.numSignificantDown;
      const words = this.handler.directions || { up: "up", down: "down" };
      const split = up + down > 0 ? ` (${up.toLocaleString()} ${words.up} / ${down.toLocaleString()} ${words.down})` : "";
      const off = this.viewData.xOffset;
      const centered = this.viewData.centered ? `, centered on median \u0394\u03B2 ${off > 0 ? "+" : ""}${off.toFixed(3)}` : "";
      const noun = this.handler.getSignificantNoun?.(this.settings, this.viewData.scan) ?? `significant ${sigRow.label.slice(SIG_PREFIX.length)}`;
      const sigText = `${n} ${noun}` + split + centered + ":";
      this.volcanoDom.actions.append("span").text(sigText).style("margin-left", "10px").style("font-weight", "bold");
      const pValueTableButtonText = this.settings.showPValueTable ? "Hide p-value table" : "Show p-value table";
      this.addActionButton(pValueTableButtonText, "pValueTable", async () => {
        const showTable = !this.settings.showPValueTable;
        await this.interactions.app.dispatch({
          type: "plot_edit",
          id: this.interactions.id,
          config: { settings: { volcano: { showPValueTable: showTable } } }
        });
      });
    }
    const termdbConfig = this.interactions.app.vocabApi.termdbConfig;
    if (numSigGenes && numSigGenes >= 3 && (this.handler.clusterTerms?.isAvailable?.(termdbConfig) ?? true)) {
      const noun = this.handler.getSignificantNoun?.(this.settings, this.viewData.scan) ?? "DE genes";
      this.addActionButton(
        `Hierarchical clustering of ${numSigGenes > 100 ? "top 100" : numSigGenes} ${noun}`,
        "clustering",
        async () => {
          await this.interactions.launchDEGClustering();
        }
      );
    }
  }
  /** Renders the button of an action that the handler of the data type offers and this run does not
   * hide. The buttons keep the order of the calls in renderUserActions().
   *
   * Pass `opts.whenOpen` to make the button a toggle: clicking once opens
   * the actionsTip with the callback's content and swaps the button text
   * to `whenOpen` ("Hide statistics", etc.); clicking again hides the tip
   * and restores the original text. The text also restores when the tip
   * closes via Esc or outside-click (Menu.onHide hook), and when another
   * action button hijacks the tip (the loop below resets all toggles
   * before showing the new content). */
  addActionButton(text, action, callback, opts) {
    if (this.viewData.userActions.noShow.has(action)) return;
    if (!this.handler.actions.includes(action)) return;
    const button = this.volcanoDom.actions.append("button").attr("class", "sja_menuoption").style("margin", "3px").style("padding", "3px").text(text).on("click", async () => {
      const whenOpen = opts?.whenOpen;
      if (whenOpen && button.text() === whenOpen) {
        this.dom.actionsTip.hide();
        return;
      }
      this.volcanoDom.actions.selectAll('button[data-volcano-toggle-open="1"]').each(function() {
        const b = select_default(this);
        const closed = b.attr("data-volcano-toggle-closed");
        if (closed) b.text(closed).attr("data-volcano-toggle-open", null);
        this.parent_menu = void 0;
        const eh = this.__volcanoEscHandler;
        if (eh) {
          document.removeEventListener("keydown", eh);
          this.__volcanoEscHandler = void 0;
        }
      });
      this.dom.actionsTip.clear().showunder(button.node());
      if (whenOpen) {
        button.text(whenOpen).attr("data-volcano-toggle-open", "1").attr("data-volcano-toggle-closed", text);
        button.node().parent_menu = this.dom.actionsTip.dnode;
        const escHandler = (e) => {
          if (e.key === "Escape") this.dom.actionsTip.hide();
        };
        document.addEventListener("keydown", escHandler);
        button.node().__volcanoEscHandler = escHandler;
        this.dom.actionsTip.onHide = () => {
          button.text(text).attr("data-volcano-toggle-open", null);
          button.node().parent_menu = void 0;
          document.removeEventListener("keydown", escHandler);
          button.node().__volcanoEscHandler = void 0;
        };
      } else {
        this.dom.actionsTip.onHide = void 0;
      }
      await callback(button);
    });
  }
  renderPlot(plotDim) {
    this.volcanoDom.svg.attr("width", plotDim.svg.width).attr("height", plotDim.svg.height);
    this.renderTermInfo(plotDim);
    this.volcanoDom.yAxisLabel.attr(
      "transform",
      `translate(${plotDim.yAxisLabel.x}, ${plotDim.yAxisLabel.y}) rotate(-90)`
    );
    this.setSvgSubscriptLabel(this.volcanoDom.yAxisLabel, "-log", "10", `(${this.viewData.pValueLabel})`);
    this.volcanoDom.xAxisLabel.attr("transform", `translate(${plotDim.xAxisLabel.x}, ${plotDim.xAxisLabel.y})`);
    const { field } = getPlottedEffect(this.handler, this.settings);
    if (field == "delta_psi") {
      this.volcanoDom.xAxisLabel.selectAll("*").remove();
      this.volcanoDom.xAxisLabel.text(this.viewData.deltaPsiAxisLabel || "\u0394PSI (case \u2212 control)");
    } else if (field == "delta_beta") {
      this.volcanoDom.xAxisLabel.selectAll("*").remove();
      this.volcanoDom.xAxisLabel.text(this.viewData.deltaBetaAxisLabel || "\u0394\u03B2 (case \u2212 control)");
    } else {
      this.volcanoDom.xAxisLabel.text(null);
      this.setSvgSubscriptLabel(this.volcanoDom.xAxisLabel, "log", "2", "(fold-change)");
    }
    this.renderScale(plotDim.xScale);
    this.renderScale(plotDim.yScale, true);
    if (this.viewData.volcanoPng) {
      this.volcanoDom.plot.append("image").attr("href", `data:image/png;base64,${this.viewData.volcanoPng}`).attr("x", plotDim.plot.x).attr("y", plotDim.plot.y).attr("width", plotDim.plot.width).attr("height", plotDim.plot.height).attr("preserveAspectRatio", "none");
    }
  }
  renderTermInfo(plotDim) {
    if (this.viewData.termInfo == void 0) return;
    this.volcanoDom.top.attr("transform", `translate(${plotDim.top.x}, ${plotDim.top.y})`);
    const y = this.viewData.termInfo.y;
    const addLabel = (term) => {
      return this.volcanoDom.top.append("text").attr("font-size", "0.9em").attr("transform", `translate(${term.x}, ${y + 10})`).text(term.label);
    };
    const firstTerm = this.viewData.termInfo.first;
    addLabel(firstTerm);
    const secondTerm = this.viewData.termInfo.second;
    const secondLabel = addLabel(secondTerm);
    secondLabel.attr("text-anchor", "end");
  }
  renderScale(scale, isLeft = false) {
    const scaleG = this.volcanoDom[isLeft ? "yAxis" : "xAxis"].append("g").attr("transform", `translate(${scale.x}, ${scale.y})`).call(isLeft ? axisLeft(scale.scale) : axisBottom(scale.scale));
    axisstyle({
      axis: scaleG,
      color: "black",
      showline: true
    });
  }
  renderFoldChangeLine(plotDim) {
    this.volcanoDom.plot.append("line").attr("stroke", "#ccc").attr("shape-rendering", "crispEdges").attr("x1", plotDim.logFoldChangeLine.x).attr("x2", plotDim.logFoldChangeLine.x).attr("y1", plotDim.logFoldChangeLine.y1).attr("y2", plotDim.logFoldChangeLine.y2);
  }
  renderStatsMenu() {
    for (const img of this.viewData.images || []) {
      this.dom.actionsTip.d.append("img").style("display", "inline-block").style("margin-left", "10px").style("margin-top", "-30px").attr("width", 450).attr("height", 450).attr("src", img.src);
    }
    const tableHolder = this.dom.actionsTip.d.append("div").style("display", this.viewData.images.length == 1 ? "inline-block" : "block").style("margin", `${this.viewData.images.length == 1 ? `40px 10px` : `0px 0px`} 0px 5px`).style("vertical-align", "top");
    const table = table2col({ holder: tableHolder });
    for (const d of this.viewData.statsData) {
      const [td1, td2] = table.addRow();
      td1.text(d.label);
      td2.style("text-align", "end").text(Number.isInteger(d.value) ? d.value.toLocaleString() : d.value);
    }
  }
  renderPValueTable() {
    if (!this.settings.showPValueTable) return;
    const maxTableRows = 5e3;
    const allRows = this.viewData.pValueTableData.rows;
    const rows = allRows.length > maxTableRows ? allRows.slice(0, maxTableRows) : allRows;
    if (allRows.length > maxTableRows) {
      this.volcanoDom.pValueTable.append("div").style("padding", "5px 10px").style("font-size", ".8em").style("color", "#666").text(
        `Showing top ${maxTableRows.toLocaleString()} of ${allRows.length.toLocaleString()} significant results (sorted by ${this.handler.pValueTableRows?.sortedBy || "fold-change"})`
      );
    }
    renderTable({
      columns: this.viewData.pValueTableData.columns,
      rows,
      div: this.volcanoDom.pValueTable,
      showLines: true,
      maxHeight: `${this.viewData.pValueTableData.height}px`,
      resize: true,
      header: { allowSort: true },
      noRadioBtn: true,
      noButtonCallback: (i) => {
        const key = this.viewData.pValueTableData.rowKeys.get(rows[i]);
        if (!key) return;
        this.interactions.highlightDataPoint(key);
      },
      hoverEffects: (tr, row) => {
        const circles = this.volcanoDom.plot.selectAll("circle").nodes();
        const key = this.viewData.pValueTableData.rowKeys.get(row);
        const circle = circles.find((d) => this.handler.getRowKey(d.__data__) == key);
        if (!circle || circle.__data__.highlighted) return;
        let clone;
        tr.on("mouseover", () => {
          if (circle.__data__.highlighted || clone) return;
          clone = this.volcanoDom.plot.node()?.appendChild(circle.cloneNode(true));
          clone.setAttribute("fill-opacity", 0.9);
        });
        tr.on("mouseleave", () => {
          if (!clone) return;
          clone.remove();
          clone = null;
        });
        this.volcanoDom.pValueTable.on("mouseover", () => {
          selectAll_default(circles).attr("stroke-opacity", 0.075);
        });
        this.volcanoDom.pValueTable.on("mouseleave", () => {
          selectAll_default(circles).attr("stroke-opacity", (d) => d.significant ? 0.35 : 0.2);
        });
      }
    });
  }
  setSvgSubscriptLabel(textElem, prefix, subscript, suffix) {
    textElem.text(null);
    textElem.append("tspan").text(prefix);
    textElem.append("tspan").attr("baseline-shift", "sub").attr("font-size", "0.7em").text(subscript);
    textElem.append("tspan").text(suffix);
  }
  attachInteractions(plotDim) {
    const points = this.viewData.pointData;
    if (!points || points.length === 0) return;
    const dotRadiusPx = this.viewData.plotExtent.dotRadiusPx;
    const hitRadius = dotRadiusPx + 3;
    const highlightRadius = Math.max(0.5, dotRadiusPx - 0.5);
    const highlightColor = this.settings.defaultHighlightColor;
    const hoverLayer = this.volcanoDom.plot.append("g").attr("id", "sjpp-volcano-hover").style("pointer-events", "none");
    const cover = this.volcanoDom.plot.append("rect").attr("id", "sjpp-volcano-cover").attr("x", plotDim.plot.x).attr("y", plotDim.plot.y).attr("width", plotDim.plot.width).attr("height", plotDim.plot.height).attr("fill", "transparent").style("pointer-events", "all").style("cursor", "default");
    const circlePath = (r) => `M${r},0 A${r},${r} 0 1,1 ${-r},0 A${r},${r} 0 1,1 ${r},0 Z`;
    new DataPointInteractions({
      cover,
      hoverLayer,
      hoverTip: this.dom.tip,
      points,
      // Quadtree in cover-local space — d.x/d.y are SVG-absolute, so subtract
      // the plot rect's origin once when building the tree.
      getX: (d) => d.x - plotDim.plot.x,
      getY: (d) => d.y - plotDim.plot.y,
      hitRadius,
      toHoverSpec: (d) => ({
        path: circlePath(highlightRadius),
        // Hover layer lives in the same coord space as the dots (SVG-absolute),
        // so translate by d.x/d.y — NOT the cover-local pair.
        transform: `translate(${d.x},${d.y})`,
        fill: highlightColor,
        fillOpacity: 0.9,
        stroke: "none"
      }),
      maxTooltipRows: this.settings.maxTooltipGenes,
      itemNoun: "gene",
      renderSingleHoverTooltip: (d, container) => {
        const table = table2col({ holder: container.append("table") });
        this.addTooltipRows(d, table);
      },
      buildMultiHitTableData: (dots) => this.buildMultiHitTable(dots),
      getActions: (d) => this.getActionMenuOpts(d),
      renderSingleHitInfo: (d, container) => {
        const tbl = table2col({ holder: container.append("table") });
        this.addTooltipRows(d, tbl);
      },
      // a methylation hit is known by its element or region: it may name no gene, or share one with other hits
      getRowKey: (d) => this.handler.getRowKey(d)
    }).attach();
  }
  /** The hover table of several dots: the columns that name a row, the plotted effect size, and the
   * p-value that the y axis plots */
  buildMultiHitTable(dots) {
    const idColumns = this.handler.getIdColumns(this.settings, this.interactions.app.vocabApi.termdbConfig);
    const effect = getPlottedEffect(this.handler, this.settings);
    const { pValueLabel, singlePValue } = this.viewData;
    const pLabel = pValueLabel.charAt(0).toUpperCase() + pValueLabel.slice(1);
    const pField = singlePValue ? "original_p_value" : `${this.settings.pValueType}_p_value`;
    const columns = [
      ...idColumns.map((c) => ({ label: c.short ?? c.label })),
      { label: effect.short, sortable: true },
      { label: pLabel, sortable: true }
    ];
    const rows = dots.map((d) => [
      ...idColumns.map((c) => ({ value: c.value(d) })),
      { value: roundValueAuto(d[effect.field]) },
      { value: roundValueAuto(d[pField]) }
    ]);
    return { columns, rows };
  }
  /** Per-data-point action menu items (Violin / DMR / Box-plot), from the handler of the data type.
   * Used by both the single-gene click flow and the multi-gene click-menu rows so the launchers stay
   * in lock-step. */
  getActionMenuOpts(d) {
    const { app, id } = this.interactions;
    const termdbConfig = app.vocabApi.termdbConfig;
    return this.handler.getRowActions?.(d, {
      interactions: this.interactions,
      config: app.getState?.().plots.find((p) => p.id === id),
      termdbConfig,
      queries: termdbConfig?.queries,
      scan: this.viewData.scan
    }) || [];
  }
  /** Populates a `table2col` instance with the tooltip of one dot: the rows of the data type, around
   * the plotted effect size and the p-values that every data type shows */
  addTooltipRows(d, table) {
    const effect = getPlottedEffect(this.handler, this.settings);
    const shared = {
      effect: [effect.tooltip, roundValueAuto(d[effect.field])],
      // DAP carries a single FDR, a scan a single p; both are stored in original_p_value
      pValues: this.viewData.singlePValue ? [[this.viewData.pValueLabel, roundValueAuto(d.original_p_value)]] : [
        ["Original p-value", roundValueAuto(d.original_p_value)],
        ...d.adjusted_p_value != void 0 ? [["Adjusted p-value", roundValueAuto(d.adjusted_p_value)]] : []
      ]
    };
    const run = {
      settings: this.settings,
      scan: this.viewData.scan,
      termdbConfig: this.interactions.app.vocabApi.termdbConfig
    };
    for (const [label, value] of this.handler.getTooltipRows(d, run, shared)) addTooltipRow(table, label, value);
  }
};
function addTooltipRow(table, text, value) {
  const [td1, td2] = table.addRow();
  td1.html(text);
  td2.text(value);
}
function renderDataPoints(self) {
  self.volcanoDom.plot.selectAll("circle").data(self.viewData.pointData).enter().append("circle").attr("stroke", (d) => rgb(d.color).formatHex()).attr("stroke-opacity", (d) => d.significant ? 0.35 : 0.2).attr("stroke-width", 1).attr("fill", self.settings.defaultHighlightColor).attr("fill-opacity", (d) => d.highlighted ? 0.9 : 0).attr("cx", (d) => d.x).attr("cy", (d) => d.y).attr("r", (d) => d.radius).style("pointer-events", "none");
}
function hasIsoformStarburst(termdbConfig) {
  return !!(termdbConfig?.queries?.isoformExpressionCount && termdbConfig?.queries?.dnaMethylation?.regionAnalysis == "cpg");
}

// plots/volcano/VolcanoControlInputs.ts
var VolcanoControlInputs = class {
  constructor(config, termType, elementTypes, chromosomes, termdbConfig) {
    this.config = config;
    this.termType = termType;
    this.elementTypes = elementTypes || [];
    this.chromosomes = chromosomes || [];
    this.termdbConfig = termdbConfig;
    const handler = findVolcanoHandler(this.termType);
    const fdrOnly = !!handler?.fdrOnly;
    this.inputs = [
      {
        label: fdrOnly ? "FDR significance (-log\u2081\u2080)" : "P value significance (-log\u2081\u2080)",
        type: "number",
        chartType: "volcano",
        settingsKey: "pValue",
        title: fdrOnly ? "The FDR threshold to determine statistical significance" : "The p-value threshold to determine statistical significance",
        min: 0,
        // 5e-324 is the smallest positive number greater than 0 representable
        // in IEEE 64-bit floating point (i.e. javascripts native Number.MIN_VALUE)
        // -Math.log10(5e-324) = 323.3
        max: 323.3,
        step: 1
      },
      {
        label: "P value",
        type: "radio",
        chartType: "volcano",
        settingsKey: "pValueType",
        title: "Toggle between original and adjusted pvalues for volcano plot",
        // DAP files carry only a single FDR, and a DMR scan a single p, so there is nothing to
        // toggle between
        getDisplayStyle: (plot) => fdrOnly || isScanPlot(plot) ? "none" : "",
        options: [
          { label: "Adjusted", value: "adjusted" },
          { label: "Original", value: "original" }
        ]
      },
      // left out by a data type that plots another effect size, such as delta-beta
      {
        label: "Fold change (log\u2082)",
        type: "number",
        chartType: "volcano",
        settingsKey: "foldChangeCutoff",
        title: "The fold change threshold to determine biological significance",
        min: -10,
        max: 10
      },
      {
        label: "Max interactive dots",
        type: "number",
        chartType: "volcano",
        settingsKey: "maxInteractiveDots",
        title: "Cap on the number of top-significant points the server returns as interactive overlay circles. The PNG still shows every dot.",
        min: 0,
        max: 2e4,
        step: 100
      },
      //Preferably, keep all the display (e.g. colors, sizes, etc.) controls
      //at the bottom of the list or at least together
      {
        label: "Plot height",
        type: "number",
        chartType: "volcano",
        settingsKey: "height",
        title: "Height of the plot in pixels",
        min: 300,
        max: 1e3
      },
      {
        label: "Plot width",
        type: "number",
        chartType: "volcano",
        settingsKey: "width",
        title: "Width of the plot in pixels",
        min: 300,
        max: 1e3
      },
      {
        label: "Significant value color",
        type: "color",
        chartType: "volcano",
        title: "Default color for significant data points.",
        settingsKey: "defaultSignColor",
        getDisplayStyle: () => {
          const controlColor = this.config.tw?.term?.values?.[this.config.samplelst.groups[0].name]?.color;
          const caseColor = this.config.tw?.term?.values?.[this.config.samplelst.groups[1].name].color;
          if (controlColor && caseColor) return "none";
          else return "";
        }
      },
      {
        label: "Non-significant value color",
        type: "color",
        chartType: "volcano",
        title: "Default color for non-significant data points.",
        settingsKey: "defaultNonSignColor"
      },
      {
        label: "Highlight color",
        type: "color",
        chartType: "volcano",
        title: "Default color for highlighted data points.",
        settingsKey: "defaultHighlightColor"
      }
    ].filter((i) => !handler?.leavesOutControls?.includes(i.settingsKey));
    this.inputs.splice(
      0,
      0,
      ...handler?.getControlInputs?.({
        elementTypes: this.elementTypes,
        chromosomes: this.chromosomes,
        termdbConfig: this.termdbConfig
      }) || []
    );
  }
};

// plots/volcano/Volcano.ts
var MIN_WILCOXON_GROUP_SIZE = 20;
var Volcano = class _Volcano extends PlotBase {
  static {
    this.type = "volcano";
  }
  constructor(opts, api) {
    super(opts, api);
    if (this.opts.parentId) this.parentId = this.opts.parentId;
    this.type = _Volcano.type;
    this.components = {
      controls: {}
    };
    this.termType = opts.termType;
    const holder = opts.holder.classed("sjpp-volcano-main", true).attr("data-testid", `sjpp-volcano-main-${opts.termType}`);
    const controls = typeof opts.controls == "object" ? opts.controls : holder || holder.append("div");
    const error = opts.holder.append("div").attr("id", "sjpp-volcano-error").attr("data-testid", `sjpp-volcano-error-${opts.termType}`).style("opacity", 0.75);
    this.dom = {
      holder,
      controls,
      error,
      wait: holder.append("div").attr("id", "sjpp-volcano-wait").attr("data-testid", `sjpp-volcano-wait-${opts.termType}`).style("opacity", 0.75).style("padding", "20px").text("Loading..."),
      tip: new Menu({ padding: "" }),
      actionsTip: new Menu({ padding: "" })
    };
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) {
      throw new Error(
        `No plot with id='${this.id}' found. Did you set this.id before this.api = getComponentApi(this)?`
      );
    }
    const parentConfig = this.parentId && appState.plots.find((p) => p.id === this.parentId);
    const termfilter = getCombinedTermFilter(appState, config.filter || parentConfig?.filter);
    return {
      config: Object.assign({}, config, {
        settings: {
          volcano: config.settings.volcano
        }
      }),
      termfilter
    };
  }
  async setControls() {
    const plotConfig = this.app.getState().plots.find((p) => p.id === this.id);
    const controls = new VolcanoControlInputs(
      plotConfig,
      this.termType,
      this.app.vocabApi.termdbConfig?.queries?.dnaMethylation?.elementTypes,
      this.app.opts.genome?.majorchrorder,
      this.app.vocabApi.termdbConfig
    );
    this.components.controls = await controlsInit({
      app: this.app,
      id: this.id,
      holder: this.dom.controls.style("display", "inline-block"),
      inputs: controls.inputs
    });
    this.components.controls.on("downloadClick.volcano", () => this.interactions.download(this.termType));
    if (plotConfig.chartType == "differentialAnalysis")
      this.components.controls.on(
        "helpClick.differentialAnalysis",
        () => (
          //Opens the page for the differential analysis wiki
          //Can't put in parent as DA does not have a controls component
          window.open("https://github.com/stjude/proteinpaint/wiki/Differential-analysis")
        )
      );
  }
  async init() {
    this.interactions = new VolcanoInteractions(this.app, this.id, this.dom);
    this.model = new VolcanoModel(this, this.termType);
    this.view = new VolcanoPlotView(this.dom, this.interactions, this.termType);
    await this.setControls();
    if (this.termType == DNA_METHYLATION && hasIsoformStarburst(this.app.vocabApi.termdbConfig)) {
      const { componentInit: componentInit2 } = await import("./MethylationStarburst-IW3ZR435.js");
      this.components.starburst = await componentInit2({
        app: this.app,
        id: this.id,
        holder: this.view.starburstDiv,
        embedded: true,
        /* the volcano's svg and plot area, which the starburst lines its plots up with, and its scan's track file,
        so that the methylation track opened from a starburst point marks the scan's DMRs */
        volcanoPlot: () => this.view.viewData ? {
          svg: this.view.volcanoDom.svg,
          plot: this.view.viewData.plotDim.plot,
          dmrFile: this.view.viewData.scan?.bedjFile
        } : null
      });
    }
  }
  async main() {
    if (!this.interactions) throw new Error("Volcano Interactions not initialized");
    if (!this.model) throw new Error("Volcano Model not initialized");
    if (!this.view) throw new Error("Volcano View not initialized");
    const config = structuredClone(this.state.config);
    if (config.chartType != this.type && config.childType != this.type) return;
    const settings = config.settings.volcano;
    let showWait, stopTimer;
    try {
      const isScan = settings.elementType == DMR_SCAN_ELEMENT_TYPE;
      const waitText = !isScan ? "Loading..." : `Scanning the genome for DMRs${settings.scanChromosome ? ` to show ${settings.scanChromosome}` : ""}... the first scan of a comparison can take a minute or more, and is cached after that.`;
      this.dom.wait.text(waitText);
      showWait = setTimeout(() => {
        this.dom.wait.style("display", "block");
      }, 500);
      if (findVolcanoHandler(this.termType)?.showsElapsedTime) stopTimer = startElapsedTimer(this.dom.wait, waitText);
      const response = await this.model.getData(config, settings);
      this.dom.error.text("");
      if (!response || response.error || !response.data || !response.data.volcanoPng || !response.data.totalRows) {
        const msg = response?.error || "No data returned from server";
        if (response?.code === "CACHE_BUSY") {
          if (window.confirm(msg)) this.main();
        } else {
          sayerror(this.dom.error.style("display", ""), msg);
          this.opts.showTabs?.(false);
        }
        return;
      }
      this.opts.showTabs?.(true);
      const viewModel = new VolcanoViewModel(config, response, settings, this.app.vocabApi.termdbConfig);
      this.interactions.pValueTableData = viewModel.viewData.pValueTableData;
      this.interactions.data = response.data.dots;
      this.interactions.daRequest = response.daRequest;
      this.interactions.totalSignificantRows = response.data.totalSignificantRows;
      this.interactions.provenance = viewModel.viewData.provenance;
      this.interactions.fetchAllRows = async () => {
        const full = await new VolcanoModel(this, this.termType).getData(config, {
          ...settings,
          maxInteractiveDots: null
        });
        if (!full || full.error || !full.data?.dots) throw new Error(full?.error || "no rows returned");
        return new VolcanoViewModel(config, full, settings, this.app.vocabApi.termdbConfig).viewData.pValueTableData;
      };
      this.view.render(settings, viewModel.viewData);
      const notes = [];
      if (response.sampleAlert) notes.push(response.sampleAlert);
      if (!response.data.dots.length) notes.push("No points passed the significance thresholds.");
      const smallestGroup = Math.min(response.sample_size1, response.sample_size2);
      if (settings.method == "wilcoxon" && smallestGroup < MIN_WILCOXON_GROUP_SIZE) {
        const samplesLabel = uiLabel(this.app.vocabApi.termdbConfig?.uiLabels, "samples", "samples");
        notes.push(
          `The smaller group has ${smallestGroup.toLocaleString()} ${samplesLabel}. Wilcoxon p-values are approximated here, and a gene that is zero in most ${samplesLabel} can be assigned a p-value far smaller than its group sizes can support. Rank these results by fold change rather than by p-value magnitude, and do not compare the p-values against another analysis.`
        );
      }
      if (notes.length) this.dom.error.text(notes.join(" ")).style("color", "#555").style("display", "");
    } catch (e) {
      if (e instanceof Error) console.error(e.message || e);
      else if (e.stack) console.log(e.stack);
      throw e;
    } finally {
      clearTimeout(showWait);
      stopTimer?.();
      this.dom.wait.style("display", "none");
    }
  }
};
var volcanoInit = getCompInit(Volcano);
var componentInit = volcanoInit;
async function getPlotConfig(opts, app) {
  if (!opts.termType) throw new Error(".termType is required");
  const config = {
    settings: {
      // app is passed through so the defaults can read the dataset's preferred starting
      // element class from termdbConfig; opts alone does not carry it
      volcano: getDefaultVolcanoSettings(opts.overrides, { ...opts, app })
    },
    highlightedData: opts.highlightedData || [],
    termType: opts.termType
  };
  const handler = findVolcanoHandler(opts.termType);
  if (handler?.actions.includes("confounders")) {
    if (opts.confounderTws) {
      try {
        for (const tw of opts.confounderTws) {
          await fillTermWrapper(tw, app.vocabApi);
        }
      } catch (e) {
        console.error(e.message || e);
        throw new Error(`Volcano getPlotConfig() failed to fill confounder term wrappers: ${e}`);
      }
    }
    Object.assign(config, {
      confounderTws: opts.confounderTws || [],
      samplelst: opts.samplelst
    });
  }
  if (handler?.getPlotConfig) Object.assign(config, handler.getPlotConfig(opts, app));
  validateVolcanoSettings(config, opts);
  return copyMerge(config, opts);
}
export {
  Volcano,
  componentInit,
  getPlotConfig,
  volcanoInit
};
//# sourceMappingURL=Volcano-OVOURK4O.js.map
