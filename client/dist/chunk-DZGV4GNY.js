import {
  recoverInit
} from "./chunk-QAGPLMCW.js";
import {
  getSavedStateRefusal,
  markSavedState,
  parentCorsMessage
} from "./chunk-TYJ34BWG.js";
import {
  chartsInit,
  filterRxCompInit,
  getFilterItemByTag,
  groupsInit,
  renderTable,
  require_debounce,
  sayerror,
  table2col,
  to_textfile
} from "./chunk-WUBUTTA3.js";
import {
  importPlot
} from "./chunk-QDZDBASA.js";
import {
  Menu
} from "./chunk-OTH5U3FT.js";
import {
  icons
} from "./chunk-XVFXIYTF.js";
import {
  dofetch3
} from "./chunk-Q5FTV2XM.js";
import {
  trimGvTermsForSave
} from "./chunk-X342RRJA.js";
import {
  getCompInit,
  multiInit
} from "./chunk-ASEZQPPW.js";
import {
  select_default
} from "./chunk-I6Y4O3RR.js";
import {
  __glob,
  __toESM
} from "./chunk-HS5PO5ZQ.js";

// mass/about.ts
var cohortTableActiveColor = "yellow";
var MassAbout = class _MassAbout {
  constructor(opts) {
    /** true while a tutorial runs, so that a second one does not start over it */
    this.runningTutorial = false;
    /** aborted by destroy(), so that a running tour ends and removes what it drew */
    this.tutorialAbort = new AbortController();
    this.initCohort = (appState) => {
      if (this.selectCohort == null) return;
      if (!this.selectCohort.values) return;
      const instanceNum2 = this.instanceNum;
      const activeCohort = appState.activeCohort;
      const app = this.app;
      this.dom.cohortOpts.append("table").attr("data-testid", "sjpp-about-cohort-options-table").selectAll("tr").data(this.selectCohort.values).enter().append("tr").each(function(d, i, nodes) {
        const tr = select_default(nodes[i]);
        const td0 = tr.append("td");
        const radioName = "sja-termdb-cohort-" + instanceNum2;
        const radioId = radioName + "-" + i;
        td0.append("input").style("scale", "1.2").attr("type", "radio").attr("name", radioName).attr("id", radioId).attr("value", i).property("checked", i === activeCohort).style("margin-right", "5px").style("margin-left", "0px").on("click", async (event) => {
          const state = app.getState();
          const clearOnChange = state.termdbConfig.selectCohort.clearOnChange;
          if (clearOnChange) {
            const subactions = [];
            const toBeCleared = [];
            const plots = state.plots;
            const filter = state.termfilter.filter.lst.find((f) => f.tag == "filterUiRoot")?.lst;
            const groups = state.groups;
            if (clearOnChange.plots && plots?.length) toBeCleared.push("plots");
            for (const plot of plots) {
              subactions.push({
                type: "plot_delete",
                id: plot.id
              });
            }
            if (clearOnChange.filter && filter?.length) toBeCleared.push("filters");
            subactions.push({
              type: "filter_replace",
              filter: {
                type: "tvslst",
                in: true,
                join: "",
                tag: "filterUiRoot",
                lst: []
              }
            });
            if (clearOnChange.groups && groups?.length) {
              toBeCleared.push("groups");
              for (const group of groups) {
                subactions.push({
                  type: "delete_group",
                  name: group.name
                });
              }
              for (const term of state.customTerms) {
                subactions.push({
                  type: "delete_customTerm",
                  name: term.name
                });
              }
            }
            subactions.push({ type: "cohort_set", activeCohort: i });
            if (toBeCleared.length) {
              const confirm = window.confirm(
                `Changing the cohort will clear all ${joinByComma(
                  toBeCleared
                )}. To proceed, click "OK". To save the session, click "Cancel" and then click the "Session" button at the top of the page.`
              );
              if (!confirm) {
                event.preventDefault();
                return;
              }
            }
            app.dispatch({
              type: "app_refresh",
              subactions
            });
          } else app.dispatch({ type: "cohort_set", activeCohort: i });
        });
        td0.append("label").style("font-size", "1.4em").attr("for", radioId).attr("colspan", 2).style("cursor", "pointer").html((d2) => d2.label);
        tr.selectAll("td").style("max-width", "600px").style("padding-bottom", "10px").style("padding-right", "20px").style("vertical-align", "top");
      });
      this.dom.cohortTable = this.subheader.append("div").attr("data-testid", "sjpp-about-cohort-table").style("margin-left", "12px");
      if (this.selectCohort.asterisk) {
        this.dom.cohortAsterisk = this.subheader.append("div").attr("data-testid", "sjpp-about-cohort-asterisk").style("margin", "10px").style("font-size", ".8em").text(this.selectCohort.asterisk);
      }
    };
    this.renderCohortsTable = async () => {
      if (!this.dom.cohortTable) return;
      this.dom.cohortTable.selectAll("*").remove();
      const columns = [{ label: "Feature" }];
      const rows = [];
      const result = await this.app.vocabApi.getCohortsData();
      if ("error" in result) throw result.error;
      if (this.selectCohort?.values) {
        const values = this.selectCohort.values;
        result.cohorts.sort((a, b) => {
          const aIndex = values.findIndex((v) => v.keys.toString() == a.cohort);
          const bIndex = values.findIndex((v) => v.keys.toString() == b.cohort);
          if (aIndex < bIndex) return -1;
          if (aIndex > bIndex) return 1;
          return 0;
        });
      }
      if (!result.cfeatures.length) return;
      for (const feature of result.features) rows.push([{ value: feature.name }]);
      for (const cohort of result.cohorts) {
        if (cohort.subcohorts?.length) continue;
        columns.push({ label: cohort.name });
        for (const [i, feature] of result.features.entries()) {
          const cf = result.cfeatures.find((cf2) => cf2.idfeature === feature.idfeature && cf2.cohort === cohort.cohort);
          if (cf) rows[i].push({ value: cf.value });
        }
      }
      renderTable({
        rows,
        columns,
        div: this.dom.cohortTable,
        showLines: false,
        maxHeight: "60vh",
        header: { style: { "font-size": "1.2em", "font-weight": "bold" } }
      });
      this.dom.cohortTable.select("table").style("border-collapse", "collapse");
      this.dom.cohortTable.selectAll(`tbody > tr > td`).style("background-color", "transparent").style("padding", "6px");
      const state = this.app.getState();
      const selectCohort = state.termdbConfig.selectCohort;
      const activeCohort = state.activeCohort;
      const keys = selectCohort.values[activeCohort].keys;
      let selector = `tbody > tr > td:nth-child(${activeCohort + 2})`;
      const combined = keys.length > 1;
      if (combined) {
        selector = "";
        for (const key of keys) {
          const i = result.cohorts.map((c) => c.cohort).indexOf(key);
          if (selector !== "") selector += ",";
          selector += `tbody > tr > td:nth-child(${i + 2})`;
        }
      }
      const activeColumns = this.dom.cohortTable.selectAll(selector);
      const color = state.termdbConfig.massNav?.activeColor || cohortTableActiveColor;
      activeColumns.style("background-color", color);
    };
    this.initCustomHtml = () => {
      if (this.selectCohort != null) return;
      if (!this.aboutOverrides?.html) return;
      this.subheader.append("div").attr("data-testid", "sjpp-custom-about-content").style("padding", "10px").html(this.aboutOverrides.html);
    };
    // render the world map (from termdbConfig.geomap) directly on the landing tab when the dataset opts in.
    // the renderer (and its ~170KB world.json basemap) is dynamically imported so it never loads for
    // datasets that don't enable the map.
    this.initGeomap = async (appState) => {
      if (!this.aboutOverrides?.showGeomap) return;
      const geomap = appState.termdbConfig?.geomap;
      if (!geomap?.sites?.length) return;
      const holder = this.subheader.append("div").attr("data-testid", "sjpp-about-geomap").style("padding", "10px");
      const { renderGeomap } = await import("./render-KEE4QWBJ.js");
      renderGeomap(holder, geomap);
    };
    // render the sunburst of the dataset's default rings when the dataset opts in. like the geomap,
    // its module is dynamically imported so it only loads for datasets that show it; main() draws it
    this.initSunburst = (appState) => {
      if (!this.aboutOverrides?.showSunburst) return;
      if (!appState.termdbConfig?.sunburst?.twLst?.length) return;
      const s = this.aboutOverrides.showSunburst;
      const placed = typeof s == "object" ? this.getSectionHolder(s.holderSelector, "showSunburst") : void 0;
      const section = (placed || this.subheader.append("div")).style("padding", "10px");
      if (typeof s == "object") this.sectionHeading(section, s.title, s.description);
      const holder = section.append("div").style("display", "flex").style("justify-content", "center").style("margin-bottom", "32px");
      const onOpen = () => this.launchActiveItem({ plot: { chartType: "sunburst" } }, holder.node());
      this.sunburst = import("./aboutSunburst-2ZWZPPYD.js").then((_) => new _.AboutSunburst(holder, this.app, onOpen)).catch((e) => {
        holder.append("div").attr("class", "sja_errorbar").text(e?.message || String(e));
        console.error(e);
      });
    };
    // the element of the custom html that a section's holderSelector (a css selector from the dataset)
    // selects; undefined without one, or when it selects nothing, and then the section follows the content above
    this.getSectionHolder = (selector, section) => {
      if (!selector) return;
      let el;
      try {
        el = this.subheader.select(selector);
      } catch (_) {
      }
      if (el && !el.empty()) return el;
      console.error(`about tab: ${section}.holderSelector '${selector}' selects no element of the html; shown at the end`);
    };
    // a section's centered heading and text, from the dataset; nothing if neither is given
    this.sectionHeading = (holder, title, description, align = "center") => {
      if (!title && !description) return;
      const div = holder.append("div").style("text-align", align).style("margin", "24px 0 12px 0");
      if (title)
        div.append("div").attr("data-testid", "sjpp-about-section-title").style("font-size", "1.4em").style("font-weight", "600").style("color", "#243b53").html(title);
      if (description)
        div.append("div").style("margin-top", "6px").style("font-size", ".95em").style("color", "#4b5563").html(description);
    };
    this.initActiveItems = () => {
      if (!this.aboutOverrides?.activeItems) return;
      const placed = this.getSectionHolder(this.aboutOverrides.activeItems.holderSelector, "activeItems");
      const holder = placed || this.subheader;
      const { title, description } = this.aboutOverrides.activeItems;
      this.sectionHeading(holder, title, description);
      if (this.aboutOverrides.activeItems.layout == "cards") {
        this.initActiveItemCards(holder);
        return;
      }
      const div = holder.append("div").attr("data-testid", "sjpp-custom-about-activeItems").style("padding", placed ? "0px 0px 10px 0px" : "0px 0px 10px 20px");
      for (const item of this.aboutOverrides.activeItems.items) {
        const btn = div.append("div").style("display", "inline-block").style("margin", "5px").attr("class", "sja_menuoption").attr("data-testid", "sjpp-custom-active-item-btn").html(item.title);
        this.makeActivatable(btn, () => this.launchActiveItem(item, btn.node()));
      }
    };
    // render activeItems as large square tiles (homepage style) that lift on hover
    this.initActiveItemCards = (parent) => {
      this.renderCards(parent, {
        holderTestId: "sjpp-custom-about-activeItems",
        cardTestId: "sjpp-custom-active-item-card",
        items: this.aboutOverrides.activeItems.items,
        onActivate: (item, card) => this.launchActiveItem(item, card)
      });
    };
    // render items as large square tiles (homepage style) that lift on hover. an item has a title, and optionally
    // an icon and a subtitle. the size of the tiles follows the css variables of .sjpp-about-card
    this.renderCards = (parent, o) => {
      const holder = parent.append("div").attr("data-testid", o.holderTestId).style("display", "flex").style("flex-wrap", "wrap").style("justify-content", o.align == "left" ? "flex-start" : "center").style("gap", "24px").style("padding", o.align == "left" ? "20px 20px 30px 0" : "20px 20px 30px 20px");
      for (const item of o.items) {
        const card = holder.append("div").attr("class", "sjpp-about-card").attr("data-testid", o.cardTestId);
        if (item.icon) card.append("div").attr("class", "sjpp-about-card-icon").html(item.icon);
        card.append("div").attr("class", "sjpp-about-card-title").html(item.title);
        card.append("div").attr("class", "sjpp-about-card-subtitle").text(item.subtitle || "");
        this.makeActivatable(card, () => o.onActivate(item, card.node()));
      }
      return holder;
    };
    // a section of cards that each start a guided tour. a tour that is not valid is left out and reported
    // to the console, so that the dataset developer can fix it, and the others still show
    this.initTutorials = () => {
      const config = this.aboutOverrides?.tutorials;
      const tutorials = config?.items;
      if (!config || !tutorials?.length) return;
      const section = this.subheader.append("div").attr("data-testid", "sjpp-about-tutorials");
      section.style("margin-left", "10px");
      this.sectionHeading(section, config.title, config.description, "left");
      this.renderCards(section, {
        align: "left",
        holderTestId: "sjpp-about-tutorial-cards",
        cardTestId: "sjpp-about-tutorial-card",
        items: tutorials,
        onActivate: (tutorial) => this.launchTutorial(tutorial)
      });
      this.dom.tutorialMsg = section.append("div").attr("data-testid", "sjpp-about-tutorial-msg");
    };
    // starts a tour, one at a time. the code of the tour, and of the library that draws it, loads on the first start
    this.launchTutorial = async (tutorial) => {
      if (this.runningTutorial || this.tutorialAbort.signal.aborted) return;
      this.runningTutorial = true;
      const msg = this.dom.tutorialMsg;
      msg.selectAll("*").remove();
      try {
        const { runTutorial } = await import("./runTutorial-N2ROY7BY.js");
        const result = await runTutorial(tutorial, { app: this.app, signal: this.tutorialAbort.signal });
        if (result.status == "error") {
          sayerror(msg, `The tutorial stopped at step ${result.stepIndex + 1}: ${result.message}`);
        }
      } catch (e) {
        console.error(e);
        sayerror(msg, `The tutorial could not start: ${e?.message || e}`);
      } finally {
        this.runningTutorial = false;
      }
    };
    // make a non-native clickable element (a styled <div>) operable like a button:
    this.makeActivatable = (sel, onActivate) => {
      sel.attr("role", "button").attr("tabindex", 0).on("click", () => onActivate()).on("keydown", (event) => {
        if (event.key == "Enter" || event.key == " ") {
          event.preventDefault();
          onActivate();
        }
      });
    };
    // launch behavior shared by button and card layouts
    this.launchActiveItem = async (item, anchorEl) => {
      if (item.menu) {
        this.openItemMenu(item.menu, anchorEl);
        return;
      }
      if (item.openChartMenu) {
        await this.openChartMenu(item.openChartMenu, anchorEl);
        return;
      }
      if (!item.plot) {
        console.error("about activeItem has neither .plot nor .openChartMenu", item);
        return;
      }
      await this.app.dispatch({
        type: "tab_set",
        activeTab: 1
      });
      this.app.dispatch({
        type: "plot_create",
        id: getId(),
        config: structuredClone(item.plot)
      });
    };
    // menu of launch items in labelled groups, anchored to the tile. An entry with its own
    // chart menu (e.g. a gene search) replaces this menu's content in place; other entries
    // hide the menu and launch their plot.
    this.openItemMenu = (groups, anchorEl) => {
      const menu = this.chartMenu || (this.chartMenu = new Menu({ padding: "0px" }));
      menu.clear();
      const holder = menu.d.append("div").style("padding", "6px 0").style("min-width", "260px");
      for (const group of groups) {
        if (group.label) {
          holder.append("div").style("padding", "6px 14px 2px").style("font-size", "0.75em").style("font-weight", "bold").style("letter-spacing", "0.05em").style("text-transform", "uppercase").style("color", "#777").text(group.label);
        }
        for (const entry of group.items || []) {
          const row = holder.append("div").attr("class", "sja_menuoption").style("padding", "6px 14px");
          row.append("div").style("font-weight", "600").html(entry.title);
          if (entry.subtitle) row.append("div").style("font-size", "0.8em").style("color", "#666").text(entry.subtitle);
          this.makeActivatable(row, async () => {
            if (!entry.openChartMenu && !entry.menu) menu.hide();
            await this.launchActiveItem(entry, anchorEl);
          });
        }
      }
      menu.showunder(anchorEl);
    };
    // open a chart-specific launch menu (e.g. gene search for proteinView) anchored to the tile.
    // the chart module is dynamically imported so its code only loads when the tile is clicked.
    this.openChartMenu = async (chartType, anchorEl) => {
      const menu = this.chartMenu || (this.chartMenu = new Menu({ padding: "0px" }));
      menu.clear();
      const shimApp = {
        opts: this.app.opts,
        dispatch: async (action) => {
          if (action.type == "plot_create") await this.app.dispatch({ type: "tab_set", activeTab: 1 });
          return this.app.dispatch(action);
        }
      };
      const chartsInstanceShim = { app: shimApp, dom: { tip: menu } };
      const _ = await importPlot(chartType);
      if (typeof _.makeChartBtnMenu != "function")
        throw `about activeItem openChartMenu: chart '${chartType}' has no makeChartBtnMenu`;
      _.makeChartBtnMenu(menu.d.append("div"), chartsInstanceShim, chartType);
      menu.showunder(anchorEl);
    };
    this.initDisclaimer = () => {
      const d = this.aboutOverrides?.disclaimer;
      if (!d?.text) return;
      const div = this.subheader.append("div").attr("data-testid", "sjpp-custom-about-disclaimer").style("margin", "10px 0 20px 10px").style("opacity", 0.7).style("padding", "10px").style("background-color", "#f8f9fa").style("border-left", "4px solid #6c757d").style("font-size", "0.8em");
      div.append("div").style("margin-bottom", "8px").style("font-weight", "bold").text("DISCLAIMER");
      div.append("div").text(d.text);
    };
    this.showServerInfo = () => {
      const state = this.app.getState();
      const about = state.termdbConfig.massNav?.tabs?.about;
      if (!about && !this.app.opts.pkgver && !this.app.opts.launchDate) return;
      const dataRelease = about?.dataRelease;
      const additionalInfo = about?.additionalInfo;
      const div = this.subheader.append("div").attr("data-testid", "sjpp-about-server-info").style("margin", "10px").style("font-size", ".8em");
      const htmlArr = [];
      if (dataRelease) {
        htmlArr.push(`Data Release: <a href=${dataRelease.link} target=_blank>${dataRelease.version}</a>`);
      }
      if (this.app.opts.pkgver) {
        htmlArr.push(
          `Software Release: <a href=https://github.com/stjude/proteinpaint/pkgs/container/ppfull target=_blank>${this.app.opts.pkgver}</a>`
        );
      }
      if (this.app.opts.launchDate) {
        htmlArr.push(`Server Launched: ${this.app.opts.launchDate}`);
      }
      if (additionalInfo) {
        htmlArr.push(additionalInfo);
      }
      div.append("div").html(htmlArr.join("; "));
    };
    this.opts = opts;
    this.type = _MassAbout.type;
    this.app = opts.app;
    this.subheader = opts.subheader;
    this.instanceNum = opts.instanceNum;
    this.aboutOverrides = opts.aboutOverrides;
    this.selectCohort = opts.selectCohort;
    this.dom = {
      cohortDescription: this.subheader.append("div").attr("data-testid", "sjpp-about-cohort-desc").style("margin-left", "10px")
    };
    if (opts?.selectCohort?.title) {
      this.dom.cohortTitle = opts.subheader.append("h2").attr("data-testid", "sjpp-about-cohort-title").style("margin-left", "10px").text(opts.selectCohort.title);
    }
    if (opts.selectCohort?.prompt) {
      this.dom.cohortPrompt = this.subheader.append("div").attr("data-testid", "sjpp-about-cohort-prompt").style("margin-left", "10px").style("padding-top", "30px").style("padding-bottom", "10px").style("font-weight", "bold").style("font-size", "1.2em").text(opts.selectCohort.prompt);
    }
    if (opts.selectCohort) {
      this.dom.cohortOpts = this.subheader.append("div").style("margin-bottom", "30px").style("margin-left", "10px");
    }
  }
  static {
    this.type = "about";
  }
  /* render all contents into this.subheader
  do it through init() means that contents are rendered just once on launching mass ui and won't be rerendered or updated
  since there's no reason to update about tab contents while user is interacting with mass ui
  */
  init(appState) {
    this.initCohort(appState);
    this.initCustomHtml();
    this.initGeomap(appState);
    this.initSunburst(appState);
    this.initActiveItems();
    this.initTutorials();
    this.initDisclaimer();
    this.showServerInfo();
  }
  async main() {
    if (this.state.nav.activeTab !== 0) return;
    await this.renderCohortsTable();
    if (this.sunburst) await (await this.sunburst)?.update(this.state);
    if (this.opts.selectCohort) {
      if (this.opts.selectCohort.description) {
        this.dom.cohortDescription.html(this.opts.selectCohort.description);
      } else if (this.opts.selectCohort.descriptionByCohort) {
        this.dom.cohortDescription.html(
          this.opts.selectCohort.descriptionByCohort[this.state.termdbConfig.selectCohort.values[this.state.activeCohort].keys.join(",")]
        );
      }
    }
  }
  destroy() {
    this.tutorialAbort.abort();
    void this.sunburst?.then((sunburst) => sunburst?.chart.destroy());
  }
};
var aboutInit = getCompInit(MassAbout);
function joinByComma(arr) {
  if (!arr.length) return "";
  else if (arr.length == 1) return arr[0];
  else if (arr.length == 2) return arr.join(" and ");
  else return `${arr.slice(0, -1).join(", ")}, and ${arr.slice(-1)}`;
}

