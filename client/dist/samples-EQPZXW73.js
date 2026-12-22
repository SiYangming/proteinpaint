import {
  addActionButton
} from "./chunk-G63UIYRV.js";
import "./chunk-HS5PO5ZQ.js";

// mass/search/handlers/samples.ts
var SAMPLE_ACTIONS = [
  {
    label: "Sample View",
    testid: (row) => `sjpp-mass-search-sample-view-${row.sampleId}`,
    available: () => true,
    // config.sample (singular): the same single-sample shape the scatter click handler dispatches
    config: (row) => ({ chartType: "sampleView", sample: { sampleId: row.sampleId, sampleName: row.name } })
  },
  {
    label: "Single cell",
    testid: (row) => `sjpp-mass-search-single-cell-${row.sampleId}`,
    available: (row) => Boolean(row.singleCell),
    config: (row) => ({ chartType: "sc", settings: { sc: { item: row.singleCell } } })
  },
  {
    label: "Whole Slide Images",
    testid: (row) => `sjpp-mass-search-wsimages-${row.sampleId}`,
    available: (row) => Boolean(row.wsimages),
    // whole-slide viewer in fixed-sample mode, restricted to plain slides
    config: (row) => ({ chartType: "wsi", sample: { sID: row.name }, imageType: "wsi" })
  },
  {
    label: "Facet Table",
    testid: (row) => `sjpp-mass-search-assays-${row.sampleId}`,
    available: (row) => Boolean(row.facetTracks?.length),
    config: async (row) => {
      const { getSampleFilter } = await import("./groups-HZWUA7DW.js");
      return { chartType: "genomeBrowser", hidePlotFilter: true, filter: getSampleFilter(row.sampleId) };
    }
  }
];
var SearchResultHandler = class {
  constructor() {
    this.key = "samples";
    this.heading = "Samples";
    this.noun = "sample";
    this.label = "Samples";
    this.hint = "press Enter to search";
  }
  init() {
  }
  /** Only on Enter: the server scans every sample name, so this is never searched while typing. */
  includeInSearch({ enter }) {
    return enter;
  }
  /** The server only sends samples when the dataset allows displaying sample ids, so no permission check is
   * repeated here: an empty list means no match or a dataset that does not permit it. */
  buildRows(data) {
    return (Array.isArray(data.samples) ? data.samples : []).filter((s) => s?.name).map((s) => ({
      name: s.name,
      sampleId: s.id,
      singleCell: s.singleCell,
      facetTracks: s.assays,
      wsimages: s.wsimages
    }));
  }
  renderRow(tr, row, deps) {
    tr.append("td").text(row.name).style("padding", "5px 10px");
    const actionsTd = tr.append("td");
    for (const action of SAMPLE_ACTIONS) {
      if (!action.available(row)) continue;
      addActionButton(actionsTd, deps, {
        label: action.label,
        testid: action.testid(row),
        onClick: async () => deps.launcher.launchPlot(await action.config(row))
      });
    }
  }
};
function includeResult(termdbConfig) {
  return Boolean(termdbConfig?.displaySampleIds);
}
export {
  SAMPLE_ACTIONS,
  SearchResultHandler,
  includeResult
};
//# sourceMappingURL=samples-EQPZXW73.js.map
