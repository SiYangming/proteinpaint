import {
  fetchFacetData,
  sanitizeTrackLstConfig
} from "./chunk-YXOKT4PA.js";
import {
  PlotBase,
  Tabs,
  addGeneSearchbox,
  appInit,
  controlsInit,
  fillTermWrapper,
  filterInit,
  filterJoin,
  first_genetrack_tolist,
  getChosenSampleTypes,
  getCombinedTermFilter,
  getNormalRoot,
  getSampleTypeLabel,
  getTermSampleTypes,
  make_one_checkbox,
  mayRenderSampleTypeRow,
  renderTable,
  sayerror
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

// plots/gb/model/Model.ts
var Model = class {
  constructor(state, app) {
    this.state = state;
    this.app = app;
  }
  async preComputeData() {
    if (!this.state.config.geneSearchResult || !this.state.config.snvindel?.shown || !this.state.config.snvindel?.details)
      return;
    const body = {
      genome: this.app.opts.state.vocab.genome,
      dslabel: this.app.opts.state.vocab.dslabel,
      chr: this.state.config.geneSearchResult.chr,
      start: this.state.config.geneSearchResult.start,
      stop: this.state.config.geneSearchResult.stop,
      details: this.state.config.snvindel.details,
      filter: this.state.filter,
      filter0: this.state.filter0,
      variantFilter: this.state.config.variantFilter?.filter,
      // chosen in the sample type row; absent when every sample type is shown
      sampleTypes: this.state.sampleTypes
    };
    const data = await dofetch3("termdb/mds3/variantData", { body });
    if (data.error) throw data.error;
    return data;
  }
};

// plots/gb/interactions/Interactions.ts
var Interactions = class {
  constructor(app, dom, id) {
    /** the facet tables as last fetched, each with its tracks[], see GB.getFacetData() */
    this.facetData = [];
    this.facetTrackNames = /* @__PURE__ */ new Set();
    this.onCoordinateChange = (rglst, blockInstance) => {
      if (!rglst?.length) return;
      const config = {
        geneSearchResult: { chr: rglst[0].chr, start: rglst[0].start, stop: rglst[0].stop }
      };
      const block = getBlockState(blockInstance, rglst);
      if (block) config.block = block;
      this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config
      });
    };
    this.onGeneSearch = (result, blockIsProteinMode) => {
      const config = {
        geneSearchResult: result,
        blockIsProteinMode,
        block: { rglst: [] }
      };
      const plot = this.app.getState().plots.find((p) => p.id === this.id);
      const groupRegion = locusOf(result);
      if (groupRegion && plot?.junction) config.junction = { groupRegion };
      if (plot?.tracks?.some((t) => t.type == "dnameth")) {
        const gene = this.expressionGene(result);
        config.tracks = plot.tracks.map((t) => t.type == "dnameth" ? { ...t, gene } : t);
      }
      this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config
      });
    };
    this.maySaveTrackUpdatesToState = (blockInstance) => {
      if (!blockInstance) return;
      const state = this.getState(this.app.getState());
      const config = structuredClone(state.config);
      sanitizeTrackLstConfig(config);
      config.subMds3Tks = [];
      for (const t of blockInstance.tklst) {
        if (t.type == "mds3" && t.filterObj) {
          const mclassHiddenValues = t.legend?.mclass?.hiddenvalues;
          if (!t.subtk) {
            if (mclassHiddenValues) {
              config.mclassHiddenValues = [...mclassHiddenValues];
            }
            continue;
          } else {
            const subtk = { filterObj: t.filterObj };
            if (mclassHiddenValues) {
              subtk.mclassHiddenValues = [...mclassHiddenValues];
            }
            config.subMds3Tks.push(subtk);
          }
        }
      }
      const dnameth = blockInstance.tklst.find((t) => t.type == "dnameth");
      const savedDnameth = config.tracks?.find((t) => t.type == "dnameth");
      if (dnameth && savedDnameth)
        Object.assign(savedDnameth, { gene: dnameth.gene, sortBy: dnameth.sortBy, annotationTw: dnameth.annotationTw });
      else if (savedDnameth) config.tracks = config.tracks.filter((t) => t.type != "dnameth");
      const j2 = blockInstance.tklst.find(
        (t) => t.type == "j2" && t.dslabel == state.vocab?.dslabel && !t.diffSplice && !t.sampleName
      );
      if (j2 && config.junction) config.junction.sampleHeatmap = !!j2.sampleHeatmap;
      let facetActiveTracksChanged = false;
      if (config.trackLst?.activeTracks && this.facetTrackNames.size) {
        const newLst = config.trackLst.activeTracks.filter(
          (n) => !this.facetTrackNames.has(n) || blockInstance.tklst.find((i) => i.name == n)
        );
        for (const t of blockInstance.tklst) {
          if (t.name && this.facetTrackNames.has(t.name) && !newLst.includes(t.name)) {
            newLst.push(t.name);
          }
        }
        if (newLst.length != config.trackLst.activeTracks.length || newLst.some((n) => !config.trackLst.activeTracks.includes(n))) {
          facetActiveTracksChanged = true;
        }
        config.trackLst.activeTracks = newLst;
      }
      if (facetActiveTracksChanged) {
        this.app.dispatch({
          type: "plot_edit",
          id: this.id,
          config
        });
      } else {
        this.app.save({
          type: "plot_edit",
          id: this.id,
          config
        });
      }
    };
    this.launchFacet = (config) => {
      this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config
      });
    };
    this.launchVariantTrack = (toDisplay) => {
      this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config: { snvindel: { shown: toDisplay } }
      });
    };
    this.launchLdTrack = (tracks) => {
      this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config: { ld: { tracks } }
      });
    };
    this.launchJunctionTrack = (shown) => {
      this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config: { junction: { shown } }
      });
    };
    /* The methylation track is one of config.tracks[], where a launcher also puts it, e.g. with the groups of a
    volcano. Shown from the tab, it takes the gene of the gene search, for that gene's expression. */
    this.launchMethylationTrack = (shown) => {
      const config = this.app.getState().plots.find((p) => p.id === this.id);
      const tracks = (config.tracks || []).filter((t) => t.type != "dnameth");
      if (shown) tracks.push({ type: "dnameth", name: "Methylation", gene: this.expressionGene(config.geneSearchResult) });
      this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config: { tracks }
      });
    };
    /** the tab shown, kept in the config without a rerender, see TabsRenderer.mayRenderTabs() */
    this.saveActiveTab = (activeTab) => {
      this.app.save({
        type: "plot_edit",
        id: this.id,
        config: { activeTab }
      });
    };
    /** null when every sample type is chosen, see View.mayRenderSampleTypes() */
    this.setSampleTypes = (sampleTypes) => {
      this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config: { sampleTypes }
      });
    };
    this.launchGroupsFilter = (groups) => {
      this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config: { snvindel: { details: { groups } } }
      });
    };
    this.launchSnvIndelDetails = (details) => {
      this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config: { snvindel: { details } }
      });
    };
    this.launchVariantFilter = (filter) => {
      this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config: { variantFilter: { filter } }
      });
    };
    this.app = app;
    this.dom = dom;
    this.id = id;
  }
  setFacetData(facetData) {
    this.facetData = facetData;
    this.facetTrackNames = /* @__PURE__ */ new Set();
    for (const facet of facetData) {
      for (const track of facet.tracks || []) {
        if (track.name) this.facetTrackNames.add(track.name);
      }
    }
  }
  /** names of the facet tracks shown, as of now: a menu that lists them can stay open across dispatches */
  getActiveFacetTracks() {
    const config = this.app.getState().plots.find((p) => p.id === this.id);
    return config?.trackLst?.activeTracks || [];
  }
  /** shows a facet track, or hides one that is shown; returns whether it is now shown */
  toggleFacetTrack(name) {
    const activeTracks = this.getActiveFacetTracks();
    const shown = activeTracks.includes(name);
    this.launchFacet({
      trackLst: {
        activeTracks: shown ? activeTracks.filter((n) => n != name) : [...activeTracks, name],
        removeTracks: shown ? [name] : []
      }
    });
    return !shown;
  }
  // copied from "GB.ts", should try to inherit it instead
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) throw `No plot with id='${this.id}' found`;
    return {
      config,
      filter: getNormalRoot(appState.termfilter.filter),
      vocab: appState.vocab
    };
  }
  // the searched gene for the methylation track, which asks for its expression: none on a dataset without expression
  expressionGene(geneSearchResult) {
    return this.app.vocabApi.termdbConfig?.queries?.geneExpression ? geneSearchResult?.geneSymbol : void 0;
  }
};
function getBlockState(blockInstance, rglst) {
  const blockRglst = cloneRglst(blockInstance?.rglst || rglst);
  if (!blockRglst?.length) return null;
  const block = { rglst: blockRglst };
  for (const key of ["startidx", "stopidx", "regionspace", "gmmode"]) {
    const value = blockInstance?.[key];
    if (value !== void 0) block[key] = value;
  }
  if (blockInstance?.coord?.reverse !== void 0) block.coordReverse = blockInstance.coord.reverse;
  return block;
}
function cloneRglst(rglst) {
  if (!Array.isArray(rglst)) return null;
  return rglst.map((r) => {
    const r2 = {
      chr: r.chr,
      start: r.start,
      stop: r.stop
    };
    for (const key of ["bstart", "bstop", "width", "reverse", "name"]) {
      if (r[key] !== void 0) r2[key] = r[key];
    }
    return r2;
  });
}
function mayUpdateGroupTestMethodsIdx(state, d) {
  if (d.groups.length != 2) return;
  const [g1, g2] = d.groups;
  if (g1.type == "info" || g2.type == "info" || g1.type == "population" && g2.type == "population") {
    const i = state.config.snvindel.details.groupTestMethods.findIndex((i2) => i2.name == "Allele frequency difference");
    if (i == -1) throw "Allele frequency difference not found";
    d.groupTestMethodsIdx = i;
  } else {
  }
}