// mass/search/search.ts
var import_debounce = __toESM(require_debounce(), 1);

// import("./handlers/**/*.ts") in mass/search/loadHandlers.ts
var globImport_handlers_ts = __glob({
  "./handlers/coord.ts": () => import("./coord-PLNLVL4G.js"),
  "./handlers/dictionaryTerms.ts": () => import("./dictionaryTerms-J7NR5OUX.js"),
  "./handlers/genes.ts": () => import("./genes-FG46R445.js"),
  "./handlers/samples.ts": () => import("./samples-EJDNC2DE.js")
});

// mass/search/loadHandlers.ts
var RESULT_KEYS = ["dictionaryTerms", "genes", "samples", "coord"];
async function initHandlers(ctx) {
  const handlers = await Promise.all(
    RESULT_KEYS.map(async (key) => {
      try {
        const _ = await globImport_handlers_ts(`./handlers/${key}.ts`);
        if (!_.includeResult) throw new Error("includeResult not implemented");
        if (!_.includeResult(ctx.termdbConfig)) return null;
        const handler = new _.SearchResultHandler();
        if (!handler.init) throw new Error("init not implemented");
        if (handler.key !== key) throw new Error(`handler.key is '${handler.key}', expected '${key}'`);
        handler.init(ctx);
        return handler;
      } catch (e) {
        throw new Error(`error with handler='./handlers/${key}.ts': ${e.message || e}`);
      }
    })
  );
  return handlers.filter((h) => h !== null);
}

