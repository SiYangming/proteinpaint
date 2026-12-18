import {
  PlotBase,
  controlsInit,
  fetchBrainImagingSamples,
  fillTermWrapper,
  getCombinedTermFilter,
  getT0T2defaultQ,
  renderTable,
  require_debounce,
  sayerror,
  svgLegend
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
import {
  rgb,
  rgb_default
} from "./chunk-BD2KF65J.js";
import {
  __toESM
} from "./chunk-HS5PO5ZQ.js";

// plots/brainImaging.ts
var import_debounce = __toESM(require_debounce(), 1);
var BrainImaging = class _BrainImaging extends PlotBase {
  static {
    this.type = "brainImaging";
  }
  constructor(opts, api) {
    super(opts, api);
    this.type = _BrainImaging.type;
    this.components = { controls: {} };
    setInteractivity(this);
  }
  /* the chart has two modes, decided by config.selectedSampleFileNames:
  - absent: "sample table" mode, launched from the chart button. lists the imaging samples
    passing the sandbox's local filter (plus the global filter) for the user to pick from;
    "Generate image" launches a new sandbox in image mode
  - present: "image" mode, renders the selected samples on a brain template. also launched
    directly by sample view, matrix and groups, which supply the samples themselves */
  isSampleTableMode(config) {
    return !config.selectedSampleFileNames;
  }
  async init(appState) {
    const state = this.getState(appState);
    const holder = this.opts.holder;
    if (this.isSampleTableMode(state.config)) {
      if (this.opts.header) {
        this.opts.header.style("padding-left", "7px").style("color", "rgb(85, 85, 85)").html("Brain Imaging");
      }
      this.dom = { tableHolder: holder.append("div").style("padding", "10px") };
      return;
    }
    if (this.opts.header) {
      const fileNames = state.config.selectedSampleFileNames;
      const samplesLabel = fileNames.length < 3 ? fileNames.map((f) => f.split(".nii")[0]).join(", ") : `${fileNames.length} samples`;
      this.opts.header.style("padding-left", "7px").style("color", "rgb(85, 85, 85)").html(`Brain Imaging: ${state.config.queryKey}/${samplesLabel}`);
    }
    const controlsHolder = holder.append("div").style("display", "inline-block").style("vertical-align", "top");
    const rightDiv = holder.append("div").style("display", "inline-block").style("vertical-align", "top");
    const headerHolder = rightDiv.append("div").style("display", "inline-block").style("vertical-align", "top").style("padding", "10px");
    const contentHolder = rightDiv.append("div").style("vertical-align", "top");
    const table = contentHolder.append("table").style("border-collapse", "collapse");
    const headerTr = table.append("tr");
    const imagesBody = table.append("tbody").style("background-color", "black");
    const legendHolder = contentHolder.append("svg").style("width", "100%").on("mouseup", this.legendLabelMouseup);
    const legendMenu = new Menu({ padding: "0px" });
    this.dom = {
      headerHolder,
      contentHolder,
      headerTr,
      imagesBody,
      legendHolder,
      legendMenu
    };
    this.addSliders(state);
    const configInputsOptions = this.getConfigInputsOptions(state);
    this.components = {
      controls: await controlsInit({
        app: this.app,
        id: this.id,
        holder: controlsHolder,
        inputs: configInputsOptions
      })
    };
    this.components.controls.on("downloadClick.brainImaging", () => {
      this.downloadImage().catch((e) => sayerror(this.dom.contentHolder, "Cannot download: " + (e?.message || e)));
    });
    this.legendRenderer = svgLegend({ holder: this.dom.legendHolder });
  }
  addSliders(state) {
    const settings = state.config.settings.brainImaging;
    const dims = state.RefNIdata?.dimensions;
    const maxL = (dims?.l || 193) - 1;
    const maxF = (dims?.f || 229) - 1;
    const maxT = (dims?.t || 193) - 1;
    const tr = this.dom.headerTr;
    let td = tr.append("td");
    td.append("label").attr("for", "saggital").text("Sagittal:");
    this.dom.saggitalSlider = td.append("input").attr("id", "saggital").attr("type", "range").attr("min", 0).attr("max", maxL).attr("value", settings.brainImageL).on("change", (e) => {
      this.editBrainImage("brainImageL", e.target.value);
    });
    this.dom.saggitalInput = td.append("input").attr("type", "number").attr("min", 0).attr("max", maxL).attr("value", settings.brainImageL).on("change", (e) => {
      this.editBrainImage("brainImageL", e.target.value);
    }).style("vertical-align", "top");
    td = tr.append("td");
    td.append("label").attr("for", "coronal").text("Coronal:");
    this.dom.coronalSlider = td.append("input").attr("type", "range").attr("min", 0).attr("max", maxF).attr("value", settings.brainImageF).on("change", (e) => {
      this.editBrainImage("brainImageF", e.target.value);
    });
    this.dom.coronalInput = td.append("input").attr("type", "number").attr("min", 0).attr("max", maxF).attr("value", settings.brainImageF).on("change", (e) => {
      this.editBrainImage("brainImageF", e.target.value);
    }).style("vertical-align", "top");
    td = tr.append("td");
    td.append("label").attr("for", "axial").text("Axial:");
    this.dom.axialSlider = td.append("input").attr("id", "axial").attr("type", "range").attr("min", 0).attr("max", maxT).attr("value", settings.brainImageT).on("change", (e) => {
      this.editBrainImage("brainImageT", e.target.value);
    });
    this.dom.axialInput = td.append("input").attr("type", "number").attr("min", 0).attr("max", maxT).attr("value", settings.brainImageT).on("change", (e) => {
      this.editBrainImage("brainImageT", e.target.value);
    });
  }
  editBrainImage(key, value) {
    if (!value) return;
    const settings = { [key]: Number(value) };
    this.app.dispatch({ type: "plot_edit", id: this.id, config: { settings: { brainImaging: settings } } });
  }
  /* downloads one png with the images of all planes and divide-by categories, laid out as in the
  plot: a row of sagittal, coronal and axial images per category, labeled when divided. the images
  are drawn at their full png size */
  async downloadImage() {
    if (!this.imagesData) return;
    const planes = Object.values(this.imagesData);
    const categories = Object.keys(planes[0].dataUrls);
    if (!categories.length) return;
    const rows = await Promise.all(
      categories.map((category) => Promise.all(planes.map((plane) => loadImage(plane.dataUrls[category].url))))
    );
    const labels = categories.map((c) => getRowLabel(c, planes[0].dataUrls[c], !!this.state.config.divideByTW));
    const labelHeight = labels.some((l) => l) ? 40 : 0;
    const colWidths = planes.map((_, i) => Math.max(...rows.map((row) => row[i].naturalWidth)));
    const rowHeights = rows.map((row) => Math.max(...row.map((img) => img.naturalHeight)));
    const canvas = document.createElement("canvas");
    canvas.width = colWidths.reduce((a2, b) => a2 + b, 0);
    canvas.height = rowHeights.reduce((a2, b) => a2 + b + labelHeight, 0);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.textBaseline = "middle";
    let y = 0;
    for (const [r, row] of rows.entries()) {
      if (labelHeight) {
        ctx.font = "600 24px Arial";
        const fontSize = Math.floor(24 * Math.min(1, (canvas.width - 20) / ctx.measureText(labels[r]).width));
        ctx.font = `600 ${fontSize}px Arial`;
        ctx.fillText(labels[r], 10, y + labelHeight / 2);
        y += labelHeight;
      }
      let x = 0;
      for (const [c, img] of row.entries()) {
        ctx.drawImage(img, x, y);
        x += colWidths[c];
      }
      y += rowHeights[r];
    }
    const a = document.createElement("a");
    a.download = "brainImaging.png";
    a.href = canvas.toDataURL("image/png");
    a.click();
  }
  getConfigInputsOptions(state) {
    const sharedOptions = [];
    if (state.RefNIdata.projections) {
      sharedOptions.push({
        label: "Project through all slices",
        type: "checkbox",
        chartType: "brainImaging",
        settingsKey: "projection",
        boxLabel: "",
        title: "Show the full outline of each tumor in each plane, instead of one slice. The slice sliders are not used"
      });
    }
    sharedOptions.push({
      label: "Tumor opacity (%)",
      type: "number",
      chartType: "brainImaging",
      settingsKey: "tumorOpacity",
      min: 0,
      max: 100,
      step: 10,
      title: "Opacity of the tumors at the top of the color scale. At 100 the template is hidden there; lower it to see the template through the tumors"
    });
    if (state.config.selectedSampleFileNames.length == 1) return sharedOptions;
    const mandatoryConfigInputOptions = [
      {
        label: "Divide by",
        type: "term",
        chartType: "brainImaging",
        configKey: "divideByTW",
        title: "Categories to divide by",
        usecase: { target: "brainImaging", detail: "term0" },
        vocabApi: this.app.vocabApi,
        numericEditMenuVersion: ["discrete"],
        defaultQ4fillTW: getT0T2defaultQ()
      },
      {
        label: "Color by",
        type: "term",
        chartType: "brainImaging",
        configKey: "overlayTW",
        title: "Categories to color the samples",
        usecase: { target: "brainImaging", detail: "term2" },
        vocabApi: this.app.vocabApi,
        numericEditMenuVersion: ["discrete"],
        defaultQ4fillTW: getT0T2defaultQ()
      },
      {
        label: "Color scale in percent",
        type: "checkbox",
        chartType: "brainImaging",
        settingsKey: "percentScale",
        boxLabel: "",
        title: "The color scale of each divide-by and color-by category runs from 0 to 100% of its own samples, instead of sharing one scale in number of samples",
        getDisplayStyle: (plot) => plot.divideByTW || plot.overlayTW ? "table-row" : "none"
      }
    ];
    if (state.RefNIdata.laterality) {
      mandatoryConfigInputOptions.push(
        {
          label: "Mirror lateralized tumors",
          type: "checkbox",
          chartType: "brainImaging",
          settingsKey: "mirror",
          boxLabel: "",
          title: "Show only the lateralized tumors, with the right-sided ones mirrored across the midline onto the left side"
        },
        {
          label: "Lateralized cutoff (%)",
          type: "number",
          chartType: "brainImaging",
          settingsKey: "mirrorCutoff",
          // above 50, so that only one side of a tumor can have this percent of the voxels
          min: 50.1,
          // any decimal is valid, and the arrows change the value by 1
          step: "any",
          max: 100,
          title: "A tumor is lateralized when at least this percent of its voxels are on one side",
          getDisplayStyle: (plot) => plot.settings.brainImaging.mirror ? "table-row" : "none"
        },
        {
          label: "Include non-lateralized tumors",
          type: "checkbox",
          chartType: "brainImaging",
          settingsKey: "includeNonLateralized",
          boxLabel: "",
          title: "Also show the tumors that are not lateralized, as they are",
          getDisplayStyle: (plot) => plot.settings.brainImaging.mirror ? "table-row" : "none"
        }
      );
    }
    mandatoryConfigInputOptions.push(...sharedOptions);
    return mandatoryConfigInputOptions;
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    const termfilter = getCombinedTermFilter(appState, config.filter);
    return {
      config,
      termfilter,
      dslabel: appState.vocab.dslabel,
      genome: appState.vocab.genome,
      termdbConfig: appState.termdbConfig,
      RefNIdata: appState.termdbConfig.queries.NIdata.references[config.queryKey]
    };
  }
  async main() {
    this.imagesData = void 0;
    if (this.isSampleTableMode(this.state.config)) {
      await this.renderSampleTable();
      return;
    }
    this.config = structuredClone(this.state.config);
    this.settings = this.state.config.settings.brainImaging;
    const projection = this.usesProjection();
    const defaults = getDefaultSlices(this.state.RefNIdata);
    const slices = [
      [this.dom.saggitalSlider, this.dom.saggitalInput, projection ? defaults.l : this.settings.brainImageL],
      [this.dom.coronalSlider, this.dom.coronalInput, projection ? defaults.f : this.settings.brainImageF],
      [this.dom.axialSlider, this.dom.axialInput, projection ? defaults.t : this.settings.brainImageT]
    ];
    for (const [slider, input, value] of slices) {
      slider.property("value", value).property("disabled", projection);
      input.property("value", value).property("disabled", projection);
    }
    let data;
    try {
      data = await Promise.all([
        this.requestImage("l", this.settings.brainImageL),
        this.requestImage("f", this.settings.brainImageF),
        this.requestImage("t", this.settings.brainImageT)
      ]);
    } catch (e) {
      this.showNoImage(e?.message || e);
      return;
    }
    const failedIdx = data.findIndex((d) => !d || typeof d == "string" || d.error || !d.brainImage);
    if (failedIdx != -1) {
      const failed = data[failedIdx];
      this.showNoImage(typeof failed == "string" && failed || failed?.error || "no brain imaging data");
      return;
    }
    this.imagesData = {
      brainImageL: { dataUrls: data[0].brainImage },
      brainImageF: { dataUrls: data[1].brainImage },
      brainImageT: { dataUrls: data[2].brainImage }
    };
    this.legendValues = data[0].legend;
    this.renderImages(Object.values(this.imagesData));
    this.renderLegend();
  }
  // the projection option is ticked, and the template has projections
  usesProjection() {
    return !!(this.state.RefNIdata.projections && this.settings.projection);
  }
  // shown when image data could not be generated, e.g. the sample has no imaging file
  showNoImage(message) {
    this.dom.imagesBody.selectAll("*").remove();
    this.dom.imagesBody.append("tr").append("td").attr("colspan", 3).append("div").style("color", "white").style("padding", "20px").style("white-space", "nowrap").text(String(message));
    this.dom.legendHolder.selectAll("*").remove();
  }
  async requestImage(key, value) {
    const body = {
      genome: this.state.genome,
      dslabel: this.state.dslabel,
      refKey: this.state.config.queryKey,
      [key]: value,
      selectedSampleFileNames: this.state.config.selectedSampleFileNames,
      divideByTW: this.state.config.divideByTW,
      overlayTW: this.state.config.overlayTW,
      legendFilter: this.state.config.legendFilter,
      mirrorCutoff: this.settings.mirror ? this.settings.mirrorCutoff : void 0,
      includeNonLateralized: this.settings.mirror && this.settings.includeNonLateralized ? true : void 0,
      // applies to divide-by and color-by categories
      percentScale: (this.state.config.divideByTW || this.state.config.overlayTW) && this.settings.percentScale ? true : void 0,
      projection: this.usesProjection() ? true : void 0,
      // the setting is in percent
      tumorOpacity: this.settings.tumorOpacity / 100,
      filter: this.state.termfilter?.filter
    };
    return await dofetch3("termdb/brainImaging", { body });
  }
  /* one row of sagittal, coronal and axial images per divide-by category, in the columns of the
  sliders. the three planes have the same categories, so a category is labeled once, above its row */
  renderImages(planes) {
    const body = this.dom.imagesBody;
    body.selectAll("*").remove();
    if (!Object.keys(planes[0].dataUrls).length)
      body.append("tr").append("td").attr("colspan", planes.length).append("div").style("color", "white").style("padding", "20px").style("white-space", "nowrap").text(
        "No tumor to draw in the categories that are shown. Click a crossed-out legend label to show its category."
      );
    for (const category of Object.keys(planes[0].dataUrls)) {
      const label = getRowLabel(category, planes[0].dataUrls[category], !!this.state.config.divideByTW);
      if (label)
        body.append("tr").append("td").attr("colspan", planes.length).attr("class", "pp-chart-title").style("padding", "10px 10px 0px 10px").style("font-weight", "600").style("color", "white").style("font-size", "22px").text(label);
      const tr = body.append("tr");
      for (const plane of planes) {
        tr.append("td").append("img").style("zoom", 0.9).attr("src", plane.dataUrls[category]?.url);
      }
    }
  }
  /* sample table mode. re-runs on every state change, in particular when the local filter
  is edited: the table is rebuilt from a fresh sample query and checked rows are reset */
  async renderSampleTable() {
    const NIdata = this.state.termdbConfig.queries.NIdata;
    const refKeys = Object.keys(NIdata.references);
    const refKey = this.tableRefKey && refKeys.includes(this.tableRefKey) ? this.tableRefKey : refKeys[0];
    const requestNum = this.sampleRequestNum = (this.sampleRequestNum || 0) + 1;
    const holder = this.dom.tableHolder;
    holder.selectAll("*").remove();
    const loadingDiv = holder.append("div").style("opacity", 0.6).text("Loading samples...");
    const body = {
      genome: this.state.genome,
      dslabel: this.state.dslabel,
      refKey,
      // global mass filter combined with this sandbox's local filter
      filter: this.state.termfilter?.filter
    };
    let samples;
    try {
      const result = await fetchBrainImagingSamples(body);
      samples = result.samples || [];
    } catch (e) {
      if (requestNum != this.sampleRequestNum) return;
      loadingDiv.remove();
      sayerror(holder, e?.message || String(e));
      return;
    }
    if (requestNum != this.sampleRequestNum) return;
    loadingDiv.remove();
    if (!samples.length) {
      holder.append("div").style("opacity", 0.6).text("No imaging samples match the current filter");
      return;
    }
    const columns = await getTableColumns(this, refKey);
    if (requestNum != this.sampleRequestNum) return;
    let shownSamples = samples;
    const selectedSamples = /* @__PURE__ */ new Set();
    const container = holder.append("div").style("display", "inline-block");
    const toolbar = container.append("div").style("display", "flex").style("align-items", "center").style("gap", "30px").style("padding", "5px 0px");
    const generateBtn = toolbar.append("button").attr("data-testid", "sjpp-brainImaging-generate").property("disabled", true).style("padding", "10px 15px").style("border-radius", "20px").style("border-color", "#ededed").text("Generate image").on("click", () => {
      if (!selectedSamples.size) return;
      const selectedSampleFileNames = [...selectedSamples].map((s) => s + ".nii");
      this.app.dispatch({
        type: "plot_create",
        config: {
          chartType: "brainImaging",
          queryKey: refKey,
          selectedSampleFileNames
        }
      });
    });
    if (refKeys.length > 1) {
      const span = toolbar.append("span");
      span.append("span").style("opacity", 0.6).text("Template: ");
      const name = `sjpp-brainImaging-template-${this.id}`;
      for (const k of refKeys) {
        const label = span.append("label").style("margin-right", "10px").style("cursor", "pointer");
        label.append("input").attr("type", "radio").attr("name", name).attr("value", k).property("checked", k == refKey).on("change", () => {
          this.tableRefKey = k;
          this.renderSampleTable();
        });
        label.append("span").text(" " + k);
      }
    }
    const countLabel = toolbar.append("span").style("margin-left", "auto").style("opacity", 0.6);
    const debouncedRenderRows = (0, import_debounce.debounce)(() => renderRows(), 200);
    const searchInput = toolbar.append("input").attr("type", "search").attr("aria-label", "Search samples").attr("placeholder", "Search samples").style("width", "200px").on("input", debouncedRenderRows);
    const tableDiv = container.append("div");
    const alignToolbar = () => {
      const checkbox = tableDiv.select("input[type=checkbox]").node();
      if (!checkbox) return;
      const offset = checkbox.getBoundingClientRect().left - container.node().getBoundingClientRect().left;
      toolbar.style("padding-left", `${Math.max(0, offset)}px`);
    };
    const updateToolbar = (str) => {
      countLabel.text(
        (str ? `${shownSamples.length} of ${samples.length} samples` : `${samples.length} samples`) + (selectedSamples.size ? `; ${selectedSamples.size} selected` : "")
      );
      generateBtn.property("disabled", !selectedSamples.size);
    };
    const renderRows = () => {
      const str = searchInput.property("value").trim().toLowerCase();
      shownSamples = !str ? samples : samples.filter((s) => Object.values(s).some((v) => v != void 0 && String(v).toLowerCase().includes(str)));
      updateToolbar(str);
      const rows = getTableRows(shownSamples, this.state, refKey);
      tableDiv.selectAll("*").remove();
      renderTable({
        rows,
        columns,
        resize: true,
        singleMode: false,
        div: tableDiv,
        maxHeight: "60vh",
        header: { allowSort: true },
        selectedRows: shownSamples.map((s, i) => selectedSamples.has(s.sample) ? i : -1).filter((i) => i >= 0),
        /* fires per checkbox on any change, incl. check-all. the checkbox value is the
        index into the rows array passed above, i.e. into shownSamples, also after
        sorting. rows hidden by the search keep their recorded state, so selections
        persist across searches */
        noButtonCallback: (_i, node) => {
          const sample = shownSamples[Number(node.value)]?.sample;
          if (!sample) return;
          if (node.checked) selectedSamples.add(sample);
          else selectedSamples.delete(sample);
          updateToolbar(str);
        }
      });
      alignToolbar();
    };
    renderRows();
  }
  renderLegend() {
    if (this.state.config.selectedSampleFileNames?.length == 1) {
      this.dom.legendHolder.selectAll("*").remove();
      return;
    }
    const legendItems = [];
    for (const [label, v] of Object.entries(this.legendValues)) {
      const { colors, domain } = getLegendScale(v);
      legendItems.push({
        text: getLegendText(label, !!v.percent),
        width: 140,
        scale: linear(domain, colors).clamp(true),
        colors,
        domain,
        key: label,
        crossedOut: v.crossedOut
      });
    }
    this.legendItems = legendItems;
    const legendRendererData = [
      {
        items: legendItems
      }
    ];
    this.legendRenderer(legendRendererData, {
      settings: {
        fontsize: 16,
        iconh: 14,
        iconw: 14,
        dimensions: {
          xOffset: 0
        }
      }
    });
  }
};
var brainImaging = getCompInit(BrainImaging);
var componentInit = brainImaging;
function getLegendScale(v) {
  if (v.colors) {
    const last = v.colors.length - 1;
    return { colors: v.colors, domain: v.colors.map((_, i) => v.maxLength * i / last) };
  }
  const low = rgb(v.lowOpacity ? rgb_default("white", v.color)(v.lowOpacity) : "white").formatHex();
  return { colors: [low, v.color], domain: [0, v.maxLength] };
}
function getDefaultSlices(ref) {
  const parameters = ref?.parameters;
  const dims = ref?.dimensions;
  return {
    l: parameters?.l ?? (dims ? Math.floor(dims.l / 2) : 98),
    f: parameters?.f ?? (dims ? Math.floor(dims.f / 2) : 81),
    t: parameters?.t ?? (dims ? Math.floor(dims.t / 2) : 53)
  };
}
async function getPlotConfig(opts, app) {
  const ref = app.vocabApi?.termdbConfig?.queries?.NIdata?.references?.[opts.queryKey];
  const slices = getDefaultSlices(ref);
  const settings = {
    brainImaging: {
      brainImageL: slices.l,
      brainImageF: slices.f,
      brainImageT: slices.t,
      // mirror mode; the cutoff is unset for a template without laterality, which has no mirror option
      mirror: false,
      mirrorCutoff: ref?.laterality?.cutoff,
      includeNonLateralized: false,
      // with divide-by or color-by: the color scale of each category is in percent of its own samples
      percentScale: false,
      // each tumor is drawn where it has tumor in any slice of the plane, instead of in one slice
      projection: false,
      // opacity of the tumors at the top of their color scale, in percent. starts at the server default
      tumorOpacity: ref?.tumorOpacity * 100
    }
  };
  const config = { chartType: "brainImaging", settings };
  copyMerge(config, opts);
  if (config.overlayTW) config.overlayTW = await fillTermWrapper(config.overlayTW, app.vocabApi);
  if (config.divideByTW) config.divideByTW = await fillTermWrapper(config.divideByTW, app.vocabApi);
  return config;
}
function getRowLabel(category, img, divided) {
  if (!img.mirror) return divided ? `${category} (n=${img.catNum})` : "";
  const { mirroredNum, notLateralizedNum, notLateralizedShown } = img.mirror;
  const tumors = notLateralizedShown ? "tumors" : "lateralized tumors";
  const head = divided ? `${category} (n=${img.catNum})` : `${img.catNum} ${tumors}`;
  const others = notLateralizedShown ? "shown as they are" : "not shown";
  return `${head}: ${mirroredNum} mirrored to the left; ${notLateralizedNum} not lateralized, ${others}`;
}
function getLegendText(category, percent) {
  if (category == "default") return percent ? "% of samples" : "Combined Intensity";
  return percent ? `${category} (% of samples)` : category;
}
function getTableRows(samples, state, refKey) {
  const rows = [];
  for (const sample of samples) {
    const row = [{ value: sample.sample }];
    for (const c of state.termdbConfig.queries.NIdata.references[refKey].sampleColumns || []) {
      row.push({ value: sample[c.termid] });
    }
    rows.push(row);
  }
  return rows;
}
async function getTableColumns(self, refKey) {
  const columns = [{ label: "Sample", sortable: true }];
  for (const c of self.state.termdbConfig.queries.NIdata.references[refKey].sampleColumns || []) {
    columns.push({
      label: (await self.app.vocabApi.getterm(c.termid)).name,
      sortable: true
    });
  }
  return columns;
}
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("cannot load brain image"));
    img.src = url;
  });
}
function setInteractivity(self) {
  self.legendLabelMouseup = (event) => {
    const targetData = event.target.__data__;
    if (!targetData || targetData.key == "default") return;
    const legendMenu = self.dom.legendMenu.clear();
    const legendMenuDiv = legendMenu.d.append("div");
    const legendFilter = self.state.config.legendFilter ? [...self.state.config.legendFilter] : [];
    const legendFilterIndex = legendFilter.indexOf(targetData.key);
    if (legendFilterIndex !== -1 || legendFilter.length + 1 !== self.legendItems.length) {
      legendMenuDiv.append("div").attr("class", "sja_menuoption sja_sharp_border").text(legendFilterIndex == -1 ? "Hide" : "Show").on("click", () => {
        legendMenu.hide();
        if (legendFilterIndex == -1) legendFilter.push(targetData.key);
        else legendFilter.splice(legendFilterIndex, 1);
        self.app.dispatch({
          type: "plot_edit",
          id: self.id,
          config: { legendFilter }
        });
      });
    }
    legendMenuDiv.append("div").attr("class", "sja_menuoption sja_sharp_border").text("Show only").on("click", () => {
      legendMenu.hide();
      const legendFilter2 = [];
      for (const legendCat of self.legendItems) {
        if (legendCat.key !== targetData.key) legendFilter2.push(legendCat.key);
      }
      self.app.dispatch({
        type: "plot_edit",
        id: self.id,
        config: { legendFilter: legendFilter2 }
      });
    });
    legendMenuDiv.append("div").attr("class", "sja_menuoption sja_sharp_border").text("Show all").on("click", () => {
      legendMenu.hide();
      self.app.dispatch({
        type: "plot_edit",
        id: self.id,
        config: { legendFilter: [] }
      });
    });
    if (self.state.config.overlayTW.term.type != "geneVariant") {
      const drawn = self.legendValues[targetData.key];
      let color = !drawn?.crossedOut && drawn?.color || self.state.config.overlayTW?.term?.values?.[targetData.key]?.color || "red";
      color = rgb(color).formatHex();
      legendMenuDiv.append("div").attr("class", "sja_sharp_border").style("padding", "0px 10px").text("Color:").append("input").attr("type", "color").attr("value", color).on("change", (e) => {
        self.changeColor(targetData.key, e.target.value);
      });
    }
    legendMenu.showunder(event.target);
  };
  self.changeColor = async function(key, color) {
    const tw = self.config.overlayTW;
    if (!tw.term.values) tw.term.values = {};
    if (!tw.term.values[key]) tw.term.values[key] = {};
    tw.term.values[key].color = color;
    await self.app.dispatch({
      type: "plot_edit",
      id: self.id,
      config: { overlayTW: tw }
    });
  };
}
export {
  brainImaging,
  componentInit,
  getDefaultSlices,
  getLegendScale,
  getLegendText,
  getPlotConfig,
  getRowLabel
};
//# sourceMappingURL=brainImaging-ORWD2NDO.js.map