// plots/gb/view/facetTrackMenu.ts
function renderSampleTracksButton(holder, facetName, tk, interactions) {
  const tklst = getOtherSampleTracks(interactions.facetData, facetName, tk);
  if (!tklst.length) return;
  holder.append("div").style("margin-bottom", "10px").attr("class", "sja_menuoption").attr("data-testid", "sjpp-gb-sampletracks-btn").text(`List other ${tklst.length} track${tklst.length > 1 ? "s" : ""} from ${tk.sample}`).on("click", () => {
    holder.selectAll("*").remove();
    const listDiv = holder.append("div").style("max-height", "300px").style("overflow-y", "auto");
    renderFacetTrackToggles(listDiv, tklst, interactions, true);
  });
}
function getOtherSampleTracks(facetData, facetName, tk) {
  if (!tk.sample) return [];
  const facet = facetData.find((f) => f.name == facetName);
  return (facet?.tracks || []).filter((t) => t.sample == tk.sample && t.name != tk.name);
}
function renderFacetTrackToggles(holder, tklst, interactions, showAssay = false) {
  const activeTracks = interactions.getActiveFacetTracks();
  const table = holder.append("table").style("margin", "5px 5px 5px 2px");
  for (const tk of tklst) {
    const tr = table.append("tr");
    const td1 = tr.append("td").style("font-size", ".8em").text(activeTracks.includes(tk.name) ? "SHOWN" : "");
    if (showAssay)
      tr.append("td").style("opacity", 0.7).text(tk.assay || "");
    tr.append("td").attr("class", "sja_menuoption").text(tk.name).on("click", () => td1.text(interactions.toggleFacetTrack(tk.name) ? "SHOWN" : ""));
  }
}