// mass/search/results.ts
function buildResultList(handlers, data) {
  const list = [];
  const earlier = {};
  for (const handler of handlers) {
    const rows = handler.buildRows(data, earlier);
    earlier[handler.key] = rows;
    if (!rows.length) continue;
    list.push({ type: "heading", name: handler.heading });
    for (const row of rows) list.push({ type: "item", handler, row });
    const returned = handler.countReturned ? handler.countReturned(data) : rows.length;
    const total = data.totals?.[handler.key];
    if (typeof total == "number" && total > returned) {
      list.push({
        type: "note",
        testid: `sjpp-mass-search-note-${handler.key}`,
        name: `Displaying ${rows.length} out of a total of ${total} ${handler.noun} matches`
      });
    }
  }
  return list;
}
function renderEntry(tr, entry, deps) {
  if (entry.type == "item") return entry.handler.renderRow(tr, entry.row, deps);
  if (entry.type == "heading") {
    tr.append("td").attr("colspan", 2).attr("data-testid", `sjpp-mass-search-heading-${entry.name.toLowerCase().replace(/\s+/g, "-")}`).text(entry.name).style("padding", "6px 10px 2px").style("font-weight", "bold").style("font-size", "0.85em").style("text-transform", "uppercase").style("opacity", 0.5);
    return;
  }
  tr.append("td").attr("colspan", 2).attr("data-testid", entry.testid).text(entry.name).style("padding", "2px 10px 6px").style("font-size", "0.8em").style("font-style", "italic").style("opacity", 0.6);
}
function describeSearchable(handlers) {
  const parts = handlers.map((h) => h.hint ? `${h.label} (${h.hint})` : h.label);
  return `Searchable: ${parts.join(", ")}`;
}

// mass/search/launcher.ts
var Launcher = class {
  constructor(deps) {
    this.deps = deps;
  }
  /** dispatch a plot and reset the search box/popup */
  async launchPlot(config) {
    const { app, popup, getActiveTab } = this.deps;
    if (getActiveTab() == 0) await app.dispatch({ type: "tab_set", activeTab: 1 });
    app.dispatch({ type: "plot_create", config });
    popup.inputNode.value = "";
    popup.hide();
  }
  /** Open the genome browser as a separate mass chart. blockIsProteinMode is set explicitly so each view
   * opens as named regardless of the dataset's default gbRestrictMode.
   * - 'protein': seeded by gene symbol
   * - 'genomic': over a region (chr/start/stop), used for a gene's locus and a typed coordinate */
  async launchGenomeBrowserView(mode, opts) {
    if (mode == "protein") {
      if (!opts.gene) throw new Error("gene symbol required for protein view");
      await this.launchPlot({
        chartType: "genomeBrowser",
        geneSearchResult: { geneSymbol: opts.gene },
        blockIsProteinMode: true
      });
      return;
    }
    if (!opts.coord) throw new Error("coordinate required for genomic view");
    await this.launchPlot({
      chartType: "genomeBrowser",
      geneSearchResult: { chr: opts.coord.chr, start: opts.coord.start, stop: opts.coord.stop },
      blockIsProteinMode: false
    });
  }
  /** Open the genome browser over a region with the splice junction track shown and the mutation track hidden.
   * The overrides are the dataset's own junction/snvindel queries (the plot's override replaces them whole), so
   * the track keeps its settings, e.g. the cluster query. */
  async launchJunctionView(coord) {
    if (!coord) throw new Error("coordinate required for splice junction view");
    const queries = this.deps.app.vocabApi.termdbConfig?.queries || {};
    if (!queries.junction) throw new Error("this dataset has no splice junction data");
    const config = {
      chartType: "genomeBrowser",
      geneSearchResult: { chr: coord.chr, start: coord.start, stop: coord.stop },
      blockIsProteinMode: false,
      junction: { ...structuredClone(queries.junction), shown: true }
    };
    if (queries.snvindel) config.snvindel = { ...structuredClone(queries.snvindel), shown: false };
    if (queries.svfusion) config.svfusion = { ...structuredClone(queries.svfusion), shown: false };
    await this.launchPlot(config);
  }
};

// mass/search/search.ts
var SEARCH_DEBOUNCE_MS = 250;
function planSearch(handlers, rawPrompt, opts) {
  const prompt2 = rawPrompt.trim();
  if (!prompt2) return null;
  const input = { prompt: prompt2, enter: opts.enter };
  const searched = handlers.filter((h) => h.includeInSearch(input));
  if (!searched.length) return null;
  return {
    prompt: prompt2,
    request: Object.assign({ include: searched.map((h) => h.key) }, ...searched.map((h) => h.requestExtras?.(input)))
  };
}
async function fetchOmnisearch(opts) {
  const { signal, ...body } = opts;
  const data = await dofetch3("termdb/chat", { signal, body: { ...body, omnisearch: true } });
  if (data.error) throw data.error;
  return data;
}
var MassSearch = class _MassSearch {
  static {
    this.type = "search";
  }
  constructor(opts) {
    this.type = _MassSearch.type;
    this.opts = opts;
    this.app = opts.app;
    this.opts.usecase = this.opts.usecase || { target: "dictionary", detail: "term" };
  }
  getState(appState) {
    return {
      cohortStr: appState.activeCohort == -1 || !appState.termdbConfig.selectCohort ? "" : appState.termdbConfig.selectCohort.values[appState.activeCohort].keys.slice().sort().join(","),
      search: appState.search,
      nav: appState.nav,
      termdbConfig: appState.termdbConfig
    };
  }
  async init(appState) {
    this.handlers = await initHandlers({ app: this.app, termdbConfig: appState.termdbConfig });
    await this.initDom();
  }
  async initDom() {
    const [{ ResultsPopup }, { keyupEnter }] = await Promise.all([import("./popup-5JXIKLTB.js"), import("./client-QRZMQJLU.js")]);
    const subheader = this.opts.subheader;
    this.dom = {
      bubbleDiv: subheader.append("div").attr("class", "sjpp_show_scrollbar").style("margin", "5px 20px 0px 20px").style("height", "auto").style("max-height", "200px").style("overflow", "auto").style("scroll-behavior", "smooth")
    };
    const inputSel = subheader.append("input").attr("type", "search").attr("data-testid", "sjpp-mass-omnisearch-input").style("margin", "15px").style("padding", "17px").style("border-radius", "34px").attr("size", 70).attr("placeholder", "Search an item");
    this.dom.inputNode = inputSel.node();
    subheader.append("div").attr("data-testid", "sjpp-mass-omnisearch-searchable").style("margin", "-5px 20px 10px 20px").style("font-size", ".8em").style("opacity", 0.6).text(describeSearchable(this.handlers));
    this.popup = new ResultsPopup(this.dom.inputNode, { noMatchText: "No match" });
    this.launcher = new Launcher({
      app: this.app,
      popup: this.popup,
      getActiveTab: () => this.state?.nav?.activeTab
    });
    this.debouncedSearch = (0, import_debounce.default)((plan) => void this.runSearch(plan), SEARCH_DEBOUNCE_MS);
    inputSel.on("keyup.search", (event) => {
      if (keyupEnter(event)) return;
      const plan = planSearch(this.handlers, event.target.value, { enter: false });
      if (!plan) {
        this.debouncedSearch.clear();
        this.searchAbort?.abort();
        this.popup.hide();
        return;
      }
      this.debouncedSearch(plan);
    }).on("keyup.submit", async (event) => {
      if (!keyupEnter(event)) return;
      this.debouncedSearch.clear();
      const plan = planSearch(this.handlers, event.target.value, { enter: true });
      if (plan) await this.runSearch(plan);
      else this.popup.hide();
    }).node().focus();
  }
  /** One omnisearch request. A newer search or a clear aborts it; an aborted request renders nothing and
   * shows no error. */
  async runSearch(plan) {
    this.searchAbort?.abort();
    const { signal } = this.searchAbort = new AbortController();
    try {
      const data = await fetchOmnisearch({
        genome: this.app.vocabApi.vocab.genome,
        dslabel: this.app.vocabApi.vocab.dslabel,
        prompt: plan.prompt,
        cohortStr: this.getState(this.app.getState()).cohortStr,
        usecase: this.opts.usecase,
        treeFilter: this.app.vocabApi.state?.treeFilter,
        ...plan.request,
        signal
      });
      if (signal.aborted) return;
      const list = buildResultList(this.handlers, data);
      if (!list.length) this.popup.showNoMatch();
      else this.popup.showRows(list, (tr, entry) => renderEntry(tr, entry, this.getHandlerDeps()));
    } catch (e) {
      if (signal.aborted) return;
      if (e.stack) console.log(e.stack);
      this.popup.clear();
      this.popup.showError(e);
    }
  }
  getHandlerDeps() {
    return {
      app: this.app,
      launcher: this.launcher,
      popup: this.popup,
      addBubble: (arg) => this.addBubble(arg)
    };
  }
  /** Add a message bubble. `msg` is html (it may contain hyperlinks) and must already be escaped when it
   * includes user input. `me`: if 1, the user's side. Returns the bubble so it can be modified. */
  addBubble(arg) {
    const bubble = this.dom.bubbleDiv.append("div").style("padding", "10px").html(`${arg.me ? '<span style="font-size:.7em">[ME]</span> ' : ""}${arg.msg}`);
    if (arg.me) bubble.style("background", "#f1f1f1");
    const n = this.dom.bubbleDiv.node();
    n.scrollTop = n.scrollHeight;
    return bubble;
  }
  main() {
    if (this.opts.subheader.style("display") == "none") {
      this.debouncedSearch.clear();
      this.searchAbort?.abort();
      this.dom.inputNode.blur();
      this.popup.hide();
      return;
    }
    if (this.opts?.focus != "off") this.dom.inputNode.focus();
  }
};
var searchInit = getCompInit(MassSearch);

