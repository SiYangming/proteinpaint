import {
  BRAIN_NONSIG_COLOR,
  BRAIN_P_THRESHOLD,
  brainFillByRegion,
  brainTooltipByRegion,
  loadBrainAssets,
  makeBrainFcScale,
  makeDiseaseTabs,
  renderBrainSvg
} from "./chunk-3RSHR26M.js";
import {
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
  linear
} from "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/brainRegions.ts
var defaultConfig = {
  chartType: "brainRegions"
};
var BRAIN_RENDER_W = 520;
var gradientSeq = 0;
var BrainRegions = class _BrainRegions extends PlotBase {
  static {
    this.type = "brainRegions";
  }
  constructor(opts, api) {
    super(opts, api);
    this.type = _BrainRegions.type;
  }
  async init() {
    const holder = this.opts.holder.append("div").style("padding", "10px");
    this.dom = {
      holder,
      body: holder.append("div"),
      tip: new Menu({ padding: "" }),
      header: this.opts.header
    };
    if (this.dom.header) this.dom.header.html("Brain Regional Proteome");
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) throw `No plot with id='${this.id}' found`;
    return { config };
  }
  async main() {
    const gene = this.state.config?.gene;
    if (!gene) throw new Error("brainRegions: gene is missing");
    if (this.dom.header) this.dom.header.text(`Brain Regional Proteome: ${gene}`);
    const body = {
      genome: this.app.opts.state.vocab.genome,
      dslabel: this.app.opts.state.vocab.dslabel,
      gene
    };
    const data = await dofetch3("termdb/brainRegions", { body });
    if (data.error) throw data.error;
    this.dom.body.selectAll("*").remove();
    const description = this.app.vocabApi.termdbConfig?.queries?.proteome?.brainRegions?.description;
    if (description) {
      this.dom.body.append("div").style("font-size", "0.85em").style("color", "#555").style("margin-bottom", "10px").style("line-height", "1.4").style("max-width", "600px").style("white-space", "normal").style("overflow-wrap", "break-word").text(description);
    }
    const isoformIds = Object.keys(data.isoforms);
    if (isoformIds.length === 0) {
      this.dom.body.append("div").style("padding", "20px").style("color", "#666").text(`No brain-region data found for gene "${gene}".`);
      return;
    }
    const brainAssets = await loadBrainAssets(data.svgUrl, Object.keys(data.regions));
    const controlRow = this.dom.body.append("div").style("margin-bottom", "15px");
    controlRow.append("span").style("font-weight", "bold").text("Isoform: ");
    let selectedIsoform = isoformIds[0];
    let selectedDisease = data.diseases[0];
    const tabsHolder = this.dom.body.append("div");
    const redraw = () => this.renderBrains(data, selectedIsoform, selectedDisease, brainAssets);
    if (data.diseases.length > 1) {
      makeDiseaseTabs(
        tabsHolder,
        data.diseases,
        selectedDisease,
        (d) => {
          selectedDisease = d;
          redraw();
        },
        ".9em"
      );
    }
    if (isoformIds.length > 1) {
      const sel = controlRow.append("select").style("margin-left", "5px").style("padding", "3px 6px").on("change", () => {
        selectedIsoform = sel.node().value;
        redraw();
      });
      sel.selectAll("option").data(isoformIds).enter().append("option").attr("value", (d) => d).text((d) => `${data.isoforms[d].gene_name} \u2014 ${d}`);
    } else {
      controlRow.append("span").style("margin-left", "5px").text(`${data.isoforms[selectedIsoform].gene_name} \u2014 ${selectedIsoform}`);
    }
    redraw();
  }
  renderBrains(data, selectedIsoform, selectedDisease, brainAssets) {
    const existing = this.dom.body.select(".sjpp-brain-regions-container");
    if (!existing.empty()) existing.remove();
    const container = this.dom.body.append("div").attr("class", "sjpp-brain-regions-container").style("display", "flex").style("gap", "40px").style("flex-wrap", "wrap");
    const isoformData = data.isoforms[selectedIsoform];
    if (!isoformData) return;
    const regionData = isoformData.data[selectedDisease] || {};
    const { maxAbsFC, colorScale, nSig } = makeBrainFcScale(regionData);
    renderBrainSvg({
      holder: container,
      width: BRAIN_RENDER_W,
      templateUrl: data.templateUrl,
      assets: brainAssets,
      regions: data.regions,
      title: selectedDisease,
      tip: this.dom.tip,
      fillByRegion: brainFillByRegion(regionData, colorScale),
      tooltipByRegion: brainTooltipByRegion(regionData)
    });
    this.renderLegend(container, colorScale, maxAbsFC, nSig, selectedDisease);
  }
  renderLegend(container, colorScale, maxAbsFC, nSig, disease) {
    const legendDiv = container.append("div").style("display", "flex").style("flex-direction", "column").style("justify-content", "center").style("padding", "10px");
    if (!nSig) {
      legendDiv.append("div").style("font-size", "13px").style("color", "#666").style("max-width", "220px").style("line-height", "1.4").html(
        `<span style="display:inline-block;width:14px;height:14px;background:${BRAIN_NONSIG_COLOR};border:1px solid #999;vertical-align:middle;margin-right:4px"></span> No region reaches p &lt; ${BRAIN_P_THRESHOLD} for this isoform in ${disease}.`
      );
      return;
    }
    legendDiv.append("div").style("font-weight", "bold").style("font-size", "13px").style("margin-bottom", "8px").text("Fold Change (log\u2082)");
    const legendWidth = 20;
    const legendHeight = 200;
    const svg = legendDiv.append("svg").attr("width", legendWidth + 60).attr("height", legendHeight + 30);
    const defs = svg.append("defs");
    const gradientId = `brain-fc-gradient-${gradientSeq++}`;
    const gradient = defs.append("linearGradient").attr("id", gradientId).attr("x1", "0").attr("y1", "0").attr("x2", "0").attr("y2", "1");
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const val = maxAbsFC * (1 - 2 * t);
      gradient.append("stop").attr("offset", `${t * 100}%`).attr("stop-color", colorScale(val));
    }
    svg.append("rect").attr("x", 0).attr("y", 10).attr("width", legendWidth).attr("height", legendHeight).style("fill", `url(#${gradientId})`).attr("stroke", "#999");
    const legendScale = linear().domain([maxAbsFC, -maxAbsFC]).range([10, legendHeight + 10]);
    const ticks = [-maxAbsFC, -maxAbsFC / 2, 0, maxAbsFC / 2, maxAbsFC];
    for (const tick of ticks) {
      const y = legendScale(tick);
      svg.append("line").attr("x1", legendWidth).attr("y1", y).attr("x2", legendWidth + 5).attr("y2", y).attr("stroke", "#666");
      svg.append("text").attr("x", legendWidth + 8).attr("y", y).attr("dominant-baseline", "central").attr("font-size", "10px").text(tick.toFixed(2));
    }
    legendDiv.append("div").style("margin-top", "10px").style("font-size", "12px").style("color", "#666").html(
      `<span style="display:inline-block;width:14px;height:14px;background:${BRAIN_NONSIG_COLOR};border:1px solid #999;vertical-align:middle;margin-right:4px"></span> Not significant (p \u2265 ${BRAIN_P_THRESHOLD})`
    );
  }
};
var componentInit = getCompInit(BrainRegions);
async function getPlotConfig(opts) {
  const config = structuredClone(defaultConfig);
  if (!opts.gene) throw new Error("brainRegions requires opts.gene");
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
          chartType: "brainRegions",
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
//# sourceMappingURL=brainRegions-JCR254YT.js.map