// plots/gb/view/TabsRenderer.ts
var TabsRenderer = class {
  constructor(state, dom, opts, interactions, facetData = []) {
    /** the facet tables with a tab, the first tabs, see getTabFacets() */
    this.tabFacets = [];
    this.state = state;
    this.dom = dom;
    this.opts = opts;
    this.interactions = interactions;
    this.filterUI = {};
    this.facetData = facetData;
  }
  async main() {
    let previousActiveTabLabel = this.state.config.activeTab || null;
    const existingActiveButton = this.dom.tabsDiv.select("button.sjpp-active");
    if (!existingActiveButton.empty()) {
      previousActiveTabLabel = existingActiveButton.datum()?.label ?? null;
    }
    this.dom.tabsDiv.selectAll("*").remove();
    this.getTabs();
    if (previousActiveTabLabel) {
      const matchingTab = this.tabs.find((tab) => tab.label === previousActiveTabLabel);
      if (matchingTab) {
        this.tabs.forEach((tab) => tab.active = false);
        matchingTab.active = true;
      }
    }
    await this.mayRenderTabs();
  }
  getTabs() {
    const tabs = [];
    this.tabFacets = [];
    if (this.state.config.trackLst?.facets) {
      this.tabFacets = this.getTabFacets();
      const activeTracks = this.state.config.trackLst.activeTracks;
      for (const facet of this.tabFacets) {
        const shown = facet.tracks?.some((t) => activeTracks.includes(t.name));
        tabs.push({ label: facet.name || "Facet Table", active: shown });
      }
    }
    if (this.state.config.snvindel) {
      const shown = this.state.config.snvindel.shown;
      if (this.state.config.snvindel.details) {
        tabs.push({ label: "Mutation", active: shown });
        if (this.state.config.variantFilter) {
          tabs.push({ label: "Variant Filter" });
        }
      } else {
        if (this.hasMutationToggle()) {
          tabs.push({ label: "Mutation", active: shown });
        } else {
        }
      }
    }
    if (this.state.config.junction) {
      tabs.push({ label: "Splice Junction", active: this.state.config.junction.shown });
    }
    if (this.hasCpgMethylation()) {
      tabs.push({ label: "Methylation", active: this.hasMethylationTrack() });
    }
    if (this.state.config.ld) {
      const shown = this.state.config.ld.tracks.some((t) => t.shown);
      tabs.push({ label: "LD Map", active: shown });
    }
    if (!tabs.some((t) => t.active)) {
      const tab = tabs.find((_, i) => i >= this.tabFacets.length || this.tabFacets[i].tracks?.length);
      if (tab) tab.active = true;
    }
    this.tabs = tabs;
  }
  /** the facet tables with a tab: those with tracks, as the table of a facet without any is blank, e.g. one of other
   * samples than those of the filter; all of them when none has tracks, so that their tabs tell that no track
   * matches the filter */
  getTabFacets() {
    const withTracks = this.facetData.filter((f) => f.tracks?.length);
    return withTracks.length ? withTracks : this.facetData;
  }
  /** whether the Mutation tab shows and hides the mutation track, of a dataset without snvindel.details: with other
   * tracks to show, of the track table or the junctions of the dataset, or when the track is of one sample
   * (snvindel.sampleName), beside the tracks of that sample that the launcher brought, e.g. its junctions */
  hasMutationToggle() {
    const config = this.state.config;
    return !!(config.trackLst || config.junction || config.snvindel?.sampleName);
  }
  // the dataset has CpG-level methylation, which the methylation track (client/dnameth) reads
  hasCpgMethylation() {
    return this.opts.vocabApi?.termdbConfig?.queries?.dnaMethylation?.regionAnalysis == "cpg";
  }
  hasMethylationTrack() {
    return !!this.state.config.tracks?.some((t) => t.type == "dnameth");
  }
  async mayRenderTabs() {
    const tabs = this.tabs;
    if (!tabs?.length) return;
    for (const tab of tabs) {
      tab.callback = (_, t) => {
        if (t.active && t.label != this.state.config.activeTab) this.interactions.saveActiveTab(t.label);
      };
    }
    const toggles = new Tabs({
      holder: this.dom.tabsDiv.append("div").style("border-bottom", "solid 1px #ccc").style("padding-bottom", "20px"),
      tabs,
      hideOnDblClick: true
    });
    toggles.main();
    let tabsIdx = 0;
    if (this.state.config.trackLst?.facets) {
      for (const facet of this.tabFacets) {
        const div = tabs[tabsIdx++].contentHolder.append("div");
        this.renderFacetTable(facet, div);
      }
    }
    if (this.state.config.snvindel) {
      if (this.state.config.snvindel.details) {
        const div = tabs[tabsIdx++].contentHolder.append("div");
        this.dom.group1div = div.append("div").attr("class", "sjpp-gb-group1");
        this.dom.group2div = div.append("div").attr("class", "sjpp-gb-group2");
        this.dom.testMethodDiv = div.append("div").style("margin-top", "3px");
        await this.mayRenderGroups();
        if (this.state.config.variantFilter) {
          this.dom.variantFilterHolder = tabs[tabsIdx++].contentHolder.append("div").style("white-space", "normal");
          this.mayRenderVariantFilter();
        }
      } else {
        if (this.hasMutationToggle()) {
          const div = tabs[tabsIdx++].contentHolder.append("div");
          make_one_checkbox({
            labeltext: "Show mutation track",
            checked: this.state.config.snvindel.shown,
            holder: div,
            callback: this.interactions.launchVariantTrack
          });
        }
      }
    }
    if (this.state.config.junction) {
      const div = tabs[tabsIdx++].contentHolder.append("div");
      make_one_checkbox({
        labeltext: "Show splice junction track",
        checked: this.state.config.junction.shown,
        holder: div,
        callback: this.interactions.launchJunctionTrack
      });
    }
    if (this.hasCpgMethylation()) {
      const div = tabs[tabsIdx++].contentHolder.append("div");
      make_one_checkbox({
        labeltext: "Show methylation track",
        checked: this.hasMethylationTrack(),
        holder: div,
        callback: this.interactions.launchMethylationTrack
      });
      div.append("div").style("opacity", 0.5).style("margin-top", "5px").text(
        "Per-sample DNA methylation over the view range. After a gene search, it is shown next to that gene's expression; the gene can be changed in the track's CONFIG menu."
      );
    }
    if (this.state.config.ld) {
      const tracks = structuredClone(this.state.config.ld.tracks);
      const div = tabs[tabsIdx++].contentHolder.append("div");
      div.append("div").text("Show/hide linkage disequilibrium map from an ancestry:").style("opacity", 0.5);
      for (const [i, t] of tracks.entries()) {
        make_one_checkbox({
          labeltext: t.name,
          checked: t.shown,
          holder: div,
          callback: (checked) => {
            tracks[i].shown = checked;
            this.interactions.launchLdTrack(tracks);
          }
        });
      }
    }
  }
  renderFacetTable(facet, div) {
    if (!facet.tracks?.length) {
      div.append("div").style("opacity", 0.7).style("margin", "8px 0px").text("No tracks match the current filter.");
      return;
    }
    const assayset = /* @__PURE__ */ new Set(), sampleset = /* @__PURE__ */ new Set();
    for (const t of facet.tracks) {
      if (t.assay) assayset.add(t.assay);
      if (t.sample) sampleset.add(t.sample);
    }
    const sampleLst = [...sampleset];
    const assayLst = [...assayset];
    const facetTwLst = [];
    for (const tw of [this.state.config.facetTw1, this.state.config.facetTw2, this.state.config.facetTw3]) {
      if (!tw) break;
      facetTwLst.push(tw);
    }
    const columns = [{ label: "Sample", headerTestId: "sjpp-gb-facettable-sample-columnheader" }];
    for (const tw of facetTwLst) {
      columns.push({
        label: tw.term?.name || tw.term?.id || tw.id,
        headerTestId: "sjpp-gb-facettable-tw-columnheader",
        fillCell: (td, si) => {
          const sample = sampleLst[si];
          const annotation = facet.samples?.[sample]?.[tw.$id];
          if (annotation !== void 0) td.text(annotation);
        }
      });
    }
    for (const assay of assayLst) {
      columns.push({
        label: assay,
        headerTestId: "sjpp-gb-facettable-assay-columnheader",
        labelVertical: true,
        fillCell: (td, si) => {
          const tklst = facet.tracks.filter((i) => i.assay == assay && i.sample == sampleLst[si]);
          if (tklst.length == 0) return;
          const shownCount = tklst.filter((tk) => this.state.config.trackLst.activeTracks.includes(tk.name)).length;
          const displayText = shownCount ? `${shownCount}/${tklst.length}` : `${tklst.length}`;
          td.append("div").attr("class", "sja_clbtext").style("text-align", "center").text(displayText).on("click", (event) => {
            this.clickFacetCell(event, tklst);
          });
        }
      });
    }
    const rows = [];
    for (const sample of sampleLst) {
      const row = [{ value: sample }];
      for (let i = 0; i < facetTwLst.length; i++) {
        row.push({});
      }
      for (let i = 0; i < assayLst.length; i++) {
        row.push({});
      }
      rows.push(row);
    }
    renderTable({
      columns,
      rows,
      div
    });
  }
  clickFacetCell(event, tklst) {
    this.dom.tip.clear().showunder(event.target);
    renderFacetTrackToggles(this.dom.tip.d, tklst, this.interactions);
  }
  async mayRenderGroups() {
    const groups = this.state.config.snvindel.details.groups;
    if (!groups) return;
    await this.render1group(0);
    await this.render1group(1);
    if (this.state.config.snvindel.details.groupTestMethods) {
      this.renderTestMethod();
    }
  }
  mayRenderVariantFilter() {
    if (this.state.config.variantFilter) {
      this.dom.variantFilterHolder.selectAll("*").remove();
      filterInit({
        joinWith: this.state.config.variantFilter.opts.joinWith,
        emptyLabel: "+Add Filter",
        holder: this.dom.variantFilterHolder,
        vocab: { terms: this.state.config.variantFilter.terms },
        callback: (filter) => this.interactions.launchVariantFilter(filter)
      }).main(this.state.config.variantFilter.filter);
    }
  }
  /*
  	render ui contents of one group, both arguments are provided to be convenient for ad-hoc update
  
  	groupIdx: array index of self.state.config.snvindel.details.groups[]
  		determines which <div> to render to at self.dom.group1/2div
  	group{}: element of same array
  	*/
  async render1group(groupIdx) {
    const group = this.state.config.snvindel.details.groups[groupIdx];
    const div = groupIdx == 0 ? this.dom.group1div : this.dom.group2div;
    let canReuse = false;
    if (group?.type == "filter" && this.filterUI[groupIdx]) {
      canReuse = true;
    } else {
      delete this.filterUI[groupIdx];
      div.selectAll("*").remove();
    }
    if (!group) {
      this.makePrompt2addNewGroup(groupIdx, div);
      return;
    }
    if (!canReuse) this.makeGroupHeaderButton(groupIdx, div);
    if (group.type == "info") return this.render1group_info(groupIdx, group, div);
    if (group.type == "population") return this.render1group_population(groupIdx, group, div);
    if (group.type == "filter") return await this.render1group_filter(groupIdx, group, div);
    throw "render1group: unknown group type";
  }
  makePrompt2addNewGroup(groupIdx, div) {
    div.append("div").style("display", "inline-block").text("Create Group 2").attr("class", "sja_clbtext").style("margin", "10px").on("click", (event) => {
      this.dom.tip.showunder(event.target).clear();
      this.launchMenu_createGroup(groupIdx, this.dom.tip.d);
    });
  }
  makeGroupHeaderButton(groupIdx, div) {
    div.append("div").style("display", "inline-block").text("Group " + (groupIdx + 1)).attr("class", "sja_menuoption").style("margin-right", "10px").on("click", (event) => {
      this.dom.tip.showunder(event.target).clear();
      if (groupIdx == 0) {
        this.launchMenu_createGroup(0, this.dom.tip.d);
        return;
      }
      this.dom.tip.d.append("div").text("Change").attr("class", "sja_menuoption").style("border-radius", "0px").on("click", () => {
        this.launchMenu_createGroup(1, this.dom.tip.clear().d);
      });
      this.dom.tip.d.append("div").text("Delete").attr("class", "sja_menuoption").style("border-radius", "0px").on("click", () => {
        this.dom.tip.hide();
        const groups = [this.state.config.snvindel.details.groups[0]];
        this.interactions.launchGroupsFilter(groups);
      });
    });
  }
  render1group_info(groupIdx, group, div) {
    let name = group.infoKey;
    if (this.state.config.variantFilter?.terms) {
      const f = this.state.config.variantFilter.terms.find((i) => i.id == group.infoKey);
      if (f && f.name) name = f.name;
    }
    div.append("span").text(name).attr("class", "sja_menuoption").on("click", (event) => {
      if (this.state.config.variantFilter.terms.length <= 1) {
        return;
      }
      this.dom.tip.clear().showunder(event.target).d.append("div").text("Replace with:").style("margin", "10px").style("font-size", ".8em");
      for (const f of this.state.config.variantFilter.terms) {
        if (f.type != "integer" && f.type != "float") continue;
        if (f.id == group.infoKey) continue;
        this.dom.tip.d.append("div").text(f.name).attr("class", "sja_menuoption").on("click", () => {
          this.dom.tip.hide();
          const groups = structuredClone(this.state.config.snvindel.details.groups);
          groups[groupIdx].infoKey = f.id;
          groups[groupIdx].type = "info";
          this.interactions.launchGroupsFilter(groups);
        });
      }
    });
    div.append("span").text("PER-VARIANT NUMERICAL VALUES").style("font-size", ".7em").style("opacity", 0.6).style("margin-left", "10px");
  }
  render1group_population(groupIdx, group, div) {
    div.append("span").text(group.label).attr("class", "sja_menuoption").on("click", (event) => {
      if (this.state.config.snvindel.populations.length <= 1) {
        return;
      }
      this.dom.tip.clear().showunder(event.target).d.append("div").text("Replace with:").style("margin", "10px").style("font-size", ".8em");
      for (const p of this.state.config.snvindel.populations) {
        if (p.key == group.key) continue;
        this.dom.tip.d.append("div").text(p.label).attr("class", "sja_menuoption").on("click", () => {
          this.dom.tip.hide();
          const groups = structuredClone(this.state.config.snvindel.details.groups);
          groups[groupIdx] = structuredClone(p);
          groups[groupIdx].type = "population";
          this.interactions.launchGroupsFilter(groups);
        });
      }
    });
    div.append("span").text(`POPULATION${group.adjust_race ? ", RACE ADJUSTED" : ""}`).style("font-size", ".7em").style("margin-left", "10px").style("opacity", 0.6);
    if (this.state.config.snvindel.details.groups[groupIdx == 1 ? 0 : 1]?.type == "filter") {
      div.append("span").attr("class", "sja_clbtext").attr("id", "sjpp-gb-pop2avg").style("display", "none").style("margin-left", "20px").text(`Group ${groupIdx == 1 ? 1 : 2} average admixture:`).on("click", (event) => {
        this.dom.tip.clear().showunder(event.target).d.append("div").style("margin", "10px").style("width", "500px").html(`These are average admixture coefficients based on current Group ${groupIdx == 1 ? 1 : 2} samples.
					They are used to adjust variant allele counts of matching ancestries from <span class=sja_menuoption style="padding:2px 5px">${group.label}</span>,
					so that the adjusted allele counts can be compared against Group ${groupIdx == 1 ? 1 : 2} allele counts.
					This allows to account for ancestry composition difference between the two groups.
					`);
      }).append("span").attr("id", "sjpp-gb-pop2avg-values");
    }
  }
  async render1group_filter(groupIdx, group, div) {
    if (!this.filterUI[groupIdx]) {
      this.filterUI[groupIdx] = await filterInit({
        holder: div,
        vocab: this.state.vocab,
        emptyLabel: "Entire cohort",
        termdbConfig: this.opts.vocabApi.termdbConfig,
        callback: (f) => {
          const groups = JSON.parse(JSON.stringify(this.state.config.snvindel.details.groups));
          groups[groupIdx].filter = f;
          this.interactions.launchGroupsFilter(groups);
        }
      });
    }
    this.filterUI[groupIdx].main(this.getJoinedFilter(group));
    div.append("span").attr("class", "sjpp-gb-filter-count").style("display", "none").style("margin-left", "10px").style("opacity", 0.5).style("font-size", ".9em");
  }
  getJoinedFilter(group) {
    const joinedFilter = structuredClone(this.state.filter || { type: "tvslst", in: true, join: "", lst: [] });
    const gf = structuredClone(group.filter);
    gf.tag = "filterUiRoot";
    joinedFilter.lst.push(gf);
    joinedFilter.join = "and";
    return joinedFilter;
  }
  // show vertical toggle options: filter/population/info
  // when any is selected, create a new group object and set to snvindel.details.groups[groupIdx]
  launchMenu_createGroup(groupIdx, div) {
    const opt = {
      holder: div.append("div").style("margin", "5px"),
      tabs: this.state.config.snvindel.details.groupTypes.map((i) => {
        return { label: i.name };
      }),
      tabsPosition: "vertical",
      linePosition: "right"
    };
    new Tabs(opt).main();
    for (const [idx, groupType] of this.state.config.snvindel.details.groupTypes.entries()) {
      const tab = opt.tabs[idx];
      tab.contentHolder.style("margin", "10px");
      if (groupType.type == "info") {
        if (!this.state.config.variantFilter?.terms)
          throw "looking for snvindel info fields but self.state.config.variantFilter.terms[] missing";
        for (const f of this.state.config.variantFilter.terms) {
          if (f.type != "integer" && f.type != "float") continue;
          tab.contentHolder.append("div").text(f.name).attr("class", "sja_menuoption").on("click", () => {
            this.dom.tip.hide();
            const newGroup = {
              type: "info",
              infoKey: f.id
            };
            const details = this.makeNewDetail(newGroup, groupIdx);
            mayUpdateGroupTestMethodsIdx(this.state, details);
            this.interactions.launchSnvIndelDetails(details);
          });
        }
        continue;
      }
      if (groupType.type == "population") {
        if (!this.state.config.snvindel.populations) throw "state.config.snvindel.populations missing";
        for (const p of this.state.config.snvindel.populations) {
          tab.contentHolder.append("div").text(p.label).attr("class", "sja_menuoption").on("click", () => {
            this.dom.tip.hide();
            const newGroup = {
              type: "population",
              key: p.key,
              label: p.label,
              allowto_adjust_race: p.allowto_adjust_race,
              adjust_race: p.adjust_race
            };
            const details = this.makeNewDetail(newGroup, groupIdx);
            mayUpdateGroupTestMethodsIdx(this.state, details);
            this.interactions.launchSnvIndelDetails(details);
          });
        }
        continue;
      }
      if (groupType.type == "filter") {
        const arg = {
          holder: tab.contentHolder,
          vocabApi: this.opts.vocabApi,
          state: {
            activeCohort: this.state.activeCohort,
            termfilter: { filter: this.state.filter }
          },
          tree: {
            click_term2select_tvs: (tvs) => {
              this.dom.tip.hide();
              const newGroup = {
                type: "filter",
                filter: {
                  in: true,
                  join: "",
                  type: "tvslst",
                  lst: [{ type: "tvs", tvs }]
                }
              };
              const details = this.makeNewDetail(newGroup, groupIdx);
              mayUpdateGroupTestMethodsIdx(this.state, details);
              this.interactions.launchSnvIndelDetails(details);
            }
          }
        };
        appInit(arg);
        continue;
      }
      throw "unknown group type";
    }
  }
  makeNewDetail(newGroup, groupIdx) {
    const newDetail = {
      groups: JSON.parse(JSON.stringify(this.state.config.snvindel.details.groups))
    };
    newDetail.groups[groupIdx] = newGroup;
    return newDetail;
  }
  renderTestMethod() {
    const div = this.dom.testMethodDiv;
    div.selectAll("*").remove();
    const [g1, g2] = this.state.config.snvindel.details.groups;
    if (!g2) {
      return;
    }
    div.append("span").text("TEST METHOD").style("font-size", ".8em").style("opacity", 0.6);
    if (g1.type != "filter" && g2.type != "filter") {
      div.append("span").style("padding-left", "10px").text("Value difference").style("opacity", 0.6);
      return;
    }
    const select = div.append("select").style("margin-left", "10px").on("change", () => {
      const details = { groupTestMethodsIdx: select.property("selectedIndex") };
      this.interactions.launchSnvIndelDetails(details);
    });
    for (const m of this.state.config.snvindel.details.groupTestMethods) {
      select.append("option").text(m.name);
    }
    select.property("selectedIndex", this.state.config.snvindel.details.groupTestMethodsIdx);
  }
};