// mass/user.ts
function datasetRequiresAuth(termdbConfig) {
  return !!termdbConfig?.requiredAuth?.length;
}
function getUserTabContent(userTab2, activeCohort) {
  return activeCohort != null && userTab2?.byCohort?.[activeCohort] || userTab2;
}
function getAuthStatus(signedIn, isPublic, rejection) {
  if (!signedIn) return rejection?.error == "Missing access" ? "Missing access" : "Requires sign-in";
  return isPublic === true ? "Public access" : "You are signed in.";
}
function getDaysLeft(days) {
  if (typeof days != "number" || !Number.isFinite(days)) return;
  return {
    text: `${days} ${days == 1 ? "day" : "days"} left`,
    tip: 'The server keeps a session opened from a link for a limited time, and removes it when the days run out. To keep your work, select "Save" in this tab to create a new session, then use "Share" to get its link.'
  };
}
var MassUser = class _MassUser {
  constructor(opts) {
    /** The termdb route that is checked for a required credential */
    this.route = "termdb";
    /** Sessions saved in this browser, by session name. Mirrors localStorage 'savedMassSessions' */
    this.savedSessions = {};
    /** Labels of the session options with a callback in progress, which may wait for the server. Their buttons are disabled */
    this.pendingOptions = /* @__PURE__ */ new Set();
    /** Whether the user was signed in at the last check, to detect a sign-in after the launch */
    this.signedIn = false;
    this.type = _MassUser.type;
    this.opts = opts;
    this.app = opts.app;
    this.subheader = opts.subheader;
    const sessionDiv = this.subheader.append("div").attr("data-testid", "sjpp-massnav-user-session");
    sessionDiv.append("span").attr("data-testid", "sjpp-massnav-user-session-label").style("margin", "0 10px").style("font-weight", "bold").style("opacity", 0.65).text("SESSION");
    this.dom = {
      authDiv: this.subheader.append("div").attr("data-testid", "sjpp-massnav-user-auth").style("margin", "10px"),
      sessionDiv,
      // inline-flex, to be on the same row as the label, with the same gap between the buttons
      optionsDiv: sessionDiv.append("div").attr("data-testid", "sjpp-massnav-user-session-options").style("display", "inline-flex").style("vertical-align", "middle").style("gap", "10px"),
      // aligned with the edge of the option buttons, which have a 10px margin
      contentDiv: sessionDiv.append("div").attr("id", "sjpp-massnav-user-session-menu").attr("data-testid", "sjpp-massnav-user-session-content").style("margin", "0 10px"),
      copytip: new Menu({ padding: "5px" })
    };
    this.sessionOptions = [
      { label: `Open`, icon: "&#x23CF;&#xFE0E;", title: "Recover a saved session", callback: () => this.open() },
      { label: `Save`, icon: "&#x2B07;&#xFE0E;", title: "Save the current view", callback: () => this.save() },
      {
        label: `Share`,
        icon: "&#x26D3;&#xFE0E;",
        title: "Share the current view",
        callback: () => this.getSessionUrl()
      }
    ];
    this.embedderOrigin = window.location.origin;
    this.hostURL = sessionStorage.getItem("hostURL") || this.embedderOrigin;
  }
  static {
    this.type = "user";
  }
  /**
   * By default, only what this component renders from. rx compares the returned object with the previous state
   * on every dispatch, so it must not include the whole termdbConfig, which can be very large.
   *
   * forSession=true: the parts of the app state that make up a saved session instead, copied so that the app
   * state, which is deeply frozen and shared, is not changed. app_refresh merges a reopened session into the
   * current state, so what is not saved, such as the dataset config that init() in mass/store.ts fetches
   * again, keeps its current value. The derived properties of a geneVariant term are re-filled by every path
   * that opens a session, see trimGvTermsForSave().
   */
  getState(appState, forSession = false) {
    if (forSession) {
      const { vocab, activeCohort, termfilter, plots, groups, customTerms, reuse, nav } = appState;
      const state = structuredClone({ vocab, activeCohort, termfilter, plots, groups, customTerms, reuse, nav });
      return markSavedState(trimGvTermsForSave(state));
    }
    return {
      activeCohort: appState.activeCohort,
      termdbConfig: {
        requiredAuth: appState.termdbConfig?.requiredAuth,
        massNav: { tabs: { user: appState.termdbConfig?.massNav?.tabs?.user } }
      }
    };
  }
  /** Adds the methods that nav.ts calls on the api, since only the api is available outside the component */
  preApiFreeze(api) {
    api.showDaysLeftTip = (e) => {
      const tip = getDaysLeft(this.opts.sessionDaysLeft)?.tip;
      if (!tip) return;
      this.dom.copytip.clear().d.append("div").style("max-width", "300px").text(tip);
      const p = e.getBoundingClientRect();
      this.dom.copytip.show2(p.left, p.bottom + 5);
    };
    api.hideDaysLeftTip = () => this.dom?.copytip?.hide();
  }
  async init(appState) {
    this.dslabel = appState.vocab.dslabel;
    this.savedSessions = JSON.parse(localStorage.getItem("savedMassSessions") || `{}`);
    this.setRequiredAuth(appState.termdbConfig);
    this.initSessionOptions();
  }
  async main() {
    this.setRequiredAuth(this.state.termdbConfig);
    this.renderAuthInfo();
    this.mayLookupAfterSignIn();
  }
  /**
   * The sessions on the server are not looked up while the user is not signed in. So when the user signs in
   * after the launch, look them up then. Only a change to signed in triggers this, so that a lookup that keeps
   * failing is not repeated on every update of the app.
   */
  mayLookupAfterSignIn() {
    const signedIn = !!this.app.vocabApi.hasVerifiedToken();
    const justSignedIn = signedIn && !this.signedIn;
    this.signedIn = signedIn;
    if (justSignedIn && this.requiredAuth && !this.serverCachedSessions) {
      this.setServerCachedSessions();
    }
  }
  setRequiredAuth(termdbConfig) {
    this.requiredAuth = termdbConfig?.requiredAuth?.find((a) => a.route == this.route && a.type == "jwt");
  }
  /** Show the sign-in status when the dataset requires authorization. Hidden for a public dataset */
  renderAuthInfo() {
    const div = this.dom.authDiv;
    div.selectAll("*").remove();
    if (!datasetRequiresAuth(this.state.termdbConfig)) {
      div.style("display", "none");
      return;
    }
    div.style("display", "block");
    const vocabApi = this.app.vocabApi;
    const signedIn = vocabApi.hasVerifiedToken();
    const userTab2 = getUserTabContent(this.state.termdbConfig.massNav?.tabs?.user, this.state.activeCohort);
    const status = userTab2?.status || getAuthStatus(signedIn, userTab2?.isPublic, vocabApi.tokenVerificationPayload);
    const row = div.append("div");
    row.append("span").attr("data-testid", "sjpp-massnav-user-auth-label").style("font-weight", "bold").style("opacity", 0.65).text("ACCESS");
    row.append("span").attr("data-testid", "sjpp-massnav-user-auth-status").style("margin-left", "10px").text(status);
    const msg = vocabApi.tokenVerificationMessage;
    if (!signedIn && msg && msg != status)
      row.append("span").style("margin-left", "5px").style("opacity", 0.65).text(msg);
    if (userTab2?.msgs?.length) {
      const table = table2col({ holder: div, margin: "2px 8px", testid: "sjpp-massnav-user-auth-info" });
      for (const m of userTab2.msgs) {
        const [td1, td2] = table.addRow(m.label);
        const target = m.email ? `mailto:${m.email}` : m.link;
        if (target) {
          const a = td2.append("a").attr("href", target).text(m.email || m.link);
          if (m.link) a.attr("target", "_blank");
        } else if (m.label) {
          td2.text(m.txt);
        } else {
          td2.remove();
          td1.attr("colspan", 2).style("color", null).text(m.txt);
        }
      }
    }
    if (userTab2?.list) {
      const listDiv = div.append("div").attr("data-testid", "sjpp-massnav-user-auth-list").style("margin", "5px 0 0 8px").style("font-size", "0.95em");
      listDiv.append("div").style("font-weight", "bold").text(userTab2.list.label);
      const ul = listDiv.append("ul").style("margin", "3px 0");
      for (const item of userTab2.list.items) ul.append("li").text(item);
    }
  }
  /**
   * Renders the session options right away. The lookup of the sessions on the server is optional, so it
   * is not awaited, since it must not delay or block the launch of the mass ui. The options are
   * rendered again when any lookup is done, since Delete is only shown when there is a session to delete.
   */
  initSessionOptions() {
    this.signedIn = !!this.app.vocabApi.hasVerifiedToken();
    this.renderSessionOptions();
    if (!this.serverCachedSessions) this.setServerCachedSessions();
  }
  /** The Open, Save, Share, Delete, and Download options. Delete is only available if there is something to delete */
  getSessionOptions() {
    const options = this.sessionOptions.slice();
    if (Object.keys(this.savedSessions).length || this.serverCachedSessions?.length) {
      options.push({
        label: `Delete`,
        icon: "&#x2715;",
        title: "Delete a saved session",
        callback: () => this.delete()
      });
    }
    if (this.opts.sessionDaysLeft != null && this.opts.sessionId) {
      options.push({
        label: `Download`,
        icon: "&#x2913;",
        title: "Download this session as a file",
        callback: () => this.download(this.opts.sessionId.replace(/[^\w-]/g, "_"), this.getState(this.app.getState(), true))
      });
    }
    return options;
  }
  /** Render the buttons of the session options */
  renderSessionOptions() {
    if (!this.dom?.optionsDiv) return;
    const options = this.getSessionOptions();
    this.dom.optionsDiv.selectAll("*").remove();
    this.dom.optionsDiv.selectAll("button").data(options).enter().append("button").style("margin", "10px 0").style("padding", "10px 15px").style("border-radius", "20px").style("border-color", "#ededed").attr(
      "data-testid",
      (d) => `sjpp-massnav-user-session-btn-${d.label.toLowerCase().replace(/\s/g, "-")}`
    ).attr("aria-label", (d) => d.title).attr("title", (d) => d.title).html((d) => `${d.icon} ${d.label}`).property("disabled", (d) => this.pendingOptions.has(d.label)).on("click", async (event, d) => {
      event.stopPropagation();
      if (this.pendingOptions.has(d.label)) return;
      this.clearContent();
      this.setOptionPending(d.label, true);
      try {
        await d.callback();
      } finally {
        this.setOptionPending(d.label, false);
      }
      if (this.dom?.contentDiv?.node()?.hasChildNodes()) this.dom.contentDiv.style("padding-bottom", "10px");
    });
  }
  /** Disables the button of a session option while its callback is in progress, and enables it after */
  setOptionPending(label, pending) {
    if (pending) this.pendingOptions.add(label);
    else this.pendingOptions.delete(label);
    this.dom?.optionsDiv?.selectAll("button").property("disabled", (d) => this.pendingOptions.has(d.label));
  }
  clearContent() {
    clearTimeout(this.confirmationTimer);
    this.confirmationTimer = void 0;
    this.dom.contentDiv.interrupt();
    this.dom.contentDiv.selectAll("*").remove();
    this.dom.contentDiv.style("opacity", 1).style("padding-bottom", null);
  }
  /**
   * Removes what is not under this.dom of the component, which ComponentApi.destroy() removes. The copytip
   * Menu is in the document body, with a listener on the body, so it must be destroyed here.
   */
  destroy() {
    clearTimeout(this.copyTipTimer);
    this.clearContent();
    this.dom.copytip.destroy();
  }
  async open() {
    const radioName = `sjpp-massnav-user-session-open-radio-` + Math.random().toString().slice(-6);
    const div = this.dom.contentDiv;
    div.append("div").style("display", "none").style("padding", "3px 9px").html(`
					<b>Open in</b>
					<label>
						<input type='radio' name='${radioName}' value='new' style='margin-right: 0; vertical-align: bottom'/>
						<span>a new tab</span>
					</label>
					<label style='margin-left: 5px'>
						<input type='radio' name='${radioName}' value='current' checked=checked style='margin-right: 0; vertical-align: bottom'/>
						<span>current tab</span>
					</label>
				`);
    const getTargetWindow = () => div.node().querySelector(`[name="${radioName}"]:checked`).value;
    const t = await this.listSessions({
      trClickHandler: async (_event, d) => {
        const { loc, id: id2 } = d;
        if (!id2) return;
        if (loc == "browser") {
          this.sessionName = id2;
          const state = structuredClone(this.savedSessions[id2]);
          if (this.refuses(state)) return;
          await preprocessState(state, this.app);
          const targetWindow = getTargetWindow();
          if (targetWindow == "current") {
            this.app.dispatch({ type: "app_refresh", state });
          } else if (window.location.origin == this.hostURL) {
            window.open(`/?mass-session-id=${encodeURIComponent(id2)}&src=browser`);
          } else {
            if (state.embedder) parentCorsMessage({ state });
            else {
              const { protocol, host, search, origin, href } = window.location;
              const embedder = { protocol, host, search, origin, href };
              parentCorsMessage({ state: Object.assign({ embedder }, state) });
            }
          }
          this.clearContent();
        } else if (loc == "server") {
          const headers = await this.app.vocabApi.mayGetAuthHeaders(this.route);
          const body = { id: id2, route: this.route, dslabel: this.dslabel, embedder: window.location.hostname };
          const res = await dofetch3(`/massSession?`, { headers, body });
          if (!res.state) throw res.error || "unable to get the cached session from the server";
          if (this.refuses(res.state)) return;
          await preprocessState(res.state, this.app);
          this.savedSessions[id2] = res.state;
          const targetWindow = getTargetWindow();
          if (targetWindow == "current") {
            this.app.dispatch({ type: "app_refresh", state: res.state });
          } else if (window.location.origin == this.hostURL) {
            window.open(
              `/?mass-session-id=${encodeURIComponent(id2)}&src=cred&dslabel=${encodeURIComponent(
                this.dslabel
              )}&route=${encodeURIComponent(this.route)}`
            );
          } else {
            parentCorsMessage(res);
          }
          this.clearContent();
        }
      }
    });
    t.headtr.select("th").text("Open from");
    const tr1 = t.tbody.insert("tr", "tr");
    tr1.append("td").style("text-align", "center").style("padding", "3px 9px").text("Local file");
    const label = tr1.append("td").style("text-align", "left").append("label");
    label.append("span").style("padding", "3px 9px").style("text-decoration", "underline").style("cursor", "pointer").text("Choose File");
    label.append("input").attr("type", "file").attr("placeholder", "file name").style("opacity", 0).style("width", "0.1px").style("height", "0.1px").style("position", "absolute").on("change", async (event) => {
      const file = event.target.files.item(0);
      const json = await file.text();
      let sessionName = file.name;
      if (this.savedSessions[sessionName]) {
        sessionName = prompt(
          `Leave as-is to overwrite a session with the same name, or enter a different session name.`,
          sessionName
        );
        if (!sessionName) return;
      }
      this.sessionName = sessionName;
      const state = JSON.parse(json);
      if (this.refuses(state)) return;
      await preprocessState(state, this.app);
      this.savedSessions[sessionName] = state;
      localStorage.setItem("savedMassSessions", JSON.stringify(this.savedSessions));
      const targetWindow = getTargetWindow();
      if (targetWindow == "current") {
        this.app.dispatch({ type: "app_refresh", state });
      } else if (window.location.origin == this.hostURL) {
        window.open(`/?mass-session-id=${encodeURIComponent(sessionName)}&src=browser`);
      } else {
        if (state.embedder) parentCorsMessage({ state });
        else {
          const { protocol, host, search, origin, href } = window.location;
          const embedder = { protocol, host, search, origin, href };
          parentCorsMessage({ state: Object.assign({ embedder }, state) });
        }
      }
      this.clearContent();
    });
  }
  async listSessions(opts = {}) {
    const table = this.dom.contentDiv.append("table").attr("class", "sjpp-controls-table");
    const headtr = table.append("thead").append("tr");
    headtr.selectAll("th").data(["Cache Location", "Session ID"]).enter().append("th").style("text-align", (_, i) => i === 0 ? "center" : "left").style("padding", "3px 9px").text((d) => d);
    const sessionIds = Object.keys(this.savedSessions).map((id2) => ({
      loc: "browser",
      id: id2
    }));
    if (!this.serverCachedSessions) await this.setServerCachedSessions();
    sessionIds.push(...(this.serverCachedSessions || []).map((id2) => ({ loc: "server", id: id2 })));
    const tbody = table.append("tbody");
    const trs = tbody.selectAll("tr").data(sessionIds).enter().append("tr").on("click", opts.trClickHandler || null);
    trs.selectAll("td").data((d) => [d, d]).enter().append("td").style("text-align", (_, i) => i === 0 ? "center" : "left").style("padding", "3px 9px").style("cursor", "pointer").text((d, i) => i === 0 ? d.loc : d.id);
    if (!this.serverCachedSessions?.length && this.requiredAuth && !this.app.vocabApi.hasVerifiedToken()) {
      table.append("tbody").append("tr").selectAll("td").data(["server", "requires sign-in"]).enter().append("td").style("text-align", (_, i) => i === 0 ? "center" : "left").style("padding", "3px 9px").text((d) => d);
    }
    return { table, headtr, tbody, trs };
  }
  /**
   * Looks up the ids of the sessions that the user saved on the server. This never throws, since the
   * sessions on the server are optional: the sessions of the browser, and everything else in the mass ui,
   * must work when the lookup fails, for example from a network error or a failure to get a token.
   *
   * Only a successful lookup is kept in serverCachedSessions. It stays undefined when the lookup is not made
   * because the user is not signed in, or when it fails, so that it is tried again on the next use.
   * Callers that arrive while a lookup is in progress share it instead of sending another request.
   */
  setServerCachedSessions() {
    if (this.serverSessionsRequest) return this.serverSessionsRequest;
    if (!this.mayLookupSessions()) return Promise.resolve();
    this.serverSessionsRequest = this.lookupServerSessions().finally(() => {
      this.serverSessionsRequest = void 0;
      this.renderSessionOptions();
    });
    return this.serverSessionsRequest;
  }
  /**
   * Returns true when the sessions on the server should be looked up now. A dataset without a jwt
   * credential has none, and the lookup is not made, so serverCachedSessions is an empty list.
   * It is also not made before the user is signed in, when the server would reject the request.
   */
  mayLookupSessions() {
    try {
      const state = this.app.getState();
      this.requiredAuth = state.termdbConfig?.requiredAuth?.find((a) => a.route == this.route && a.type == "jwt");
      if (!this.requiredAuth) {
        this.serverCachedSessions = [];
        return false;
      }
      return !!this.app.vocabApi.hasVerifiedToken();
    } catch (e) {
      console.warn(`unable to get the sessions saved on the server: ${e?.message || e}`);
      return false;
    }
  }
  async lookupServerSessions() {
    try {
      const headers = await this.app.vocabApi.mayGetAuthHeaders(this.route);
      const body = { route: this.route, dslabel: this.dslabel, embedder: window.location.hostname };
      const res = await dofetch3("/sessionIds", { headers, body });
      if (!Array.isArray(res?.sessionIds)) throw res?.error || "unexpected response";
      this.serverCachedSessions = res.sessionIds;
    } catch (e) {
      console.warn(`unable to get the sessions saved on the server: ${e?.message || e}`);
    }
  }
  async save() {
    const div = this.dom.contentDiv;
    const inputDiv = div.append("div");
    inputDiv.append("span").text("Save as");
    const sessionNames = Object.keys(this.savedSessions);
    if (!this.serverCachedSessions) await this.setServerCachedSessions();
    sessionNames.push(...(this.serverCachedSessions || []).filter((d) => !sessionNames.includes(d)));
    const placeholder = this.sessionName || "unnamed-session";
    const input = inputDiv.append("input").attr("type", "text").attr("placeholder", placeholder).style("width", "220px").on("input", () => {
      searchResultDiv.selectAll("*").remove();
      const value = input.property("value");
      const exactMatch = sessionNames.filter((s) => s === value);
      const startsWith = sessionNames.filter((s) => s.startsWith(value));
      const includes = sessionNames.filter((s) => s.includes(value) && s !== value && !startsWith.includes(s));
      searchResultDiv.selectAll("div").data([...exactMatch, ...startsWith, ...includes]).enter().append("div").attr("class", "sja_menuoption").attr("data-testid", `sjpp-massnav-user-session-save-option`).text((d) => d).on("click", (_, d) => {
        input.property("value", d);
        searchResultDiv.selectAll("*").remove();
      });
    });
    const searchResultDiv = div.append("div");
    const submitDiv = div.append("div");
    submitDiv.append("span").html("Save to&nbsp;");
    submitDiv.append("button").style("min-width", "80px").text("Browser").attr(
      "title",
      `Save the session in your current browser's cache. The session can be easily recovered, but not shared among your other devices`
    ).on("click", () => {
      this.sessionName = input.property("value") || placeholder;
      this.savedSessions[this.sessionName] = this.getState(this.app.getState(), true);
      localStorage.setItem("savedMassSessions", JSON.stringify(this.savedSessions));
      this.renderSessionOptions();
      this.confirmAction(`Cached '${this.sessionName}' in browser`);
    });
    submitDiv.append("button").style("min-width", "80px").text("File").attr(
      "title",
      `Save the session into a local file. The session can be easily recoved using the 'Open from local file' option.`
    ).on("click", () => {
      const name = input.property("value") || placeholder;
      this.download(name, this.getState(this.app.getState(), true));
      this.confirmAction(`Downloaded '${name}'`);
    });
    if (this.requiredAuth) {
      const requiresSignIn = this.app.vocabApi.hasVerifiedToken() ? "" : "Requires sign-in. ";
      submitDiv.append("button").style("min-width", "80px").text("Server").attr(
        "title",
        `${requiresSignIn}Save the session into a remote server. The session can be easily shared across your different devices and recovered using the 'Open from server' option.`
      ).property("disabled", !this.app.vocabApi.hasVerifiedToken()).on("click", async () => {
        if (!this.app.vocabApi.hasVerifiedToken()) {
          alert("Requires sign-in");
          return;
        }
        const name = input.property("value") || placeholder;
        const res = await this.getSessionUrl(name);
        if (res.error || res.id != name) {
          sayerror(submitDiv, `Unable to save '${name}' on the server: ${res.error || "unexpected session id"}`);
          return;
        }
        if (this.serverCachedSessions && !this.serverCachedSessions.includes(name))
          this.serverCachedSessions.push(name);
        this.renderSessionOptions();
        this.confirmAction(`Saved '${name}' on the server`);
      });
    }
  }
  // true when a saved state is not opened, see sessionForm.ts. the reason is shown
  refuses(state) {
    const reason = getSavedStateRefusal(state);
    if (!reason) return false;
    this.clearContent();
    this.app.printError(reason);
    return true;
  }
  download(name, state) {
    const ext = name.endsWith(".txt") ? "" : ".txt";
    to_textfile(`${name}${ext}`, JSON.stringify(state));
  }
  /** With a filename, saves the session on the server under that name and returns the response.
  Without one, creates a shareable link and renders it. */
  async getSessionUrl(filename = "") {
    const headers = await this.app.vocabApi.mayGetAuthHeaders(this.route);
    const state = this.getState(this.app.getState(), true);
    const { protocol, host, search, origin, href } = window.location;
    state.embedder = { protocol, host, search, origin, href };
    if (filename) {
      state.__sessionFor__ = {
        route: this.route,
        filename,
        dslabel: this.dslabel,
        embedder: window.location.hostname
      };
    }
    const res = await dofetch3("/massSession", {
      headers,
      method: "POST",
      body: JSON.stringify(state)
    });
    if (filename) return res;
    const div = this.dom.contentDiv;
    if (res.error || !res.id) {
      sayerror(div.append("div"), `Unable to create a session link: ${res.error || "missing session id"}`);
      return;
    }
    const url = `${this.hostURL}/?mass-session-id=${encodeURIComponent(res.id)}&noheader=1`;
    const linkDiv = div.append("div").style("margin", "10px");
    const a = linkDiv.append("a").style("display", "none").attr("href", url).attr("target", "_blank").text(res.id);
    linkDiv.append("button").style("cursor", "pointer").text("Open link").on("click", () => {
      a.node().click();
    });
    linkDiv.append("button").style("cursor", "pointer").style("margin-left", "10px").text("Copy link").on("click", async (event) => {
      await navigator.clipboard.writeText(url);
      if (!this.dom?.copytip) return;
      this.dom.copytip.clear().showunder(event.target);
      this.dom.copytip.d.append("div").html("&#10003;");
      clearTimeout(this.copyTipTimer);
      this.copyTipTimer = setTimeout(() => this.dom?.copytip?.hide(), 1e3);
    });
    if (this.hostURL != window.location.origin) {
      a.on("click", (event) => {
        event.preventDefault();
        parentCorsMessage({ state }, "noredirect");
        return false;
      });
    }
    linkDiv.append("div").html(`
							<br>
							<div style="font-size: 1em; opacity:.6">
							<span>NOTES</span>
							<ul>
							<li>A recovered session may hide data or views to users that are not authorized to access the saved datasets or features.</li>
							<li>This session will be saved for ${this.opts.massSessionDuration} days.</li>
							</ul>
							</div>`);
  }
  async delete() {
    const t = await this.listSessions({
      trClickHandler: function(event) {
        const input = this.lastChild.querySelector("input");
        const checked = event.target == input ? input.checked : !input.checked;
        select_default(this).style("text-decoration", checked ? "line-through" : "");
        if (event.target != input) input.checked = checked;
        const checkedRows = t.table.node().querySelectorAll("input:checked");
        submitBtn.property("disabled", checkedRows.length ? false : true);
      }
    });
    t.headtr.append("th").text("Delete");
    t.trs.each(function(d) {
      select_default(this).append("td").style("text-align", "center").append("input").attr("type", "checkbox").attr("value", d.id);
    });
    const submitBtn = this.dom.contentDiv.append("div").style("margin-top", "10px").append("button").text("Delete selected sessions").property("disabled", true).on("click", async () => {
      errorDiv.selectAll("*").remove();
      const inputs = t.table.node().querySelectorAll("input");
      const sessionIdsDeletedFromServer = [];
      for (const input of inputs) {
        if (select_default(input).property("checked")) {
          const d = input.parentNode.parentNode.__data__;
          if (d.loc == "browser") {
            delete this.savedSessions[input.value];
          } else if (d.loc == "server") {
            sessionIdsDeletedFromServer.push(input.value);
          } else throw `unknown cache location=${d.loc}`;
        }
      }
      localStorage.setItem("savedMassSessions", JSON.stringify(this.savedSessions));
      if (sessionIdsDeletedFromServer.length) {
        submitBtn.property("disabled", true);
        let error, failedIds;
        try {
          const headers = await this.app.vocabApi.mayGetAuthHeaders(this.route);
          const errors = [];
          failedIds = [];
          for (const ids of getDeletionBatches(sessionIdsDeletedFromServer)) {
            const body = { ids, route: this.route, dslabel: this.dslabel, embedder: window.location.hostname };
            try {
              const res = await dofetch3(`/massSession?`, { method: "DELETE", headers, body });
              if (res.error) {
                errors.push(res.error);
                failedIds.push(...res.failedIds || ids);
              }
            } catch (e) {
              errors.push(e.message || e);
              failedIds.push(...ids);
            }
          }
          if (errors.length) error = errors.join("; ");
        } catch (e) {
          error = e.message || e;
          failedIds = sessionIdsDeletedFromServer;
        }
        const deletedIds = sessionIdsDeletedFromServer.filter((id2) => !failedIds?.includes(id2));
        this.serverCachedSessions = this.serverCachedSessions?.filter((id2) => !deletedIds.includes(id2));
        if (error) {
          t.trs.filter((d) => d.loc == "browser" ? !this.savedSessions[d.id] : deletedIds.includes(d.id)).remove();
          const checkedRows = t.table.node().querySelectorAll("input:checked");
          submitBtn.property("disabled", !checkedRows.length);
          sayerror(errorDiv, `Error deleting server session(s): ${error}`);
          this.renderSessionOptions();
          return;
        }
      }
      this.renderSessionOptions();
      this.clearContent();
    });
    const errorDiv = this.dom.contentDiv.append("div");
  }
  /** Show a message that fades out, then clear the content */
  confirmAction(message) {
    this.clearContent();
    this.dom.contentDiv.append("div").text(message);
    this.dom.contentDiv.transition().delay(3e3).duration(1e3).style("opacity", 0);
    this.confirmationTimer = setTimeout(() => this.clearContent(), 4e3);
  }
};
function getDeletionBatches(ids) {
  const maxEncodedIdsLength = 1e3;
  const batches = [];
  let batch = [];
  for (const id2 of ids) {
    if (batch.length && encodeURIComponent(JSON.stringify([...batch, id2])).length > maxEncodedIdsLength) {
      batches.push(batch);
      batch = [];
    }
    batch.push(id2);
  }
  if (batch.length) batches.push(batch);
  return batches;
}
async function preprocessState(state, app) {
  delete state.termdbConfig;
  if (state.plots) {
    const promises = [];
    for (const plot of state.plots) {
      promises.push(
        (async () => {
          const _ = await importPlot(plot.chartType);
          return await _.getPlotConfig(plot, app);
        })()
      );
    }
    try {
      await Promise.all(promises);
    } catch (e) {
      console.error(e);
      app.printError(e);
    }
  }
}
var userInit = getCompInit(MassUser);

