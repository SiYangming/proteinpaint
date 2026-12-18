import {
  MIN_PROMPT_LENGTH_FOR_GENE_SEARCH,
  withinLength
} from "./chunk-B5K5GHS3.js";
import {
  addActionButton
} from "./chunk-G63UIYRV.js";
import {
  escapeHtml
} from "./chunk-MYV2MMQH.js";
import {
  TermTypes,
  dtcnv,
  dtfusionrna,
  dtsnvindel,
  dtsv
} from "./chunk-IOMSXWGE.js";
import "./chunk-HYACCC2S.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// mass/search/handlers/genes.ts
var VARIANT_TYPES = [
  { key: "snvindel", label: "SNV/indel", dts: [dtsnvindel] },
  { key: "cnv", label: "CNV", dts: [dtcnv] },
  { key: "svfusion", label: "SV/fusion", dts: [dtsv, dtfusionrna] }
];
var PLOT_TYPES = [
  {
    id: "summary",
    label: "Summary",
    enabled: () => true,
    launch: (h, d, tw, button, opts) => opts?.menu ? h.openSummaryMenu(d, tw, button) : d.launcher.launchPlot({ chartType: "summary", term: tw })
  },
  {
    id: "survival",
    label: "Survival",
    enabled: (flags) => flags.hasSurvival,
    launch: (h, d, tw, button) => h.launchSurvivalWithTerm2(d, tw, button)
  }
];
var TERM_TYPES = [
  {
    id: "geneExpression",
    testidKey: "exp",
    label: () => "Gene Expression",
    available: (row) => Boolean(row.dataTypes?.geneExpression),
    enabled: () => true,
    withTerm: (_h, _d, row, onTerm) => onTerm({ term: { gene: row.gene, name: row.name, type: "geneExpression" } })
  },
  {
    id: "geneVariant",
    testidKey: "variant",
    label: variantCategoryLabel,
    available: (row) => presentVariantTypes(row).length > 0,
    // the variant term is a geneVariant term, which the dataset must allow
    enabled: (flags) => flags.hasGeneVariant,
    summaryMenu: true,
    withTerm: async (h, d, row, onTerm) => onTerm(await h.getGeneVariantTw(d, row.gene, variantDtCandidates(row))),
    extraActions: [
      {
        id: "geneVariant-protein",
        label: "Protein view",
        testid: (gene) => `sjpp-mass-search-gene-protein-${gene}`,
        enabled: (flags) => !flags.gbRestrictMode || flags.gbRestrictMode == "protein",
        available: (row) => presentVariantTypes(row).length > 0,
        run: (_h, d, row) => d.launcher.launchGenomeBrowserView("protein", { gene: row.gene })
      },
      {
        id: "geneVariant-genomic",
        label: "Genome view",
        testid: (gene) => `sjpp-mass-search-gene-genomic-${gene}`,
        enabled: (flags) => !flags.gbRestrictMode || flags.gbRestrictMode == "genomic",
        // a genomic view needs the gene's locus; hide the button when the server could not resolve it
        available: (row) => presentVariantTypes(row).length > 0 && Boolean(row.coord),
        run: (_h, d, row) => d.launcher.launchGenomeBrowserView("genomic", { coord: row.coord })
      }
    ]
  },
  {
    id: "spliceJunction",
    testidKey: "junction",
    label: () => "Splice junction",
    available: (row) => Boolean(row.dataTypes?.junction),
    // no plot of a junction term from here: only the genome browser's junction track
    enabled: () => false,
    withTerm: async () => {
      throw new Error("splice junctions have no gene term");
    },
    extraActions: [
      {
        id: "spliceJunction-genomic",
        label: "Splice junctions",
        testid: (gene) => `sjpp-mass-search-gene-junction-${gene}`,
        // a region view: it needs the gene's locus, and is not offered by a protein-only browser
        enabled: (flags) => flags.hasJunction && flags.gbRestrictMode != "protein",
        available: (row) => Boolean(row.dataTypes?.junction) && Boolean(row.coord),
        run: (_h, d, row) => d.launcher.launchJunctionView(row.coord)
      }
    ]
  },
  {
    id: "dnaMethylation",
    testidKey: "methylation",
    label: () => "DNA methylation",
    available: (row) => Boolean(row.dataTypes?.dnaMethylation),
    enabled: () => true,
    withTerm: (h, d, row, onTerm, button) => h.pickMethylationTerm(d, row.gene, row.coord, (term) => onTerm({ term }), button)
  }
];
var SearchResultHandler = class {
  constructor() {
    this.key = "genes";
    this.heading = "Genes";
    this.noun = "gene";
    this.label = "Genes";
    this.flags = { hasSurvival: false, hasGeneVariant: false, hasJunction: false };
    /** one entry per term type: the plot buttons and extra buttons this dataset allows. Term types left with
     * none are dropped. */
    this.categories = [];
  }
  init({ termdbConfig }) {
    this.flags = getDatasetFlags(termdbConfig);
    this.categories = TERM_TYPES.map((termType) => ({
      termType,
      plots: termType.enabled(this.flags) ? PLOT_TYPES.filter((p) => p.enabled(this.flags)) : [],
      extras: (termType.extraActions || []).filter((a) => a.enabled(this.flags))
    })).filter((c) => c.plots.length || c.extras.length);
  }
  /** Typing: from the gene minimum length up to the max; Enter ignores the length gates. */
  includeInSearch({ prompt, enter }) {
    return enter || withinLength(prompt, MIN_PROMPT_LENGTH_FOR_GENE_SEARCH);
  }
  /** One row per gene. Genes with no available action and repeated genes are skipped. A gene whose name
   * also appears among the dictionary rows is skipped too: the dictionary row is the more specific match. */
  buildRows(data, earlier = {}) {
    const dictionaryNames = new Set((earlier.dictionaryTerms || []).map((r) => String(r.name).toUpperCase()));
    const rows = /* @__PURE__ */ new Map();
    for (const g of Array.isArray(data.genes) ? data.genes : []) {
      const gene = g?.gene;
      if (!gene || dictionaryNames.has(gene.toUpperCase())) continue;
      const row = { name: gene, gene, dataTypes: g.dataTypes, coord: g.coord || null };
      if (!this.categoriesFor(row).length) continue;
      rows.set(gene.toUpperCase(), row);
    }
    return [...rows.values()];
  }
  /** compare the server's total against what it returned, not what survived client-side filtering */
  countReturned(data) {
    return Array.isArray(data.genes) ? data.genes.length : 0;
  }
  /** The rows to show for one gene: the dataset-enabled buttons of each term type this gene has, plot buttons
   * first. Each plot button chains the term type's term into the plot. Empty rows are omitted. */
  categoriesFor(row) {
    return this.categories.filter((c) => c.termType.available(row)).map(({ termType, plots, extras }) => {
      const plotActions = plots.map((plot) => ({
        id: `${termType.id}-${plot.id}`,
        label: plot.label,
        testid: (gene) => `sjpp-mass-search-gene-${termType.testidKey}-${plot.id == "summary" ? "" : plot.id + "-"}${gene}`,
        available: () => true,
        run: (h, d, r, button) => termType.withTerm(h, d, r, (tw) => plot.launch(h, d, tw, button, { menu: termType.summaryMenu }), button)
      }));
      return {
        category: termType,
        label: termType.label(row),
        actions: [...plotActions, ...extras].filter((a) => a.available(row))
      };
    }).filter((c) => c.actions.length);
  }
  renderRow(tr, row, deps) {
    tr.append("td").text(row.name).style("padding", "5px 10px").style("cursor", "pointer").attr("class", "sja_menuoption").attr("data-testid", `sjpp-mass-search-gene-select-${row.gene}`).on("click", () => {
      deps.popup.inputNode.value = "";
      deps.popup.hide();
      deps.addBubble({ msg: escapeHtml(row.name) + " (gene)", me: 1 });
      this.renderCategories(deps.addBubble({ msg: "" }), row, deps);
    });
  }
  /** One line per category: a bold label, then its action buttons. */
  renderCategories(holder, row, deps) {
    for (const { label, actions } of this.categoriesFor(row)) {
      const line = holder.append("div").style("margin", "4px 0");
      line.append("span").style("font-weight", "bold").style("margin-right", "8px").text(label + ":");
      for (const action of actions) {
        addActionButton(line, deps, {
          label: action.label,
          testid: action.testid(row.gene),
          onClick: (button) => action.run(this, deps, row, button)
        });
      }
    }
  }
  /** The term wrapper of one gene's variants, restricted to one variant data type. dtCandidates are tried in
   * order (svfusion has two dts) until a matching predefined groupset is found, since fillTermWrapper throws
   * when the dataset lacks a groupset for a given dt. */
  async getGeneVariantTw(deps, gene, dtCandidates) {
    const { fillTermWrapper } = await import("./termsetting-OJ5GTYKJ.js");
    let tw;
    let lastErr;
    for (const dt of dtCandidates) {
      const candidate = {
        term: {
          id: gene,
          name: gene,
          genes: [{ kind: "gene", id: gene, gene, name: gene, type: "geneVariant" }],
          type: "geneVariant"
        },
        q: { type: "predefined-groupset", dtLst: [dt] }
      };
      try {
        await fillTermWrapper(candidate, deps.app.vocabApi);
        tw = candidate;
        break;
      } catch (e) {
        lastErr = e;
      }
    }
    if (!tw) throw lastErr;
    return tw;
  }
  /** DNA methylation: show a genome browser at the gene's default coordinates inline in the popup with a
   * "Submit Region" button; on submit, `onTerm` gets the region-based dnaMethylation term. */
  async pickMethylationTerm(deps, gene, coord, onTerm, button) {
    if (!coord) throw new Error(`Could not resolve coordinates for gene "${gene}"`);
    const { embedRegionPicker, makeMethylationRegionTerm } = await import("./dnaMethylation-TPVAFLYP.js");
    const { mayRenderSampleTypeRow } = await import("./dom-YXYINHHE.js");
    const { vocabApi } = deps.app;
    const holder = deps.popup.openPicker(gene, button);
    const sampleTypeSelect = mayRenderSampleTypeRow(
      holder.append("div"),
      vocabApi.termdbConfig?.queries.dnaMethylation,
      vocabApi.termdbConfig
    );
    await embedRegionPicker({
      holder: holder.append("div"),
      genomeObj: deps.app.opts.genome,
      chr: coord.chr,
      start: coord.start,
      stop: coord.stop,
      onSubmit: async (region) => {
        const term = makeMethylationRegionTerm(sampleTypeSelect, vocabApi, region);
        if (term) await onTerm(term);
      }
    });
  }
  /** Summary menu under the clicked button: "Summarize this gene" launches the summary of the gene's term;
   * "Compare with another variable" opens the termdb tree and, once a term is picked, launches the summary with
   * that term as term1 and the gene's term as term2 (the overlay). */
  async openSummaryMenu(deps, geneTw, button) {
    const holder = deps.popup.openPicker(void 0, button).style("margin", "0px");
    const option = (label, testid, onClick) => holder.append("div").attr("class", "sja_menuoption").attr("data-testid", testid).style("cursor", "pointer").text(label).on("click", () => onClick().catch((e) => deps.popup.showError(e, button)));
    option(
      "Summarize this gene",
      "sjpp-mass-search-summary-gene",
      () => deps.launcher.launchPlot({ chartType: "summary", term: geneTw })
    );
    option(
      "Compare with another variable",
      "sjpp-mass-search-summary-compare",
      () => this.launchSummaryWithTerm2(deps, geneTw, button)
    );
  }
  /** Summary with `term2` (the gene's term) as the overlay. The user picks term1 in the termdb tree, which opens
   * under the clicked `button` (same pattern as launchSurvivalWithTerm2). */
  async launchSummaryWithTerm2(deps, term2, button) {
    const { app, popup } = deps;
    popup.tip.clear();
    popup.tip.showunder(button || popup.inputNode);
    const termdb = await import("./app-F6PQ6KYQ.js");
    termdb.appInit({
      vocabApi: app.vocabApi,
      holder: popup.tip.d.append("div"),
      state: {
        activeCohort: app.getState().activeCohort,
        nav: { header_mode: "search_only" },
        tree: { usecase: { target: "barchart", detail: "term" } }
      },
      tree: {
        click_term: (term) => {
          popup.tip.hide();
          deps.launcher.launchPlot(summaryWithTerm2Config(term, term2));
        }
      }
    });
  }
  /** The dataset's only survival term for the active cohort, or undefined when it has none or several
   * (termdbConfig.loneTermByType, computed by the server; the same lookup the cox regression uses). */
  async getLoneSurvivalTerm(deps) {
    const { getLoneTermByType } = await import("./Regression-FBXPA256.js");
    const { termdbConfig, activeCohort } = deps.app.getState();
    return getLoneTermByType(termdbConfig, activeCohort)?.survival;
  }
  /** Survival plot with `term2` (the gene's term, from the row's term type) as the overlay. If the dataset has
   * just one survival term, the plot is dispatched with it as term. Otherwise the user first picks the outcome:
   * the termdb tree opens under the clicked `button`, since survival's getPlotConfig() requires config.term to
   * already be a resolved term wrapper (mirrors charts.ts's showTree_select1term). */
  async launchSurvivalWithTerm2(deps, term2, button) {
    const lone = await this.getLoneSurvivalTerm(deps);
    if (lone) {
      await deps.launcher.launchPlot({
        chartType: "survival",
        term: { term: structuredClone(lone) },
        term2
      });
      return;
    }
    const { app, popup } = deps;
    popup.tip.clear();
    popup.tip.showunder(button || popup.inputNode);
    const action = { type: "plot_create", config: { chartType: "survival", term2 } };
    const termdb = await import("./app-F6PQ6KYQ.js");
    termdb.appInit({
      vocabApi: app.vocabApi,
      holder: popup.tip.d.append("div"),
      state: { nav: { header_mode: "search_only" }, tree: { usecase: { target: "survival", detail: "term" } } },
      tree: {
        click_term: (term) => {
          action.config.term = term.term ? term : { term };
          popup.tip.hide();
          app.dispatch(action);
        }
      }
    });
  }
};
function includeResult(termdbConfig) {
  const allowed = termdbConfig?.allowedTermTypes || [];
  const q = termdbConfig?.queries || {};
  return allowed.includes(TermTypes.GENE_EXPRESSION) || allowed.includes(TermTypes.DNA_METHYLATION) || Boolean(q.snvindel || q.cnv || q.svfusion) || Boolean(q.junction && q.gbRestrictMode != "protein");
}
function getDatasetFlags(termdbConfig) {
  const allowed = termdbConfig?.allowedTermTypes || [];
  const restrict = termdbConfig?.queries?.gbRestrictMode;
  const gbRestrictMode = restrict == "protein" || restrict == "genomic" ? restrict : void 0;
  return {
    hasSurvival: allowed.includes(TermTypes.SURVIVAL),
    hasGeneVariant: allowed.includes(TermTypes.GENE_VARIANT),
    hasJunction: Boolean(termdbConfig?.queries?.junction),
    gbRestrictMode
  };
}
function summaryWithTerm2Config(picked, term2) {
  return { chartType: "summary", term: picked.term ? picked : { term: picked }, term2 };
}
function variantCategoryLabel(row) {
  return presentVariantTypes(row).map((v) => v.label).join("/");
}
function variantDtCandidates(row) {
  return presentVariantTypes(row).flatMap((v) => [...v.dts]);
}
function presentVariantTypes(row) {
  return VARIANT_TYPES.filter((v) => row.dataTypes?.[v.key]);
}
export {
  SearchResultHandler,
  getDatasetFlags,
  includeResult,
  summaryWithTerm2Config,
  variantCategoryLabel,
  variantDtCandidates
};
//# sourceMappingURL=genes-FG46R445.js.map