// plots/gb/view/GeneSearchRenderer.ts
var GeneSearchRenderer = class {
  constructor(state, holder, opts, interactions) {
    this.state = state;
    this.holder = holder;
    this.opts = opts;
    this.interactions = interactions;
  }
  main() {
    this.renderGeneSearch();
  }
  renderGeneSearch() {
    const gbRestrictMode = this.opts.vocabApi.termdbConfig.queries.gbRestrictMode;
    this.holder.selectAll("*").remove();
    const row = this.holder.append("div");
    row.append("span").html("Search");
    const arg = {
      tip: new Menu({ padding: "0px" }),
      genome: this.opts.genome,
      row,
      callback: async () => {
        if (result.geneSymbol && !gbRestrictMode) {
          this.holder.select(".sjpp_gbmodebtndiv").remove();
          const btndiv = this.holder.append("div").attr("class", "sjpp_gbmodebtndiv").style("margin-top", "10px");
          btndiv.append("button").style("margin-right", "10px").text("Protein view of " + result.geneSymbol).on("click", async () => {
            await this.interactions.onGeneSearch(result, true);
          });
          btndiv.append("button").text("Genomic view of " + result.geneSymbol).on("click", async () => {
            await this.interactions.onGeneSearch(result, false);
          });
          return;
        }
        await this.interactions.onGeneSearch(result, gbRestrictMode == "protein");
      }
    };
    switch (gbRestrictMode) {
      case void 0:
        break;
      case "genomic":
        arg.defaultCoord = this.opts.vocabApi.termdbConfig.queries.defaultCoord;
        break;
      case "protein":
        arg.searchOnly = "gene";
        break;
      default:
        throw "unknown gbRestrictMode";
    }
    const result = addGeneSearchbox(arg);
  }
};