// mass/nav.ts
var activeTabBgColor = "#ececec";
var activeTabBgColorHover = "#e0e0e0";
var activeTabTextColor = "black";
var inactiveTabBgColorHover = "#fcfced";
var inactiveTabTextColor = "gray";
var instanceNum = 0;
var idPrefix = "_MASS_AUTOID_" + Math.random().toString().slice(-6);
var id = Number((+/* @__PURE__ */ new Date()).toString().slice(-8));
var headtip = new Menu({ padding: "0px", offsetX: 0, offsetY: 0 });
headtip.d.style("z-index", 5555);
var aboutTab = { top: "ABOUT", mid: "", btm: "", subheader: "about" };
var chartTab = { top: "CHARTS", mid: "NONE", btm: "", subheader: "charts" };
var groupsTab = { top: "GROUPS", mid: "NONE", btm: "", subheader: "groups" };
var filterTab = { top: "FILTER", mid: "NONE", btm: "", subheader: "filter" };
var searchTab = { top: "SEARCH", mid: "", btm: "", subheader: "search" };
var userTab = { top: "SESSION", mid: "", btm: "", subheader: "user" };
function getUserTabLabel(termdbConfig, activeCohort, signedIn, rejection) {
  if (!datasetRequiresAuth(termdbConfig)) return "";
  const entry = termdbConfig.massNav?.tabs?.user;
  if (!signedIn && rejection?.error == "Missing access") {
    const label = entry?.missingAccessLabels?.[rejection.linkKey || ""];
    if (label) return label;
  }
  const content = getUserTabContent(entry, activeCohort);
  if (content?.tabLabel) return content.tabLabel;
  if (!signedIn) return "Not signed in";
  return content?.isPublic === true ? "Public" : "Signed in";
}
function getId() {
  return idPrefix + "_" + id++;
}
var TdbNav = class _TdbNav {
  static {
    this.type = "nav";
  }
  constructor(opts) {
    this.type = _TdbNav.type;
    this.instanceNum = instanceNum++;
    this.tabs = [];
    this.activeTab = 0;
    this.activeCohort = 0;
    this.samplecounts = {};
    this.searching = false;
    this.massSessionDuration = opts.massSessionDuration;
    this.pkgver = opts.pkgver || null;
    setInteractivity(this);
    setRenderers(this);
  }
  async init(appState) {
    this.cohortFilter = getFilterItemByTag(appState.termfilter.filter, "cohortFilter");
    this.initUI(appState);
    if (appState?.termdbConfig?.selectCohort) {
      this.dom.tds.filter((d) => d.colNum === 0).style("display", "");
      this.cohortNames = appState.termdbConfig.selectCohort.values.map((d) => d.keys.slice().sort().join(","));
    }
    this.components = await multiInit({
      filter: filterRxCompInit({
        app: this.app,
        vocabApi: this.app.vocabApi,
        holder: this.dom.subheader.filter.append("div").style("margin", "5px"),
        hideLabel: this.opts.header_mode === "with_tabs",
        emptyLabel: "+Add new filter",
        callback: (filter) => {
          this.app.dispatch({
            type: "filter_replace",
            filter
          });
        }
      }),
      charts: chartsInit({
        app: this.app,
        holder: this.dom.subheader.charts,
        vocab: this.opts.vocab
      }),
      groups: groupsInit({
        app: this.app,
        holder: this.dom.subheader.groups,
        vocab: this.opts.vocab
      }),
      recover: recoverInit({
        app: this.app,
        holder: this.dom.recoverDiv,
        // TODO: ???? may limit the tracked state to only the filter, activeCohort ???
        getState: (appState2) => appState2,
        reactsTo: (action) => action.type != "plot_edit",
        maxHistoryLen: 5
      }),
      about: aboutInit({
        app: this.app,
        subheader: this.dom.subheader.about,
        instanceNum: this.instanceNum,
        aboutOverrides: appState?.termdbConfig?.massNav?.tabs?.about || null,
        selectCohort: appState?.termdbConfig?.selectCohort || null
      }),
      search: searchInit({
        app: this.app,
        subheader: this.dom.subheader.search
      }),
      user: userInit({
        app: this.app,
        subheader: this.dom.subheader.user,
        massSessionDuration: this.opts.massSessionDuration,
        sessionDaysLeft: this.app.opts.sessionDaysLeft ?? null,
        sessionId: this.app.opts.sessionId || null
      })
    });
  }
  reactsTo(action) {
    if (action.type.startsWith("filter")) return true;
    if (action.type.startsWith("cohort")) return true;
    if (action.type.startsWith("tab")) return true;
    if (action.type == "plot_prep") return true;
    if (action.type == "plot_create") return true;
    if (action.type == "plot_delete") return true;
    if (action.type == "app_refresh") return true;
    if (action.type.endsWith("_customTerm")) return true;
    if (action.type.endsWith("_group")) return true;
  }
  getState(appState) {
    return {
      searching: this.searching,
      // for detection of internal state change
      nav: appState.nav,
      activeCohort: appState.activeCohort,
      termdbConfig: appState.termdbConfig,
      filter: appState.termfilter.filter,
      plots: appState.plots,
      groups: appState.groups
    };
  }
  async main() {
    this.dom.tabDiv.style("display", this.state.nav.header_mode === "with_tabs" ? "inline-block" : "none");
    this.dom.tip.hide();
    this.activeTab = this.state.nav.activeTab;
    this.prevCohort = this.activeCohort;
    this.activeCohort = +this.state.activeCohort;
    this.filterUiRoot = getFilterItemByTag(this.state.filter, "filterUiRoot");
    this.cohortFilter = getFilterItemByTag(this.state.filter, "cohortFilter");
    if (this.cohortNames) {
      this.activeCohortName = this.cohortNames[this.activeCohort];
      if (this.activeCohort !== -1)
        this.activeCohortLabel = this.state.termdbConfig.selectCohort.values[this.activeCohort].shortLabel;
    }
    this.filterJSON = JSON.stringify(this.state.filter);
    this.cohortsData = await this.app.vocabApi.getCohortsData();
    if (this.state.nav.header_mode === "with_tabs") {
      if (!(this.activeCohort in this.samplecounts)) {
        this.samplecounts[this.activeCohort] = await this.app.vocabApi.getCohortSampleCount(this.activeCohortName);
      }
      if (!(this.filterJSON in this.samplecounts)) {
        if (!this.filterUiRoot || !this.filterUiRoot.lst.length) {
          this.samplecounts[this.filterJSON] = this.samplecounts[this.activeCohort];
        } else {
          const n = await this.app.vocabApi.getFilteredSampleCount(this.filterJSON);
          this.samplecounts[this.filterJSON] = n;
        }
      }
    }
    this.updateUI();
  }
};
var navInit = getCompInit(TdbNav);
function setRenderers(self) {
  self.initUI = (appState) => {
    const verifiedToken = self.app.vocabApi.verifiedToken;
    const invalidTokenErrorHandling = appState.termdbConfig.invalidTokenErrorHandling;
    if (!verifiedToken && invalidTokenErrorHandling?.affectedCharts?.includes("*"))
      throw new Error(appState.termdbConfig.invalidTokenErrorHandling.errorMessage);
    const header = self.opts.holder.append("div").style("white-space", "nowrap").style("display", "flex").style("align-items", "stretch");
    const massNav = appState.termdbConfig?.massNav || {};
    const titleDiv = header.append("div").style("order", "2").style("align-self", "flex-start").style("font-size", "1.1em").style("margin", "50px 10px 0 0").text(massNav?.title?.text);
    const tabDiv = header.append("div").style("display", "none").style("vertical-align", "bottom");
    const controlsDiv = header.append("div").style("order", "1").style("margin", "10px 10px 10px auto").style("text-align", "right");
    if (self.opts.header_mode === "only_buttons") {
      tabDiv.style("display", "none");
      titleDiv.style("display", "none");
      controlsDiv.style("display", "none");
    }
    self.opts.holder.attr("class", "sjpp-nav");
    self.dom = {
      holder: self.opts.holder,
      header,
      tabDiv,
      controlsDiv,
      searchDiv: controlsDiv.append("div").style("margin", "10px"),
      recoverDiv: controlsDiv.append("div").style("display", "inline-block"),
      pdfDiv: controlsDiv.append("div").style("display", "inline-block").style("padding", "4px").style("vertical-align", "middle"),
      deleteAllDiv: controlsDiv.append("div").style("display", "inline-block").style("padding", "4px").style("vertical-align", "middle"),
      helpDiv: controlsDiv.append("div").style("display", "none"),
      subheaderDiv: self.opts.holder.append("div").style("display", "block").style("border-bottom", "1px solid #000"),
      messageDiv: self.opts.holder.append("div").style("margin", "30px").style("display", "none"),
      titleDiv,
      tip: new Menu({ padding: "5px" })
    };
    icons["trash"](self.dom.deleteAllDiv, {
      handler: self.deletePlots,
      title: "Delete all plots. To revert, click Undo button"
    });
    icons["pdf"](self.dom.pdfDiv, {
      handler: self.opts.downloadPlots,
      title: "Generate a PDF of all the plots opened"
    });
    if (self.opts.header_mode === "with_cohortHtmlSelect") {
      self.dom.cohortStandaloneDiv = header.append("div").style("display", "inline-block").style("margin", "10px").style("vertical-align", "top");
      self.dom.cohortStandaloneDiv.append("label").html("Cohort: ");
      self.dom.cohortSelect = self.dom.cohortStandaloneDiv.append("select").on("change", async function() {
        self.app.dispatch({ type: "cohort_set", activeCohort: +this.value });
      });
      self.dom.cohortSelect.selectAll("option").data(appState.termdbConfig.selectCohort.values).enter().append("option").attr("value", (d, i) => i).property("selected", (d, i) => i === appState.activeCohort).html((d) => d.shortLabel);
    }
    self.dom.subheader = Object.freeze({
      // For either the COHORT or ABOUT tab
      about: self.dom.subheaderDiv.append("div").attr("data-testid", "sjpp-mass-nav-subheader-about").style("display", "none"),
      search: self.dom.subheaderDiv.append("div").attr("data-testid", "sjpp-mass-nav-subheader-search").style("display", "none"),
      groups: self.dom.subheaderDiv.append("div").attr("data-testid", "sjpp-mass-nav-subheader-groups").style("display", "none"),
      charts: self.dom.subheaderDiv.append("div").attr("data-testid", "sjpp-mass-nav-subheader-charts").style("display", "none"),
      filter: self.dom.subheaderDiv.append("div").attr("data-testid", "sjpp-mass-nav-subheader-filter").style("display", "none"),
      user: self.dom.subheaderDiv.append("div").attr("data-testid", "sjpp-mass-nav-subheader-user").style("display", "none")
      // cart: self.dom.subheaderDiv.append('div').style('display', 'none').html('<br/>Cart feature under construction - work in progress<br/>&nbsp;<br/>'),
    });
    if (!massNav.tabs?.about?.hide) {
      self.tabs.push(aboutTab);
      const override = Object.assign({}, massNav.tabs?.about);
      if (appState.termdbConfig?.selectCohort) {
        if (!override.top) override.top = "COHORT";
      } else {
        if (!override.mid) override.mid = self.pickDatasetLabel(appState);
      }
      Object.assign(aboutTab, override);
    }
    if (!massNav.tabs?.charts?.hide) {
      self.tabs.push(chartTab);
      Object.assign(chartTab, massNav.tabs?.charts);
    }
    if (!massNav.tabs?.groups?.hide) {
      self.tabs.push(groupsTab);
      Object.assign(groupsTab, massNav.tabs?.groups);
    }
    if (!massNav.tabs?.filter?.hide) {
      self.tabs.push(filterTab);
      Object.assign(filterTab, massNav.tabs?.filter);
    }
    if (!massNav.tabs?.search?.hide) {
      self.tabs.push(Object.assign({}, searchTab, massNav.tabs?.search));
    }
    if (!massNav.tabs?.user?.hide) {
      const { disabled, disabledMessage } = massNav.tabs?.user || {};
      const top = datasetRequiresAuth(appState.termdbConfig) ? "ACCESS/SESSION" : userTab.top;
      self.tabs.push({ ...userTab, top, disabled, disabledMessage });
    }
    const table = self.dom.tabDiv.append("table").attr("data-testid", "sjpp-nav-tabs-table").style("border-collapse", "collapse").style("height", "100%");
    table.selectAll("tr").data(["top", "mid", "btm"]).enter().append("tr").attr("class", (d, i) => `sjpp-nav-tabs-row-${i}`).style("font-size", (d, i) => i == 1 ? "20px" : "12px").selectAll("td").data(
      (key, i) => self.tabs.map((row, colNum) => {
        return {
          rowNum: i,
          key,
          colNum,
          label: row[key],
          subheader: row.subheader,
          disabled: row.disabled,
          disabledMessage: row.disabledMessage
        };
      })
    ).enter().append("td").attr("class", (d) => `sjpp-nav-tab-col-${d.colNum}`).attr(
      "data-testid",
      (d) => d.key == "top" ? `sjpp-nav-tab-col-${d.label}` : `sjpp-nav-tab-${d.subheader}-${d.key}`
    ).style("display", "none").style("width", "100px").style("padding", (d) => d.rowNum === 0 ? "12px 12px 3px 12px" : "3px 12px").style("text-align", "center").style("border-left", "1px solid #ccc").style("border-right", "1px solid #ccc").style("color", "#aaa").style("opacity", (d) => d.disabled ? 0.5 : 1).style("cursor", (d) => d.disabled ? "not-allowed" : "pointer").attr("title", (d) => d.disabledMessage || "").html((d) => d.label).on("click", (event, d) => {
      self.setTab(event, d);
    }).on("mouseover", (event, d) => {
      self.mouseover(event, d);
    }).on("mouseout", (event, d) => {
      self.mouseout(d);
    });
    self.dom.trs = table.selectAll("tr");
    self.dom.tds = table.selectAll("td");
    self.subheaderKeys = self.tabs.map((d) => d.subheader);
  };
  self.deletePlots = () => {
    const state = self.app.getState();
    const subactions = [];
    for (const plot of state.plots) subactions.push({ type: "plot_delete", id: plot.id });
    self.app.dispatch({ type: "app_refresh", subactions });
  };
  self.updateUI = async () => {
    if (!self.dom.subheaderDiv) return;
    const isUserTab = self.tabs[self.activeTab]?.subheader === "user";
    if (self.activeTab && !isUserTab && self.state.termdbConfig.selectCohort && self.activeCohort == -1) {
      self.dom.subheaderDiv.style("display", "none");
      self.dom.messageDiv.selectAll("text").remove();
      self.dom.messageDiv.style("display", "").text('No cohort selected. Please select a cohort in the "COHORT" tab.');
    } else {
      if (self.dom.subheaderDiv) self.dom.subheaderDiv.style("display", self.activeTab != -1 ? "block" : "none");
      if (self.dom.messageDiv) self.dom.messageDiv.style("display", "none");
    }
    const selectCohort = self.state.termdbConfig.selectCohort;
    const massNav = self.state.termdbConfig.massNav;
    self.dom.searchDiv.style("display", selectCohort && self.activeCohort == -1 ? "none" : "inline-block");
    self.dom.header.style("border-bottom", self.state.nav.header_mode === "with_tabs" ? "1px solid #000" : "");
    self.dom.tds.style("display", "").style("color", (d) => d.colNum == self.activeTab ? activeTabTextColor : inactiveTabTextColor).style(
      "background-color",
      (d) => d.colNum == self.activeTab && self.dom.subheaderDiv.style("display") != "none" ? self.state.termdbConfig.massNav?.activeColor || activeTabBgColor : "transparent"
    ).html(function(d) {
      if (d.key == "top") return this.innerHTML;
      if (d.subheader == "groups") {
        if (d.key == "mid") return self.state.groups.length || "NONE";
        return "";
      }
      if (d.subheader === "charts") {
        const n = self.state.plots.filter((p) => !p.parentId).length;
        if (d.key == "mid") return !n ? "NONE" : n;
        else return "";
      } else if (d.subheader === "about") {
        if (self.activeCohort != -1 && self.activeCohort in self.samplecounts) {
          const aboutMap = {
            top: this.innerHTML,
            mid: self.activeCohortLabel,
            btm: self.samplecounts[self.activeCohort]
          };
          return aboutMap[d.key] || "";
        } else if (!selectCohort) {
          const aboutMap = {
            top: massNav?.tabs?.about?.top || "ABOUT",
            mid: massNav?.tabs?.about?.mid || this.innerHTML,
            btm: massNav?.tabs?.about?.btm || self.samplecounts[self.activeCohort]
          };
          return aboutMap[d.key] || "";
        } else {
          return d.key === "mid" ? "NONE" : this.innerHTML;
        }
      } else if (d.subheader === "filter") {
        const filter = self.filterUiRoot ? self.filterUiRoot : { lst: [] };
        if (filter.lst.length === 0) {
          return d.key === "mid" ? "NONE" : "";
        } else {
          const n = self.samplecounts[self.filterJSON] != void 0 ? "" + self.samplecounts[self.filterJSON] : "";
          return d.key === "mid" ? filter.lst.length : n;
        }
      } else if (d.subheader === "user" && d.key == "btm") {
        return getDaysLeft(self.app.opts.sessionDaysLeft)?.text || "&nbsp;";
      } else {
        return d.key === "mid" ? this.innerHTML : "&nbsp;";
      }
    });
    self.dom.tds.filter((d) => d.subheader == "user" && d.key == "mid").text(
      getUserTabLabel(
        self.state.termdbConfig,
        self.activeCohort,
        !!self.app.vocabApi.hasVerifiedToken(),
        self.app.vocabApi.tokenVerificationPayload
      )
    );
    for (const key in self.dom.subheader) {
      self.dom.subheader[key].style(
        "display",
        self.activeTab == -1 ? "none" : self.tabs[self.activeTab].subheader === key ? "block" : "none"
      );
    }
    if (self.opts.header_mode === "with_cohortHtmlSelect") {
      self.dom.cohortSelect.selectAll("option").property("value", self.activeCohort);
    }
  };
}
function setInteractivity(self) {
  self.setTab = async (event, d) => {
    if (d.disabled) return;
    if (d.colNum === self.activeTab && !self.searching) {
      if (self.activeTab == 0) return;
      self.prevCohort = self.activeCohort;
      await self.updateUI();
      self.app.dispatch({ type: "tab_set", activeTab: -1 });
      return;
    }
    self.activeTab = d.colNum;
    self.searching = false;
    self.app.dispatch({ type: "tab_set", activeTab: self.activeTab });
    const chartsIdx = self.subheaderKeys.indexOf("charts");
    if (self.activeTab == chartsIdx && self.activeCohort != -1 && !self.state.plots.length) {
      const defaultChartType = self.state.termdbConfig.defaultChartType || "dictionary";
      self.app.dispatch({
        type: "plot_create",
        id: getId(),
        config: { chartType: defaultChartType }
      });
    }
  };
  self.mouseover = (event, d) => {
    const defaultActiveColor = self.state.termdbConfig.massNav?.activeColor || activeTabBgColor;
    if (d.subheader == "user" && d.key == "btm") self.components.user?.showDaysLeftTip(event.currentTarget);
    self.dom.tds.style("background-color", (t) => {
      if (t.colNum === d.colNum)
        return self.activeTab == t.colNum ? self.state.termdbConfig.massNav?.activeColorHover || activeTabBgColorHover : inactiveTabBgColorHover;
      return self.activeTab == t.colNum ? defaultActiveColor : "transparent";
    });
  };
  self.mouseout = (d) => {
    if (d.subheader == "user" && d.key == "btm") self.components.user?.hideDaysLeftTip();
    const defaultActiveColor = self.state.termdbConfig.massNav?.activeColor || activeTabBgColor;
    self.dom.tds.style("background-color", (t) => self.activeTab == t.colNum ? defaultActiveColor : "transparent");
  };
  self.pickDatasetLabel = (appState) => {
    const dslabel = appState.vocab.dslabel.toUpperCase();
    return dslabel.length > 10 ? `${dslabel.slice(0, 10)}...` : dslabel;
  };
}

export {
  getId,
  navInit
};
//# sourceMappingURL=chunk-DZGV4GNY.js.map
