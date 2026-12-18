import {
  junctionCustomTermSource,
  withSampleTypes
} from "./chunk-FZEW76JF.js";
import {
  addGeneSearchbox,
  getChosenSampleTypes,
  getTermSampleTypes,
  mayRenderFractionSelection,
  mayRenderSampleTypeRow
} from "./chunk-WUBUTTA3.js";
import {
  Menu
} from "./chunk-OTH5U3FT.js";

// termdb/handlers/junction.ts
var SearchHandler = class {
  async init(opts) {
    if (!opts?.holder) throw new Error("opts.holder is required");
    if (typeof opts.callback != "function") throw new Error("opts.callback is required");
    const entries = getJunctionCustomTerms(opts.app.vocabApi.state?.customTerms);
    render(opts, entries);
  }
};
function getJunctionCustomTerms(customTerms) {
  if (!Array.isArray(customTerms)) return [];
  return customTerms.filter((term) => term?.source === junctionCustomTermSource && term.tw?.term);
}
function render(opts, entries) {
  const holder = opts.holder;
  holder.selectAll("*").remove();
  const div = holder.append("div").style("padding", "10px 0px");
  const termdbConfig = opts.app.vocabApi.termdbConfig;
  const query = termdbConfig?.queries?.junction;
  if (!entries.length) {
    renderNoJunctions(div, opts, query);
    return;
  }
  const sampleTypeSelect = mayRenderSampleTypeRow(div.append("div"), query, termdbConfig);
  const pick = (termOrTw) => {
    const termSampleTypes = getTermSampleTypes(sampleTypeSelect, query, termdbConfig);
    if (!termSampleTypes) return;
    const all = !getChosenSampleTypes(query, termSampleTypes.sampleTypes);
    const apply = (term) => all ? term : withSampleTypes(term, termSampleTypes);
    return opts.callback(termOrTw.term ? { ...termOrTw, term: apply(termOrTw.term) } : apply(termOrTw));
  };
  const listHolder = div.append("div");
  const renderList = () => {
    const entries2 = getJunctionCustomTerms(opts.app.vocabApi.state?.customTerms);
    if (!entries2.length) return render(opts, entries2);
    listHolder.selectAll("*").remove();
    const itemOpts = { ...opts, callback: pick, renderList };
    const listDiv = listHolder.append("div");
    const fractionDiv = listHolder.append("div");
    for (const entry of entries2) {
      if (entry.eventlabel) renderJunctionEvent(listDiv, fractionDiv, entry, itemOpts);
      else renderJunction(listDiv, entry, itemOpts);
    }
    listDiv.append("div").style("font-size", ".7em").style("margin-top", "10px").style("opacity", 0.7).text("Select additional junctions from genome browser.");
  };
  renderList();
}
function renderNoJunctions(div, opts, query) {
  const termdbConfig = opts.app.vocabApi.termdbConfig;
  const massApp = opts.app.vocabApi.app;
  const canOpen = Array.isArray(massApp?.getState?.()?.plots) && opts.genomeObj;
  const sampleTypeSelect = canOpen ? mayRenderSampleTypeRow(div.append("div"), query, termdbConfig) : void 0;
  div.append("div").text("Junctions selected from genome browser will be shown here.");
  if (!canOpen) return;
  const row = div.append("div").style("margin-top", "10px");
  row.append("span").style("margin-right", "5px").text("Open genome browser at");
  const geneSearch = addGeneSearchbox({
    tip: new Menu({ padding: "0px" }),
    genome: opts.genomeObj,
    row,
    callback: () => {
      const { chr, start, stop } = geneSearch;
      if (!chr) return;
      const config = getGenomeBrowserConfig({ chr, start, stop }, sampleTypeSelect, query, termdbConfig);
      if (config) massApp.dispatch({ type: "plot_create", config });
    }
  });
}
function getGenomeBrowserConfig(geneSearchResult, sampleTypeSelect, query, termdbConfig) {
  const termSampleTypes = getTermSampleTypes(sampleTypeSelect, query, termdbConfig);
  if (!termSampleTypes) return;
  const sampleTypes = getChosenSampleTypes(query, termSampleTypes.sampleTypes);
  return {
    chartType: "genomeBrowser",
    blockIsProteinMode: false,
    geneSearchResult,
    activeTab: "Splice Junction",
    ...sampleTypes ? { sampleTypes } : {}
  };
}
function renderJunction(holder, entry, opts) {
  const choice = holder.append("div");
  choice.append("div").attr("class", "ts_pill sja_filter_tag_btn sja_tree_click_term").style("display", "inline-block").style("border-radius", "6px").style("margin", "1px 0").text(entry.tw.term.name).on("click", () => opts.callback(entry.tw.term));
  addDeleteButton(choice, entry, opts);
}
function renderJunctionEvent(holder, fractionDiv, entry, opts) {
  const eventHolder = holder.append("div");
  const pillRow = eventHolder.append("div");
  pillRow.append("div").attr("class", "ts_pill sja_filter_tag_btn sja_tree_click_term").style("display", "inline-block").style("border-radius", "6px").style("margin", "1px 0").text(entry.name).on("click", () => selectJunctionEvent(holder, fractionDiv, entry, opts));
  addDeleteButton(pillRow, entry, opts);
  eventHolder.append("div").style("margin-left", "10px").style("font-size", ".7em").selectAll("div").data(entry.tw.term.termlst, (term) => term.id).enter().append("div").text((term) => term.name);
}
function selectJunctionEvent(listDiv, fractionDiv, entry, opts) {
  const isStaged = mayRenderFractionSelection({
    term: entry.tw.term,
    selectionMode: opts.termCollectionSelectionMode,
    listDiv,
    fractionDiv,
    callback: (tw) => opts.callback(tw)
  });
  if (!isStaged) opts.callback(entry.tw.term);
}
function addDeleteButton(holder, entry, opts) {
  holder.append("button").attr("data-testid", "sjpp-junction-delete").style("margin-left", "4px").attr("aria-label", `Delete ${entry.name}`).text("\xD7").on("click", async () => {
    await opts.app.vocabApi.deleteCustomTermById(entry.id);
    opts.renderList();
  });
}

export {
  SearchHandler,
  getJunctionCustomTerms,
  getGenomeBrowserConfig
};
//# sourceMappingURL=chunk-H6WXLINV.js.map