// plots/gb/view/View.ts
var View = class {
  constructor(state, blockInstance, data, dom, opts, interactions, facetData = []) {
    this.state = state;
    this.blockInstance = blockInstance;
    this.data = data;
    this.dom = dom;
    this.opts = opts;
    this.interactions = interactions;
    this.facetData = facetData;
    const termdbConfig = opts?.vocabApi?.termdbConfig;
    this.trackSampleTypes = state.sampleTypes ? {
      sampleTypes: state.sampleTypes,
      sampleTypeLabel: getSampleTypeLabel(state.sampleTypes, termdbConfig)
    } : {};
  }
  async main() {
    this.mayRenderSampleTypes();
    const tabs = new TabsRenderer(this.state, this.dom, this.opts, this.interactions, this.facetData);
    await tabs.main();
    const geneSearch = new GeneSearchRenderer(this.state, this.dom.geneSearchDiv, this.opts, this.interactions);
    geneSearch.main();
    if (this.state.config.geneSearchResult) {
      this.dom.geneSearchDiv.style("display", "none");
      const tklst = await this.generateTracks();
      await this.launchBlockWithTracks(tklst);
    }
  }
  async generateTracks() {
    const tklst = [];
    if (this.state.config.snvindel?.shown || this.state.config.svfusion?.shown) {
      if (this.data) {
        if (this.blockInstance) {
          this.updateCustomMds3tk();
        } else {
          const tk = await this.launchCustomMds3tk();
          if (tk) {
            tklst.push(tk);
          }
        }
      } else {
        const tk = {
          type: "mds3",
          dslabel: this.state.vocab.dslabel,
          allow2selectSamples: this.opts.allow2selectSamples,
          onClose: () => {
            this.interactions.maySaveTrackUpdatesToState(this.blockInstance);
          },
          callbackOnRender: () => {
            this.interactions.maySaveTrackUpdatesToState(this.blockInstance);
          },
          // for showing disco etc as ad-hoc sandbox, persistently in the mass plotDiv, rather than a menu
          newChartHolder: this.opts.plotDiv
        };
        {
          const lst = [];
          if (this.state.filter?.lst?.length) lst.push(this.state.filter);
          if (this.state.config.snvindel?.filter) lst.push(this.state.config.snvindel.filter);
          if (lst.length == 1) {
            tk.filterObj = structuredClone(lst[0]);
          } else if (lst.length > 1) {
            tk.filterObj = filterJoin(lst);
          }
        }
        if (this.state.filter0) tk.filter0 = this.state.filter0;
        Object.assign(tk, this.trackSampleTypes);
        const sampleName = this.state.config.snvindel?.sampleName;
        if (sampleName) tk.sampleName = sampleName;
        if (this.state.config.mclassHiddenValues) {
          tk.legend = { mclass: { hiddenvalues: new Set(this.state.config.mclassHiddenValues) } };
        }
        tklst.push(tk);
        if (this.state.config?.subMds3Tks) {
          for (const subtk of this.state.config.subMds3Tks) {
            const t2 = {
              type: "mds3",
              subtk: true,
              dslabel: this.state.vocab.dslabel,
              onClose: () => {
                this.interactions.maySaveTrackUpdatesToState(this.blockInstance);
              },
              callbackOnRender: () => {
                this.interactions.maySaveTrackUpdatesToState(this.blockInstance);
              },
              // for showing disco etc as ad-hoc sandbox, persistently in the mass plotDiv, rather than a menu
              newChartHolder: this.opts.plotDiv
            };
            if (this.state.filter?.lst?.length) {
              t2.filterObj = filterJoin([this.state.filter, subtk.filterObj]);
            } else {
              t2.filterObj = structuredClone(subtk.filterObj);
            }
            if (this.state.filter0) t2.filter0 = this.state.filter0;
            Object.assign(t2, this.trackSampleTypes);
            if (sampleName) t2.sampleName = sampleName;
            if (subtk.mclassHiddenValues) {
              t2.legend = { mclass: { hiddenvalues: new Set(subtk.mclassHiddenValues) } };
            }
            tklst.push(t2);
          }
        }
      }
    }
    if (this.state.config?.trackLst?.activeTracks?.length) {
      for (const n of this.state.config.trackLst.activeTracks) {
        for (const f of this.facetData) {
          for (const t of f.tracks || []) {
            if (t.name != n) continue;
            const configPanelExtra = (holder) => renderSampleTracksButton(holder, f.name, t, this.interactions);
            tklst.push({ ...t, configPanelExtra });
          }
        }
      }
    }
    if (this.state.config.junction?.shown) {
      const tk = {
        type: "j2",
        // Explicitly identifies this shared track as being hosted by the mass genome-browser plot.
        massApp: this.opts.app,
        dslabel: this.state.vocab.dslabel,
        vocabApi: this.opts.vocabApi,
        termdbConfig: this.opts.vocabApi?.termdbConfig,
        filter0: this.state.filter0,
        hiddentypes: this.state.config.junction.hiddentypes,
        readcountCutoff: this.state.config.junction.readcountCutoff,
        sampleHeatmap: this.state.config.junction.sampleHeatmap,
        // px of the y axis, e.g. shorter for a figure; absent, the track's default
        ...this.state.config.junction.axisheight ? { axisheight: this.state.config.junction.axisheight } : {},
        /* two groups to test each junction between: its own, else those of the methylation track, e.g. of the DMR scan
        that opened the locus, so that both tracks compare the same groups */
        groupTw: this.state.config.junction.groupTw || this.state.config.tracks?.find((t) => t.type == "dnameth" && t.groupTw?.q?.groups?.length == 2)?.groupTw,
        /* the locus the browser was opened or last searched on, as the region of the tested shares, so they stay as the
        view moves: geneSearchResult follows panning and zooming, junction.groupRegion does not */
        groupRegion: this.state.config.junction.groupRegion || locusOf(this.state.config.geneSearchResult),
        // keeps the heatmap choice of the track's menu in the state
        callbackOnRender: () => this.interactions.maySaveTrackUpdatesToState(this.blockInstance)
      };
      Object.assign(tk, this.trackSampleTypes);
      if (this.state.filter?.lst?.length) tk.filterObj = structuredClone(this.state.filter);
      tklst.push(tk);
    }
    if (this.state.config.ld?.tracks) {
      for (const t of this.state.config.ld.tracks) {
        if (t.shown) tklst.push(t);
      }
    }
    for (const t of this.state.config.tracks || []) {
      const tk = structuredClone(t);
      if (tk.type == "dnameth")
        Object.assign(tk, {
          massApp: this.opts.app,
          // keeps the gene and sort chosen in the track's menu in the state
          callbackOnRender: () => this.interactions.maySaveTrackUpdatesToState(this.blockInstance),
          dslabel: this.state.vocab.dslabel,
          filter: this.state.filter,
          filter0: this.state.filter0,
          // the plot's own filter, for a plot the track opens
          plotFilter: this.state.config.filter,
          ...this.trackSampleTypes
        });
      if (tk.type == "j2" && (tk.diffSplice || tk.sampleName))
        Object.assign(tk, {
          massApp: this.opts.app,
          dslabel: this.state.vocab.dslabel,
          vocabApi: this.opts.vocabApi,
          termdbConfig: this.opts.vocabApi?.termdbConfig,
          /* of a group: the cohort filter that it was made with, if any (null: with none), as the analysis read the
          group; else that of the browser */
          filter0: tk.filter0 !== void 0 ? tk.filter0 : this.state.filter0
        });
      tklst.push(tk);
    }
    return tklst;
  }
  get query() {
    return getGbSampleTypeQuery(this.opts.vocabApi?.termdbConfig);
  }
  /* The sample type row of the genome browser, above its tabs and search: the sample types that every track of
  sample-level data reads (mutation, splice junction, facet tracks), kept as ids in config.sampleTypes, which a
  launcher such as the junction term picker's genome browser search may also set. A change rebuilds the block, see GB.main().
  Not drawn with config.hideSampleTypeSelect, for a browser without a track of the samples of the dataset, e.g. of the
  junctions of one sample */
  mayRenderSampleTypes() {
    if (this.state.config.hideSampleTypeSelect) {
      this.dom.sampleTypeDiv.selectAll("*").remove();
      return;
    }
    const termdbConfig = this.opts.vocabApi?.termdbConfig;
    const query = this.query;
    const chosen = getChosenSampleTypes(query, this.state.config.sampleTypes);
    const select = mayRenderSampleTypeRow(this.dom.sampleTypeDiv, query, termdbConfig, chosen);
    if (!select) return;
    this.dom.sampleTypeDiv.on("change", () => {
      const termSampleTypes = getTermSampleTypes(select, query, termdbConfig);
      if (termSampleTypes)
        this.interactions.setSampleTypes(getChosenSampleTypes(query, termSampleTypes.sampleTypes) ?? null);
    });
  }
  async launchCustomMds3tk() {
    this.mayGetSampleCounts();
    const nm = {
      // numeric mode object; to fill in based on snvindel.details{}
      type: "numeric",
      inuse: true,
      byAttribute: "nm_axis_value"
    };
    furbishViewModeWithSnvindelComputeDetails(this, nm);
    const tk = {
      type: "mds3",
      // despite having custom data, still provide dslabel for the mds3 tk to function as an official dataset
      dslabel: this.state.vocab.dslabel,
      name: "Variants",
      custom_variants: this.data.mlst,
      skewerModes: [nm],
      filter0: this.state.filter0
    };
    return tk;
  }
  updateCustomMds3tk() {
    if (!this.blockInstance) throw "blockInstance is missing";
    this.mayGetSampleCounts();
    const t2 = this.blockInstance.tklst.find((i) => i.type == "mds3");
    t2.custom_variants = this.data.mlst;
    furbishViewModeWithSnvindelComputeDetails(
      this,
      t2.skewer.viewModes.find((i) => i.type == "numeric")
    );
    t2.load();
  }
  mayGetSampleCounts() {
    const data = this.data;
    this.mayRenderSampleCount("group1", data.totalSampleCount_group1);
    this.mayRenderSampleCount("group2", data.totalSampleCount_group2);
    this.mayRenderPop2Avg(data.pop2average);
  }
  mayRenderSampleCount(group, count) {
    if (!Number.isInteger(count)) return;
    this.dom.tabsDiv.select(`.sjpp-gb-${group}`).select(".sjpp-gb-filter-count").style("display", "inline").text("n=" + count);
  }
  mayRenderPop2Avg(pop2average) {
    if (!pop2average) return;
    const span = this.dom.tabsDiv.select("#sjpp-gb-pop2avg");
    const lst = [];
    for (const k in pop2average) {
      const value = pop2average[k];
      if (!Number.isFinite(value)) continue;
      lst.push(`${k}=${value.toFixed(2)}`);
    }
    if (lst.length) {
      span.style("display", "inline");
      span.select("#sjpp-gb-pop2avg-values").text(` ${lst.join(", ")}`);
    } else {
      span.style("display", "none");
    }
  }
  /* tricky logic */
  async launchBlockWithTracks(tklst) {
    if (this.blockInstance) {
      let prev = this.data ? this.blockInstance.tklst.find((i) => i.type == "mds3") : void 0;
      for (const tk of tklst) {
        let isTk;
        if (tk.dslabel) {
          isTk = (i) => i.dslabel == tk.dslabel && i.type == tk.type && i.diffSplice?.group == tk.diffSplice?.group && i.sampleName == tk.sampleName;
        } else if (tk.name) {
          isTk = (i) => i.name == tk.name;
        } else {
          throw "tk missing dslabel & name";
        }
        const tki = this.blockInstance.tklst.findIndex(isTk);
        if (tki == -1) {
          const t = this.blockInstance.block_addtk_template(tk);
          if (!t) continue;
          const lst = this.blockInstance.tklst;
          lst.splice(lst.indexOf(t), 1);
          lst.splice(prev ? lst.indexOf(prev) + 1 : 0, 0, t);
          prev = t;
          this.blockInstance.tk_load(t);
          continue;
        }
        prev = [...this.blockInstance.tklst].reverse().find(isTk);
      }
      if (this.state.config.trackLst?.removeTracks) {
        for (const n of this.state.config.trackLst.removeTracks) {
          const i = this.blockInstance.tklst.findIndex((i2) => i2.name == n);
          if (i != -1) this.blockInstance.tk_remove(i);
        }
      }
      if (this.state.config.ld?.tracks) {
        for (const t of this.state.config.ld.tracks) {
          const i = this.blockInstance.tklst.findIndex((i2) => i2.name == t.name);
          if (!t.shown && i != -1) this.blockInstance.tk_remove(i);
        }
      }
      if (this.state.config.junction && !this.state.config.junction.shown) {
        const i = this.blockInstance.tklst.findIndex(
          (t) => t.type == "j2" && t.dslabel == this.state.vocab.dslabel && !t.diffSplice && !t.sampleName
        );
        if (i != -1) this.blockInstance.tk_remove(i);
      }
      if (!this.state.config.tracks?.some((t) => t.type == "dnameth")) {
        const i = this.blockInstance.tklst.findIndex((t) => t.type == "dnameth" && t.dslabel == this.state.vocab.dslabel);
        if (i != -1) this.blockInstance.tk_remove(i);
      }
      if (this.state.config.snvindel && !this.state.config.snvindel.shown) {
        let found = true;
        while (found) {
          found = false;
          for (const [i, tk] of this.blockInstance.tklst.entries()) {
            if (tk.type == "mds3") {
              this.blockInstance.tk_remove(i);
              found = true;
              break;
            }
          }
        }
      }
      return;
    }
    this.dom.blockHolder.selectAll("*").remove();
    const arg = {
      holder: this.dom.blockHolder,
      genome: this.opts.genome,
      // genome obj
      nobox: true,
      tklst,
      debugmode: this.opts.debug,
      onAddRemoveTk: () => {
        this.interactions.maySaveTrackUpdatesToState(this.blockInstance);
      },
      filter0: this.state.filter0
    };
    if (this.state.config.blockWidth) arg.width = this.state.config.blockWidth;
    const interactions = this.interactions;
    arg.onCoordinateChange = function(rglst) {
      interactions.onCoordinateChange(rglst, this);
    };
    if (this.state.config.blockIsProteinMode) {
      if (!this.state.config.geneSearchResult.geneSymbol) throw "blockIsProteinMode=true but geneSymbol missing";
      arg.query = this.state.config.geneSearchResult.geneSymbol;
      const _2 = await import("./block.init-ZQLMGJZZ.js");
      await _2.default(arg);
      this.blockInstance = arg.__blockInstance;
      if (this.opts.header) this.opts.header.text(arg.query);
      return;
    }
    if (this.state.config.block?.rglst?.length) {
      arg.rglst = this.state.config.block.rglst;
    } else {
      if (!this.state.config.geneSearchResult.chr) throw "blockIsProteinMode=false but chr missing";
      arg.chr = this.state.config.geneSearchResult.chr;
      arg.start = this.state.config.geneSearchResult.start;
      arg.stop = this.state.config.geneSearchResult.stop;
    }
    first_genetrack_tolist(this.opts.genome, arg.tklst);
    const _ = await import("./block-6L77HXPY.js");
    this.blockInstance = new _.Block(arg);
  }
};
function furbishViewModeWithSnvindelComputeDetails(self, viewmode) {
  delete viewmode.tooltipPrintValue;
  const [g1, g2] = self.state.config.snvindel.details.groups;
  if (g1 && g2) {
    if (g1.type == "info" || g2.type == "info") {
      viewmode.label = "Value difference";
      return;
    }
    const testMethod = self.state.config.snvindel.details.groupTestMethods[self.state.config.snvindel.details.groupTestMethodsIdx];
    viewmode.label = testMethod.axisLabel || testMethod.name;
    if (testMethod.name == "Allele frequency difference") {
      viewmode.tooltipPrintValue = (m) => [{ k: "AF diff", v: m.nm_axis_value }];
    } else if (testMethod.name == "Fisher's exact test") {
      viewmode.tooltipPrintValue = (m) => [{ k: "p-value", v: m.p_value }];
    }
    return;
  }
  if (g1.type == "info") {
    const f = self.state.config.variantFilter?.terms?.find((i) => i.id == g1.infoKey);
    viewmode.label = f?.name || g1.infoKey;
    viewmode.tooltipPrintValue = (m) => [{ k: viewmode.label, v: m.info[g1.infoKey] }];
    return;
  }
  if (g1.type == "filter") {
    viewmode.label = "Allele frequency";
    viewmode.tooltipPrintValue = (m) => [{ k: "Allele frequency", v: m.nm_axis_value }];
    return;
  }
  if (g1.type == "population") {
    viewmode.label = "Allele frequency";
    viewmode.tooltipPrintValue = (m) => [{ k: "Allele frequency", v: m.nm_axis_value }];
    return;
  }
  throw "unknown type of the only group";
}
function getGbSampleTypeQuery(termdbConfig) {
  const sampleTypes = [
    ...new Set(
      ["snvindel", "cnv", "svfusion", "itd", "junction", "dnaMethylation"].flatMap(
        (type) => termdbConfig?.queries?.[type]?.sampleTypes || []
      )
    )
  ];
  return { sampleTypes };
}
function getGbSampleTypes(config, termdbConfig) {
  if (config.hideSampleTypeSelect) return;
  return getChosenSampleTypes(getGbSampleTypeQuery(termdbConfig), config.sampleTypes);
}
function locusOf(r) {
  return r && typeof r.chr == "string" && Number.isInteger(r.start) && Number.isInteger(r.stop) ? { chr: r.chr, start: r.start, stop: r.stop } : void 0;
}

// plots/gb/GB.ts
var TdbGenomeBrowser = class _TdbGenomeBrowser extends PlotBase {
  constructor(opts, api) {
    super(opts, api);
    this.components = {};
    this.configTermKeys = ["facetTw1", "facetTw2", "facetTw3"];
    this.type = _TdbGenomeBrowser.type;
    this.dom = this.getDom();
  }
  static {
    this.type = "genomeBrowser";
  }
  getDom() {
    const holder = this.opts.holder.append("div");
    if (this.opts.header) {
      this.opts.header.append("div").style("opacity", 0.6).style("padding-left", "10px").style("font-size", "0.75em").text("GENOME BROWSER");
    }
    const body = holder.append("div").style("display", "flex").style("align-items", "flex-start").style("gap", "12px");
    const controlsDiv = body.append("div").style("flex", "0 0 auto");
    const mainDiv = body.append("div").style("flex", "1 1 auto").style("min-width", 0).style("margin", "15px 0px 0px 25px");
    const errDiv = mainDiv.append("div").style("display", "none").style("margin", "10px");
    const dom = {
      tip: new Menu(),
      holder,
      errDiv,
      controls: controlsDiv.append("div"),
      // the sample type row, for every track, see View.mayRenderSampleTypes()
      sampleTypeDiv: mainDiv.append("div"),
      tabsDiv: mainDiv.append("div"),
      geneSearchDiv: mainDiv.append("div").style("margin", "20px 0px"),
      blockHolder: mainDiv.append("div")
    };
    return dom;
  }
  async init() {
    this.interactions = new Interactions(this.app, this.dom, this.id);
    await this.setControls();
  }
  async setControls() {
    const state = this.getState(this.app.getState());
    if (!state.config.trackLst) return;
    this.dom.holder.attr("class", "pp-termdb-plot-viz").style("display", "inline-block").style("min-width", "300px");
    this.components = {
      controls: await controlsInit({
        app: this.app,
        id: this.id,
        holder: this.dom.controls.style("display", "inline-block"),
        title: "Genome Browser",
        inputs: [
          {
            type: "term",
            configKey: "facetTw1",
            chartType: "genomeBrowser",
            usecase: { target: "genomeBrowser", detail: "facetTw1" },
            title: "Add column",
            label: "Add column",
            vocabApi: this.app.vocabApi,
            processConfig: (config) => {
              if (!config.facetTw1) {
                config.facetTw2 = null;
                config.facetTw3 = null;
              }
            }
          },
          {
            type: "term",
            configKey: "facetTw2",
            chartType: "genomeBrowser",
            usecase: { target: "genomeBrowser", detail: "facetTw2" },
            title: "Add column",
            label: "Add column",
            vocabApi: this.app.vocabApi,
            getDisplayStyle: (plot) => getGbConfig(plot).facetTw1 ? "table-row" : "none",
            processConfig: (config) => {
              if (!config.facetTw2) config.facetTw3 = null;
            }
          },
          {
            type: "term",
            configKey: "facetTw3",
            chartType: "genomeBrowser",
            usecase: { target: "genomeBrowser", detail: "facetTw3" },
            title: "Add column",
            label: "Add column",
            vocabApi: this.app.vocabApi,
            getDisplayStyle: (plot) => getGbConfig(plot).facetTw2 ? "table-row" : "none"
          }
        ]
      })
    };
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) throw `No plot with id='${this.id}' found`;
    const parentConfig = appState.plots.find((p) => p.id === this.parentId);
    const termfilter = getCombinedTermFilter(appState, config.filter || parentConfig?.filter);
    return {
      config,
      filter: getNormalRoot(termfilter.filter),
      filter0: termfilter.filter0,
      vocab: appState.vocab,
      // the sample types every track reads, chosen in the sample type row, see View.mayRenderSampleTypes()
      sampleTypes: getGbSampleTypes(config, this.app.vocabApi.termdbConfig)
    };
  }
  async main() {
    this.dom.holder.style("opacity", 0.5).style("pointer-events", "none");
    this.dom.errDiv.style("display", "none");
    const state = this.getState(this.app.getState());
    if (state.config.chartType != this.type) return;
    const opts = this.getOpts();
    const mergedTkFilter = state.filter && state.config.snvindel?.filter ? filterJoin([state.filter, state.config.snvindel.filter]) : state.filter || state.config.snvindel?.filter || null;
    const filterSig = JSON.stringify({
      filter: mergedTkFilter || null,
      filter0: state.filter0 || null,
      // a change of sample types rebuilds every track, as a change of filter does
      sampleTypes: state.sampleTypes || null
    });
    if (this._prevFilterSig && this._prevFilterSig !== filterSig && this.blockInstance) {
      this.dom.blockHolder.selectAll("*").remove();
      this.blockInstance = null;
    }
    this._prevFilterSig = filterSig;
    try {
      const model = new Model(state, this.app);
      const [data, facetData] = await Promise.all([model.preComputeData(), this.getFacetData(state)]);
      this.interactions.setFacetData(facetData);
      const view = new View(state, this.blockInstance, data, this.dom, opts, this.interactions, facetData);
      await view.main();
      this.blockInstance = view.blockInstance;
    } catch (e) {
      this.dom.errDiv.style("display", "block");
      sayerror(this.dom.errDiv, "Error: " + (e.message || e));
      if (e.stack) console.log(e.stack);
    }
    this.dom.holder.style("opacity", 1).style("pointer-events", "auto");
  }
  async getFacetData(state) {
    if (!state.config.trackLst?.facets?.length) return [];
    return fetchFacetData(this.app.vocabApi, state.config.trackLst.facets, {
      filter: state.filter,
      sampleTypes: state.sampleTypes,
      twLst: getFacetTwLst(state.config)
    });
  }
  // get options for view instance
  getOpts() {
    const opts = {
      app: this.app,
      genome: this.app.opts.genome,
      vocabApi: this.app.vocabApi,
      debug: this.app.opts.debug,
      plotDiv: this.opts.plotDiv,
      header: this.opts.header,
      allow2selectSamples: this.opts.allow2selectSamples
    };
    return opts;
  }
};
var genomeBrowserInit = getCompInit(TdbGenomeBrowser);
var componentInit = genomeBrowserInit;
async function getPlotConfig(opts, app, activeCohort) {
  try {
    const c = await getDefaultConfig(app.vocabApi, opts, activeCohort);
    return c;
  } catch (e) {
    throw `${e} [genomeBrowser getPlotConfig()]`;
  }
}
async function getDefaultConfig(vocabApi, override, activeCohort) {
  const config = Object.assign(
    // clone for modifying
    structuredClone({
      snvindel: vocabApi.termdbConfig.queries.snvindel,
      junction: vocabApi.termdbConfig.queries.junction,
      trackLst: vocabApi.termdbConfig.queries.trackLst,
      ld: vocabApi.termdbConfig.queries.ld
    }),
    override || {}
  );
  sanitizeTrackLstConfig(config);
  computeBlockModeFlag(config, vocabApi);
  if (config.snvindel) {
    if (!config.variantFilter) {
      const vf = await vocabApi.get_variantFilter();
      if (vf?.filter) {
        config.variantFilter = vf;
      }
    }
    if (config.snvindel.details) {
      mayUpdateGroupTestMethodsIdx({ config }, config.snvindel.details);
      const gf = config.snvindel.details.groups.find((i) => i.type == "filter");
      if (gf?.filterByCohort) {
        if (!Number.isInteger(activeCohort)) throw "filterByCohort but activeCohort not integer";
        gf.filter = gf.filterByCohort[vocabApi.termdbConfig.selectCohort.values[activeCohort].keys.join(",")];
        if (!gf.filter) throw "unknown filter by current cohort name";
        delete gf.filterByCohort;
      }
    }
    if (typeof config.snvindel.shown != "boolean") {
      if (config.trackLst) {
        config.snvindel.shown = false;
      } else {
        config.snvindel.shown = true;
      }
    }
  } else if (vocabApi.termdbConfig.queries.svfusion) {
    config.svfusion = Object.assign(structuredClone(vocabApi.termdbConfig.queries.svfusion), config.svfusion || {});
    if (typeof config.svfusion.shown != "boolean") config.svfusion.shown = true;
  }
  if (config.junction && typeof config.junction.shown != "boolean") config.junction.shown = true;
  if (config.junction && !config.junction.groupRegion) {
    const r = locusOf(config.geneSearchResult);
    if (r) config.junction.groupRegion = r;
  }
  if (config.trackLst) {
    if (!config.trackLst.facets) throw "trackLst.facets[] missing";
    if (!config.trackLst.activeTracks) config.trackLst.activeTracks = [];
    const facetTwLst = [config.facetTw1, config.facetTw2, config.facetTw3].some(Boolean) ? [config.facetTw1, config.facetTw2, config.facetTw3] : config.trackLst.facetTwLst || [];
    for (const [i, tw] of facetTwLst.slice(0, 3).entries()) {
      if (!tw) continue;
      const key = `facetTw${i + 1}`;
      config[key] = await fillTermWrapper(tw, vocabApi);
    }
    delete config.trackLst.facetTwLst;
    config.settings = config.settings || {};
    config.settings.controls = config.settings.controls || {};
  }
  return config;
}
function getGbConfig(plotOrState) {
  return plotOrState?.config || plotOrState || {};
}
function getFacetTwLst(config) {
  const facetTwLst = [];
  for (const tw of [config.facetTw1, config.facetTw2, config.facetTw3]) {
    if (!tw) break;
    facetTwLst.push(tw);
  }
  return facetTwLst;
}
function computeBlockModeFlag(config, vocabApi) {
  if (typeof config.blockIsProteinMode == "boolean") {
    return;
  }
  switch (vocabApi.termdbConfig.queries.gbRestrictMode) {
    case void 0:
      if (config.geneSearchResult?.geneSymbol) {
        config.blockIsProteinMode = true;
      } else {
        config.blockIsProteinMode = false;
      }
      break;
    case "protein":
      config.blockIsProteinMode = true;
      break;
    case "genomic":
      config.blockIsProteinMode = false;
      break;
    default:
      throw "unknown gbRestrictMode";
  }
}
function makeChartBtnMenu(_holder, chartsInstance) {
  const chart = { config: { chartType: "genomeBrowser" } };
  chartsInstance.prepPlot(chart);
}
export {
  componentInit,
  computeBlockModeFlag,
  genomeBrowserInit,
  getFacetTwLst,
  getPlotConfig,
  makeChartBtnMenu
};
//# sourceMappingURL=GB-JJZF2M4G.js.map
