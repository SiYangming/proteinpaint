import {
  DEFAULT_RINGS,
  LINK,
  RIGHT_W,
  RULE,
  SELECT_STROKE,
  SunburstRenderer,
  TEXT_DARK,
  TEXT_MUTED,
  badge,
  card,
  chartSize,
  icon,
  pill
} from "./chunk-J7VXPUOB.js";
import {
  PlotBase,
  addNewGroup,
  capitalizeFirstLetter,
  closeGroupMenus,
  fillTermWrapper,
  filterJoin,
  getCombinedTermFilter,
  getCurrentCohortChartTypes,
  getGroupFilterOfConditions,
  getNormalRoot,
  getSamplelstTWFromFilters,
  isGroupsDisabled,
  maxGroupsPerVariable,
  renderGroupMenu,
  termsettingInit
} from "./chunk-WUBUTTA3.js";
import {
  Menu
} from "./chunk-OTH5U3FT.js";
import {
  escapeHtml
} from "./chunk-MYV2MMQH.js";
import {
  dofetch3
} from "./chunk-Q5FTV2XM.js";
import {
  getWrappedTvslst
} from "./chunk-GXWHWS7A.js";
import {
  getColors
} from "./chunk-IOMSXWGE.js";
import {
  copyMerge,
  getCompInit
} from "./chunk-ASEZQPPW.js";
import {
  select_default
} from "./chunk-I6Y4O3RR.js";

// plots/sunburst/sunburst.data.ts
function buildTermTree(res, twLst, rootName, colors) {
  const convert = (n, ring, parentPath) => {
    const tw = twLst[ring];
    const category = res.rings[ring].categories[n.key] || { label: n.key };
    const path = [...parentPath, [tw.$id, n.key]];
    const children = (n.children || []).map((c) => convert(c, ring + 1, path));
    const node = {
      name: category.label,
      level: tw.term.name,
      // d3 adds the children to a node's own value, so it holds only the samples that end here
      value: n.count - children.reduce((s, c) => s + c.count, 0),
      count: n.count,
      id: JSON.stringify(path),
      ring,
      key: n.key,
      category
    };
    const color = ring == 0 && colors?.[n.key] || category.color;
    if (color) node.color = color;
    if (children.length) node.children = children;
    return node;
  };
  return { name: rootName, value: 0, count: res.total, children: res.nodes.map((n) => convert(n, 0, [])) };
}
function categoryFilterItem(tw, category) {
  if (category.filter) return structuredClone(category.filter);
  if (!category.tvs) throw `no filter for category '${category.label}' of ${tw.term.name}`;
  return { type: "tvs", tvs: { term: tw.term, ...structuredClone(category.tvs) } };
}
function wedgeFilter(path, twLst) {
  const lst = path.map((n) => categoryFilterItem(twLst[n.ring], n.category));
  return { type: "tvslst", in: true, join: lst.length > 1 ? "and" : "", lst };
}
function selectionFilter(paths, twLst) {
  if (!paths.length) throw "no wedge selected";
  if (paths.length == 1) return wedgeFilter(paths[0], twLst);
  return { type: "tvslst", in: true, join: "or", lst: paths.map((p) => wedgeFilter(p, twLst)) };
}
function selectionName(paths, maxLen = 60) {
  const names = paths.length == 1 ? paths[0].map((n) => n.name).join(" \u203A ") : paths.map((p) => p[p.length - 1].name).join(" or ");
  return names.length > maxLen ? names.slice(0, maxLen - 1) + "\u2026" : names;
}
function allowedSampleTypes(otherTwLst, sampleTypes) {
  if (!sampleTypes || Object.keys(sampleTypes).length < 2) return;
  const parent = (t) => {
    const p = sampleTypes[t]?.parent_id;
    return p === null || p === void 0 ? void 0 : String(p);
  };
  const ancestors = (t) => {
    const lst = [];
    for (let p = parent(t); p !== void 0 && !lst.includes(p); p = parent(p)) lst.push(p);
    return lst;
  };
  const types = otherTwLst.map((tw) => tw.term?.sample_type).filter((t) => t !== null && t !== void 0 && sampleTypes[t]).map(String);
  const below = types.filter((t) => parent(t) !== void 0);
  if (!below.length) return;
  const deepest = below.reduce((a, b) => ancestors(b).length > ancestors(a).length ? b : a);
  const descendants = Object.keys(sampleTypes).filter((t) => ancestors(t).includes(deepest));
  return [...ancestors(deepest), deepest, ...descendants].map(Number);
}

// plots/sunburst/SunburstChart.ts
var STAT_SAMPLES = "Samples";
var STAT_SELECTED = "Selected samples";
var RING_STEP = 6;
var RING_LINE = "#cbd5e1";
var SunburstChart = class {
  constructor(opts) {
    this.twLst = [];
    /** selected wedges by node id, in selection order */
    this.selected = /* @__PURE__ */ new Map();
    /** note shown in the selection card after a group or a variable is created */
    this.createdNote = "";
    /** the counted unit, from the server */
    this.unit = { one: "sample", many: "samples" };
    /** number of the latest update(), so that the response of an earlier one that arrives later is dropped */
    this.updateId = 0;
    /** whether the available data of the selection, or of all samples when no wedge is selected, is shown; a
     *  change of the selection hides it */
    this.dataShown = false;
    /** explore: the selected wedges are one group; compare: the groups of groupOf are compared */
    this.mode = "explore";
    /** the group of each selected wedge, by node id; a newly selected wedge has a group of its own */
    this.groupOf = /* @__PURE__ */ new Map();
    /** key of the next new group; groups are ordered by their keys, the order they were made in */
    this.nextGroup = 0;
    this.app = opts.app;
    this.beforeLaunch = opts.beforeLaunch;
    const getApp = () => this.app;
    this.host = {
      // the app may be replaced, e.g. by a test
      get app() {
        return getApp();
      },
      state: { termfilter: {}, currentCohortChartTypes: [] },
      tip2: new Menu({ padding: "0px", testid: "sjpp-sunburst-data-menu" }),
      tip3: new Menu({ padding: "0px" }),
      launch: (config) => this.launchPlot(config)
    };
    this.moveMenu = new Menu({ padding: "0px", testid: "sjpp-sunburst-move-menu" });
    const holder = opts.holder;
    const errdiv = holder.append("div").attr("class", "sja_errorbar").style("display", "none");
    const loadingDiv = holder.append("div").style("display", "none").style("padding", "24px").text("Loading ...");
    const noteDiv = holder.append("div").style("font-size", ".85em").style("color", TEXT_MUTED).style("margin-bottom", "6px");
    const chartHolder = holder.append("div").attr("data-testid", "sjpp-sunburst-chart");
    this.renderer = new SunburstRenderer({
      holder: chartHolder,
      unit: this.unit,
      rootName: "All samples",
      statLabels: [STAT_SAMPLES, STAT_SELECTED],
      pathCard: false,
      gap: opts.gap,
      rings: opts.rings,
      hooks: {
        onClick: (d, event) => this.onWedgeClick(d, event),
        isSelected: (d) => this.selected.has(d.data.id),
        cursor: (d) => d.children ? "zoom-in" : "pointer",
        tooltip: (d, box) => this.tooltip(d, box),
        onFocus: () => {
          this.renderStats();
          this.renderSidebar();
          this.renderSelectFocus();
          this.markShownRings();
        }
      }
    });
    const rings = card(this.renderer.dom.left, "Rings");
    rings.body.attr("data-testid", "sjpp-sunburst-rings");
    const selectFocus = this.renderer.addControl().attr("data-testid", "sjpp-sunburst-select-focus").on("click", () => {
      const f = this.renderer.focus;
      if (f?.depth && !this.selectedAncestor(f)) this.toggle(f);
    });
    this.dom = {
      errdiv,
      loadingDiv,
      noteDiv,
      rings,
      sel: card(this.renderer.dom.right, "Selected wedges"),
      selectFocus
    };
  }
  /** fetch and draw the counts of the rings; with no rings, an empty chart and `emptyNote`. Resolves true
   *  when drawn, false when the request failed (the error is shown), and undefined when a later update
   *  replaced this one, which then has its own outcome */
  async update(arg, emptyNote = "") {
    this.closeDataPicker();
    const id = ++this.updateId;
    this.twLst = arg.twLst;
    this.groupFilter = arg.groupFilter;
    this.dom.errdiv.style("display", "none");
    this.dom.noteDiv.text("");
    if (!this.twLst.length) {
      this.dom.loadingDiv.style("display", "none");
      this.clearSelection();
      this.renderer.setTree({ name: this.renderer.opts.rootName, children: [] });
      this.dom.noteDiv.text(emptyNote);
      return true;
    }
    try {
      this.dom.loadingDiv.style("display", "");
      const res = await fetchSunburst({
        genome: arg.genome,
        dslabel: arg.dslabel,
        twLst: this.twLst,
        filter: getNormalRoot(arg.termfilter?.filter),
        filter0: arg.termfilter?.filter0
      });
      if (id != this.updateId) return;
      this.dom.loadingDiv.style("display", "none");
      this.render(res, arg.colors);
      return true;
    } catch (e) {
      if (id != this.updateId) return;
      this.dom.loadingDiv.style("display", "none");
      this.dom.errdiv.style("display", "").text(e?.message || String(e));
      if (e instanceof Error) console.error(e);
      return false;
    }
  }
  render(res, colors) {
    this.setUnit(res.unit || { one: "sample", many: "samples" });
    if (res.noFirstRingValue) {
      const n = res.noFirstRingValue;
      this.dom.noteDiv.text(
        `${n.toLocaleString()} ${n == 1 ? this.unit.one : this.unit.many} with ${noValue(this.twLst[0])} ${n == 1 ? "is" : "are"} not shown.`
      );
    }
    const focusId = this.renderer.focus?.data.id;
    const selectedIds = [...this.selected.keys()];
    this.renderer.setTree(buildTermTree(res, this.twLst, this.renderer.opts.rootName, colors));
    const byId = new Map(this.renderer.root.descendants().map((d) => [d.data.id, d]));
    this.selected = new Map(selectedIds.filter((id) => byId.has(id)).map((id) => [id, byId.get(id)]));
    for (const id of this.groupOf.keys()) if (!this.selected.has(id)) this.groupOf.delete(id);
    this.renderer.refresh();
    const focus = focusId && byId.get(focusId);
    if (focus?.children) this.renderer.zoomTo(focus);
    else this.renderSidebar();
  }
  /** wording of the counted unit: centre, stat box titles, tooltip and the create-group action */
  setUnit(unit) {
    this.unit = unit;
    this.renderer.opts.unit = unit;
    this.renderer.opts.rootName = `All ${unit.many}`;
    this.renderer.setStatTitle(STAT_SAMPLES, capitalizeFirstLetter(unit.many));
    this.renderer.setStatTitle(STAT_SELECTED, `Selected ${unit.many}`);
  }
  /** SELECT above the chart, for the wedge at the centre (which cannot be clicked) */
  renderSelectFocus() {
    const f = this.renderer.focus;
    const el = this.dom.selectFocus;
    if (!f?.depth) {
      el.style("display", "none");
      return;
    }
    const anc = this.selectedAncestor(f);
    const on = this.selected.has(f.data.id);
    el.style("display", "").style("opacity", anc ? 0.35 : 1).style("cursor", anc ? "default" : "pointer").style("color", on ? SELECT_STROKE : TEXT_MUTED).attr("title", anc ? `Included in the selected ${anc.data.name}` : null).html(
      on ? `${icon('<polyline points="5 12 10 17 19 7"/>')}SELECTED \xB7 ${escapeHtml(f.data.name.toUpperCase())}` : `${icon('<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>')}SELECT ${escapeHtml(
        f.data.name.toUpperCase()
      )}`
    );
  }
  /************ rings box ************/
  /** a line of the Rings box, indented by its ring, with an elbow from the line above */
  ringRow(level) {
    const row = this.dom.rings.body.append("div").style("position", "relative").style("margin", "2px 0").style("margin-left", `${level * RING_STEP}px`);
    if (level) {
      row.append("div").style("position", "absolute").style("left", `${-RING_STEP + 4}px`).style("top", "-6px").style("width", `${RING_STEP - 6}px`).style("height", "18px").style("border-left", `1px solid ${RING_LINE}`).style("border-bottom", `1px solid ${RING_LINE}`).style("border-bottom-left-radius", "4px");
    }
    return row;
  }
  /** the line of ring i: its number, which is marked while the ring is in the chart (markShownRings),
   *  then a slot for the caller's term pill or name */
  ringLine(i) {
    const row = this.ringRow(i).attr("class", "sjpp-sunburst-ring").style("display", "flex").style("align-items", "center").style("gap", "4px");
    row.append("span").attr("class", "sjpp-sunburst-ringnum").style("font-size", ".8em").style("width", "14px").style("flex", "0 0 auto").style("padding-left", "4px").style("border-left", "3px solid transparent").style("border-radius", "2px").text(i + 1);
    return row;
  }
  /** px height of the scrolled list of selected wedges: beside the chart, and no shorter than beside a
   *  chart of two rings */
  listMaxHeight() {
    return Math.max(this.renderer.size, chartSize(DEFAULT_RINGS)) - 200;
  }
  /** mark the rings shown around the current centre: a bar beside the ring number, which is bold */
  markShownRings() {
    const first = this.renderer.focus?.depth || 0;
    const shown = (i) => i >= first && i < first + this.renderer.rings;
    this.dom.rings.body.selectAll(".sjpp-sunburst-ring").attr("title", (_, i) => shown(i) ? "Shown in the chart" : null).select(".sjpp-sunburst-ringnum").style("border-left-color", (_, i) => shown(i) ? LINK : "transparent").style("color", (_, i) => shown(i) ? TEXT_DARK : TEXT_MUTED).style("font-weight", (_, i) => shown(i) ? "bold" : "normal");
  }
  /************ selection ************/
  /** the selected ancestor that already contains a wedge, if any */
  selectedAncestor(d) {
    for (let a = d.parent; a?.depth; a = a.parent) if (this.selected.has(a.data.id)) return a;
  }
  toggle(d) {
    if (!d.depth) return;
    const id = d.data.id;
    this.createdNote = "";
    if (this.selected.has(id)) this.unselect(id);
    else {
      if (this.selectedAncestor(d)) return;
      for (const [k, n] of this.selected) if (n.ancestors().includes(d)) this.unselect(k);
      this.selected.set(id, d);
      this.groupOf.set(id, this.nextGroup++);
    }
    this.refreshSelection();
  }
  unselect(id) {
    this.selected.delete(id);
    this.groupOf.delete(id);
  }
  clearSelection() {
    this.selected.clear();
    this.groupOf.clear();
  }
  refreshSelection() {
    this.dataShown = false;
    this.renderer.refresh();
    this.renderStats();
    this.renderSidebar();
    this.renderSelectFocus();
  }
  /** wedge paths from the first ring, in selection order */
  selectedPaths() {
    return [...this.selected.values()].map(pathOf);
  }
  selectedCount() {
    let n = 0;
    for (const d of this.selected.values()) n += d.value || 0;
    return n;
  }
  renderStats() {
    const r = this.renderer;
    r.setStats(
      /* @__PURE__ */ new Map([
        [STAT_SAMPLES, r.focus.value || 0],
        [STAT_SELECTED, this.selectedCount()]
      ])
    );
  }
  /************ interaction ************/
  onWedgeClick(d, event) {
    if (event?.shiftKey || !d.children) this.toggle(d);
    else this.renderer.zoomTo(d);
  }
  tooltip(d, box) {
    const line = (text, color = "#6b7280") => box.append("div").style("color", color).text(text);
    line(d.data.level);
    const total = this.renderer.root.value || 0;
    const pct = total ? ` (${(100 * (d.value || 0) / total).toFixed(1)}%)` : "";
    const s = box.append("div").style("color", "#374151");
    s.append("span").text(`${capitalizeFirstLetter(this.unit.many)}: `);
    s.append("b").text((d.value || 0).toLocaleString());
    s.append("span").text(pct);
    const ended = d.data.value || 0;
    const next = this.twLst[d.data.ring + 1];
    if (d.children && ended && next) line(`${ended.toLocaleString()} with ${noValue(next)}`);
    const note = (text, color) => box.append("div").style("margin-top", "4px").style("color", color).text(text);
    const anc = this.selectedAncestor(d);
    if (anc) note(`Included in the selected ${anc.data.name}`, TEXT_MUTED);
    else if (this.selected.has(d.data.id))
      note(d.children ? "click to zoom in \xB7 shift-click to deselect" : "click to deselect", LINK);
    else note(d.children ? "click to zoom in \xB7 shift-click to select" : "click to select", LINK);
  }
  /** the selected-wedges card: with two or more wedges, the toggle between exploring them as one group and
   *  comparing their groups; one line per wedge with its path and count, under its group when compared; the
   *  available data of the group or groups; and the create-group or create-variable action as the footer */
  renderSidebar() {
    this.closeDataPicker();
    if (!this.dataShown) this.setRightWidth(RIGHT_W);
    const sel = this.dom.sel;
    const { title, headRight, body } = sel;
    headRight.selectAll("*").remove();
    body.selectAll("*").remove();
    headRight.style("margin-bottom", "8px");
    const n = this.selected.size;
    title.text(n ? "Selected wedges" : "No wedges selected");
    if (n) {
      pill(headRight).text(n);
      headRight.append("span").style("font-size", "11px").style("color", LINK).style("cursor", "pointer").text("Clear").on("click", () => {
        this.clearSelection();
        this.refreshSelection();
      });
    }
    if (n > 1) this.renderModeToggle(body);
    const grouped = n > 1 && this.mode == "compare";
    const list = body.append("div").attr("data-testid", "sjpp-sunburst-wedges");
    if (!grouped) list.style("max-height", `${this.listMaxHeight()}px`).style("overflow-y", "auto");
    if (!n) {
      list.append("div").style("font-size", "0.85em").style("color", TEXT_MUTED).style("padding", "4px 0").text("Shift-click a wedge, click an outermost one, or zoom into one and click SELECT above the chart.");
    }
    if (grouped) this.renderGroups(list);
    else for (const [id, d] of this.selected) this.wedgeRow(list, id, d);
    const count = this.selectedCount();
    void this.renderData(body, count);
    this.renderFooter(body, count);
  }
  /** Explore together | Compare */
  renderModeToggle(holder) {
    const wrap = holder.append("div").attr("data-testid", "sjpp-sunburst-mode").attr("role", "radiogroup").attr("aria-label", "Use the selected wedges").style("display", "flex").style("margin", "0 0 8px 0").style("border", `1px solid ${RULE}`).style("border-radius", "999px").style("overflow", "hidden");
    const modes = [
      ["explore", "Explore together", "Use the selected wedges as one group"],
      ["compare", "Compare", "Compare groups of the selected wedges"]
    ];
    for (const [mode, label, tip] of modes) {
      const on = this.mode == mode;
      wrap.append("button").attr("data-testid", `sjpp-sunburst-mode-${mode}`).attr("role", "radio").attr("aria-checked", String(on)).attr("title", tip).style("flex", "1 1 0").style("border", "none").style("padding", "4px 8px").style("font-size", "12px").style("cursor", "pointer").style("background", on ? SELECT_STROKE : "white").style("color", on ? "#fff" : TEXT_DARK).text(label).on("click", () => this.setMode(mode));
    }
  }
  setMode(mode) {
    if (mode == this.mode) return;
    this.mode = mode;
    this.createdNote = "";
    this.renderSidebar();
  }
  /** a section per compared group with its wedges, each a drop target for a wedge, then the target for a new
   *  group when a group has more than one wedge */
  renderGroups(list) {
    const groups = this.compareGroups();
    for (const g of groups) {
      const section = list.append("div").attr("data-testid", `sjpp-sunburst-group-${g.letter}`).style("margin", "4px 0 6px 0").style("padding", "2px 0 2px 6px").style("border-left", `3px solid ${g.color}`).style("border-radius", "4px");
      this.dropTarget(section, g.key);
      const head = section.append("div").style("display", "flex").style("justify-content", "space-between").style("gap", "8px").style("font-size", "0.8em").style("color", TEXT_MUTED);
      head.append("span").style("font-weight", 600).style("color", g.color).text(`Group ${g.letter}`);
      head.append("span").text(this.renderer.unitText(g.sampleCount));
      for (const d of g.nodes) this.wedgeRow(section, d.data.id, d, g);
    }
    if (groups.some((g) => g.nodes.length > 1)) {
      const zone = list.append("div").attr("data-testid", "sjpp-sunburst-new-group").style("margin", "4px 0").style("padding", "6px").style("border", `1px dashed ${RULE}`).style("border-radius", "6px").style("font-size", "0.75em").style("text-align", "center").style("color", TEXT_MUTED).text("Drag a wedge here for a new group");
      this.dropTarget(zone);
    }
    if (groups.length < 2)
      list.append("div").attr("data-testid", "sjpp-sunburst-one-group").style("font-size", "0.8em").style("color", TEXT_MUTED).text("Put the wedges in at least two groups to compare them.");
  }
  /** a line of a selected wedge: its badge, path and count, and the remove button; when compared, first the
   *  badge of its group, which moves it to another group, and it can be dragged to another group */
  wedgeRow(list, id, d, group) {
    const path = d.ancestors().reverse().slice(1).map((a) => a.data.name);
    const row = list.append("div").attr("class", "sjpp-sunburst-selected-wedge").style("display", "flex").style("align-items", "center").style("gap", "8px").style("padding", "3px 6px").style("margin", "2px 0").style("border-radius", "6px").on("mouseenter", (event) => {
      select_default(event.currentTarget).style("background", "#f3f4f6").select(".sjpp-sunburst-remove").style("opacity", 1);
    }).on("mouseleave", (event) => {
      select_default(event.currentTarget).style("background", "transparent").select(".sjpp-sunburst-remove").style("opacity", 0);
    });
    if (group) {
      row.attr("draggable", "true").style("cursor", "grab").on("dragstart", (event) => {
        this.dragId = id;
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData("text/plain", d.data.name);
          setRowDragImage(event, event.currentTarget);
        }
      }).on("dragend", () => this.dragId = void 0);
      row.append("button").attr("class", "sjpp-sunburst-move").attr("title", `Group ${group.letter}; click to move to another group`).attr("aria-label", `${d.data.name} is in group ${group.letter}; move to another group`).style("flex", "0 0 auto").style("width", "20px").style("height", "20px").style("padding", "0").style("border", "none").style("border-radius", "50%").style("background", group.color).style("color", "#fff").style("font-size", "11px").style("font-weight", "bold").style("cursor", "pointer").text(group.letter).on("click", (event) => this.showMoveMenu(event.currentTarget, id));
    }
    badge(row, d.data.name, this.renderer.color(d), 24);
    const text = row.append("div").style("flex", "1 1 auto").style("min-width", "0").style("line-height", "1.2");
    text.append("div").style("font-size", "0.9em").style("color", TEXT_DARK).style("overflow", "hidden").style("text-overflow", "ellipsis").style("white-space", "nowrap").attr("title", path.join(" \u203A ")).text(path.join(" \u203A "));
    text.append("div").style("font-size", "0.7em").style("color", "#6b7280").text(this.renderer.unitText(d.value || 0));
    row.append("span").attr("class", "sjpp-sunburst-remove").style("opacity", 0).style("cursor", "pointer").style("color", "#9ca3af").style("font-size", "0.85em").attr("title", "Remove").text("\u2715").on("click", () => {
      this.unselect(id);
      this.refreshSelection();
    });
  }
  /** the groups that a wedge can move to: each other group, and a new one unless the wedge is alone in its group */
  showMoveMenu(anchor, id) {
    const menu = this.moveMenu;
    menu.clear().showunder(anchor);
    const from = this.groupOf.get(id);
    const groups = this.compareGroups();
    const option = (text, key) => menu.d.append("div").attr("class", "sja_menuoption sja_sharp_border").attr("role", "button").attr("tabindex", 0).text(text).on("click", () => this.moveToGroup(id, key));
    for (const g of groups) if (g.key != from) option(`Move to group ${g.letter}: ${g.title}`, g.key);
    if (groups.find((g) => g.key == from).nodes.length > 1) option("Move to a new group");
  }
  /** move a wedge to the group of `key`, or to a new group */
  moveToGroup(id, key) {
    this.moveMenu.hide();
    if (!this.selected.has(id)) return;
    this.groupOf.set(id, key ?? this.nextGroup++);
    this.createdNote = "";
    this.renderSidebar();
  }
  /** the element takes a dragged wedge into the group of `key`, or a new group */
  dropTarget(el, key) {
    el.on("dragover", (event) => {
      if (!this.dragId) return;
      event.preventDefault();
      el.style("background", "#eef2ff");
    }).on("dragleave", (event) => {
      if (!el.node().contains(event.relatedTarget)) el.style("background", null);
    }).on("drop", (event) => {
      event.preventDefault();
      event.stopPropagation();
      el.style("background", null);
      const id = this.dragId;
      this.dragId = void 0;
      if (id && (key === void 0 || this.groupOf.get(id) != key)) this.moveToGroup(id, key);
    });
  }
  /** Create group of the explored wedges, or Create variable of the compared groups */
  renderFooter(body, count) {
    const n = this.selected.size;
    const canCreate = n > 0 && !isGroupsDisabled(this.app.vocabApi.termdbConfig);
    if (!canCreate && !this.createdNote) return;
    const footer = body.append("div").style("margin-top", "10px").style("padding-top", "10px").style("border-top", `1px solid ${RULE}`);
    if (canCreate) {
      if (this.effectiveMode() == "compare") {
        const k = this.compareGroups().length;
        pill(footer, { button: true }).attr("data-testid", "sjpp-sunburst-create-variable").text(`Create variable with ${k} groups`).on("click", () => this.createVariable());
      } else {
        pill(footer, { button: true }).attr("data-testid", "sjpp-sunburst-create-group").text(`Create group of ${this.renderer.unitText(count)}`).on("click", () => this.createGroup());
      }
    }
    if (this.createdNote) {
      footer.append("div").style("font-size", "0.8em").style("color", TEXT_MUTED).style("margin-top", "6px").text(this.createdNote);
    }
  }
  /** "Show available data", then the shared menu of the one group or the compared groups: its analyses, and how
   *  many of the samples have each kind of data, whose rows open a plot of the data. With no wedge selected,
   *  the one group is all samples of the plot */
  async renderData(body, count) {
    const div = body.append("div").attr("data-testid", "sjpp-sunburst-group-data").style("margin-top", "10px").style("padding-top", "10px").style("border-top", `1px solid ${RULE}`);
    if (!this.dataShown) {
      pill(div, { button: true }).attr("data-testid", "sjpp-sunburst-show-data").style("cursor", "pointer").text("Show available data").on("click", () => {
        this.dataShown = true;
        this.renderSidebar();
      });
      return;
    }
    const mode = this.effectiveMode();
    const head = div.append("div").style("display", "flex").style("justify-content", "space-between").style("align-items", "center").style("gap", "8px").style("margin-bottom", "6px");
    head.append("span").attr("data-testid", "sjpp-sunburst-data-title").style("white-space", "nowrap").style("font-size", "0.95em").style("font-weight", 600).style("color", TEXT_DARK).text(
      mode == "compare" ? `Compare ${this.compareGroups().length} groups` : this.selected.size ? capitalizeFirstLetter(this.renderer.unitText(count)) : `All ${this.unit.many}`
    );
    head.append("button").attr("data-testid", "sjpp-sunburst-hide-data").style("flex", "0 0 auto").style("font-size", "11px").style("padding", "1px 10px").style("border", `1px solid ${RULE}`).style("border-radius", "10px").style("background", "white").style("color", LINK).style("cursor", "pointer").text("Hide \u25B4").on("click", () => this.hideData());
    const holder = div.append("div").attr("data-testid", "sjpp-sunburst-group-menu").style("font-size", "0.95em");
    try {
      this.refreshHost();
      const groups = this.compareGroups();
      const drawn = mode == "explore" ? renderGroupMenu({ holder, host: this.host, mode, filter: this.plotFilter() }) : renderGroupMenu({
        holder,
        host: this.host,
        mode,
        samplelstTW: this.compareTW(),
        labels: Object.fromEntries(groups.map((g) => [g.name, g.letter]))
      });
      holder.select("[data-testid=sjpp-group-menu-options]").style("font-size", "0.85em");
      await drawn;
      this.fitCounts(holder);
    } catch (e) {
      holder.append("div").attr("class", "sja_errorbar").text(e?.message || String(e));
    }
  }
  /** widen the column of the card to fit the counts table, whose columns of compared groups may be wider than
   *  the column; narrow it back, down to its default width, when the table needs less */
  fitCounts(holder) {
    const table = holder.select("[data-testid=sjpp-group-data-availability] table").node();
    if (!table) return;
    const box = table.parentElement;
    const style = getComputedStyle(box);
    const room = box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const right = this.renderer.dom.right.node();
    const over = Math.ceil(table.getBoundingClientRect().width - room);
    this.setRightWidth(Math.max(RIGHT_W, right.getBoundingClientRect().width + over));
  }
  setRightWidth(width) {
    this.renderer.dom.right.style("flex-basis", `${width}px`);
  }
  /** the app state that the shared menu of the groups reads */
  refreshHost() {
    const state = this.app.getState();
    this.host.state = {
      termfilter: state.termfilter || {},
      currentCohortChartTypes: getCurrentCohortChartTypes(state),
      matrixplots: this.app.vocabApi.termdbConfig?.matrixplots
    };
  }
  closeDataPicker() {
    closeGroupMenus(this.host);
    this.moveMenu?.hide();
  }
  hideData() {
    this.dataShown = false;
    this.renderSidebar();
  }
  /** compare when chosen and the wedges are in two or more groups; else the wedges are one group */
  effectiveMode() {
    return this.mode == "compare" && this.selected.size > 1 && this.compareGroups().length > 1 ? "compare" : "explore";
  }
  /** the compared groups, in the order they were made: the wedges of each, in selection order, with the
   *  filter of the wedges and the plot's own filter */
  compareGroups() {
    const byKey = /* @__PURE__ */ new Map();
    for (const [id, d] of this.selected) {
      const key = this.groupOf.get(id);
      if (!byKey.has(key)) byKey.set(key, []);
      byKey.get(key).push(d);
    }
    const keys = [...byKey.keys()].sort((a, b) => a - b);
    const colors = getColors(Math.max(keys.length, 3));
    return keys.map((key, i) => {
      const nodes = byKey.get(key);
      const paths = nodes.map(pathOf);
      const letter = groupLetter(i);
      const title = selectionName(paths);
      return {
        key,
        letter,
        title,
        name: `${letter}: ${title}`,
        nodes,
        filter: filterJoin(
          [selectionFilter(paths, this.twLst), this.groupFilter].filter((f) => f?.lst?.length)
        ),
        sampleCount: nodes.reduce((n, d) => n + (d.value || 0), 0),
        color: colors(String(i))
      };
    });
  }
  /** the compared groups as a samplelst tw, each with the global filter, as the server resolves a group by its
   *  own filter alone; first the control, then the case of a differential analysis */
  compareTW() {
    const termfilter = this.app.getState().termfilter || {};
    const groups = this.compareGroups();
    return getSamplelstTWFromFilters(
      groups.map((g) => ({
        name: g.name,
        color: g.color,
        sampleCount: g.sampleCount,
        filter: filterJoin([g.filter, termfilter.filter].filter((f) => f?.lst?.length)),
        filter0: termfilter.filter0
      })),
      groups.map((g) => g.title).join(" vs ")
    );
  }
  /** the filter of the selected samples: the selection with the plot's own filter; with no wedge selected, the
   *  plot's own filter alone, which is empty when the plot has none. A plot that is given it as its own filter
   *  joins the global filter to it */
  plotFilter() {
    const paths = this.selectedPaths();
    const filters = [paths.length ? selectionFilter(paths, this.twLst) : void 0, this.groupFilter];
    return filterJoin(filters.filter((f) => f?.lst?.length)) || getWrappedTvslst();
  }
  async launchPlot(config) {
    try {
      await this.beforeLaunch?.();
      await this.app.dispatch({ type: "plot_create", config });
    } catch (e) {
      this.dom.errdiv.style("display", "").text(e?.message || String(e));
    }
  }
  /** one group of the union of the selected wedges, added to the GROUPS tab; the group also has the
   *  plot's own filter, which the counts are of. The global filter is joined where the group is used */
  createGroup() {
    const paths = this.selectedPaths();
    if (!paths.length) return;
    try {
      const name = selectionName(paths);
      const groups = this.app.getState().groups || [];
      const filter = getGroupFilterOfConditions([this.groupFilter, selectionFilter(paths, this.twLst)]);
      addNewGroup(this.app, filter, groups, name);
      this.clearSelection();
      this.createdNote = `Group "${name}" added; find it in the GROUPS tab.`;
      this.refreshSelection();
    } catch (e) {
      this.dom.errdiv.style("display", "").text(e?.message || String(e));
    }
  }
  /** a custom variable of the compared groups, listed in the GROUPS tab and usable in any chart */
  async createVariable() {
    try {
      const k = this.compareGroups().length;
      if (k > maxGroupsPerVariable) throw `A variable can be made from up to ${maxGroupsPerVariable} groups`;
      const tw = this.compareTW();
      const taken = new Set((this.app.getState().customTerms || []).map((t) => t.name));
      let name = tw.term.name;
      for (let i = 1; taken.has(name); i++) name = `${tw.term.name} ${i}`;
      tw.term.name = name;
      await this.app.vocabApi.addCustomTerm({ name, tw });
      this.clearSelection();
      this.createdNote = `Variable "${name}" added; find it in the GROUPS tab.`;
      this.refreshSelection();
    } catch (e) {
      this.dom.errdiv.style("display", "").text(e?.message || String(e));
    }
  }
  destroy() {
    this.closeDataPicker();
    this.host.tip2.destroy();
    this.host.tip3.destroy();
    this.moveMenu.destroy();
    this.renderer?.destroy();
  }
};
function pathOf(d) {
  return d.ancestors().reverse().slice(1).map((a) => a.data);
}
function setRowDragImage(event, row) {
  const box = row.getBoundingClientRect();
  const copy = row.cloneNode(true);
  copy.style.position = "fixed";
  copy.style.top = "-1000px";
  copy.style.left = "0";
  copy.style.width = `${box.width}px`;
  copy.style.boxSizing = "border-box";
  copy.style.background = "#f3f4f6";
  copy.style.pointerEvents = "none";
  document.body.appendChild(copy);
  event.dataTransfer.setDragImage(copy, event.clientX - box.left, event.clientY - box.top);
  setTimeout(() => copy.remove(), 0);
}
function groupLetter(i) {
  return String.fromCharCode(65 + i % 26) + (i >= 26 ? String(Math.floor(i / 26) + 1) : "");
}
function noValue(tw) {
  const values = tw.term.values || {};
  const hidden = Object.keys(tw.q?.hiddenValues || {}).some((k) => !values[k]?.uncomputable);
  return `no ${hidden ? "or a hidden " : ""}${tw.term.name} value`;
}
async function fetchSunburst(body) {
  const res = await dofetch3("termdb/sunburst", { body });
  if (res?.error) throw res.error;
  if (!res?.nodes) throw "invalid response from termdb/sunburst";
  return res;
}

// plots/sunburst/sunburst.ts
var RING_CHOICES = [1, 2, 3];
var Sunburst = class _Sunburst extends PlotBase {
  constructor(opts, api) {
    super(opts, api);
    this.twLst = [];
    /** the rings the Rings box shows, to rebuild its pills only when they change */
    this.ringsShown = "";
    /** the Rings box pills and their main() argument without the filter, which follows the state */
    this.ringPills = [];
    /** the rings and filters of the shown counts, to re-fetch only when they change (not when only the
     *  number of shown rings does) */
    this.countsShown = "";
    this.type = _Sunburst.type;
    if (this.opts.header)
      this.opts.header.style("padding-left", "7px").style("color", "rgb(85, 85, 85)").html("Sunburst");
  }
  static {
    this.type = "sunburst";
  }
  getState(appState) {
    const config = appState.plots.find((p) => p.id === this.id);
    if (!config) throw `No plot with id='${this.id}' found`;
    return {
      config,
      // global mass filter combined with this plot's local filter
      termfilter: getCombinedTermFilter(appState, config.filter),
      genome: appState.vocab.genome,
      dslabel: appState.vocab.dslabel,
      sunburst: appState.termdbConfig?.sunburst || {}
    };
  }
  async init() {
    const holder = this.opts.holder.append("div").attr("data-testid", "sjpp-sunburst-holder").style("white-space", "normal").style("padding", "10px");
    this.chart = new SunburstChart({ holder, app: this.app });
    this.chart.dom.rings.box.append("style").text(".sjpp-sunburst-ringpill > div:nth-child(4) { display: none !important; }");
    this.visibleRingsSelect = this.chart.dom.rings.headRight.append("select").attr("data-testid", "sjpp-sunburst-visible-rings").attr("aria-label", "Rings shown around the centre").attr("title", "Rings shown around the centre").style("font-size", ".8em").style("margin-bottom", "8px").on(
      "change",
      (event) => this.app.dispatch({
        type: "plot_edit",
        id: this.id,
        config: { settings: { sunburst: { visibleRings: Number(event.target.value) } } }
      })
    );
    for (const n of RING_CHOICES) this.visibleRingsSelect.append("option").attr("value", n).text(`Show ${n}`);
  }
  async main() {
    const config = this.state.config;
    this.twLst = config.twLst || [];
    const visibleRings = config.settings.sunburst.visibleRings;
    this.visibleRingsSelect.property("value", visibleRings);
    this.chart.renderer.setRings(visibleRings);
    await this.renderRings();
    const sig = JSON.stringify([this.twLst.map((tw) => [tw.$id, tw.q]), this.state.termfilter, config.filter]);
    if (sig == this.countsShown) return;
    this.countsShown = sig;
    const drawn = await this.chart.update(
      {
        genome: this.state.genome,
        dslabel: this.state.dslabel,
        twLst: this.twLst,
        termfilter: this.state.termfilter,
        groupFilter: config.filter,
        colors: this.state.sunburst.colors
      },
      "Add a ring in the Rings box to draw the sunburst."
    );
    if (drawn === false && this.countsShown == sig) this.countsShown = "";
  }
  /************ rings box ************/
  /** one line per ring: its number and a term pill, whose menu switches, edits or removes the
   *  term; then + Add ring. Rebuilt only when the rings change; otherwise the pills get the current
   *  filter, which their term pickers use */
  async renderRings() {
    const twLst = this.twLst;
    const filter = this.state.termfilter?.filter;
    const sig = JSON.stringify(twLst.map((tw) => [tw.$id, tw.q]));
    if (sig == this.ringsShown) {
      await Promise.all(this.ringPills.map(({ pill: pill2, arg }) => pill2.main({ ...arg, filter })));
      return;
    }
    this.ringsShown = sig;
    this.ringPills = [];
    this.chart.dom.rings.body.selectAll("*").remove();
    const disable_terms = twLst.map((tw) => tw.term);
    const sampleTypes = this.app.vocabApi.termdbConfig?.sampleTypes;
    const edit = (lst) => this.app.dispatch({ type: "plot_edit", id: this.id, config: { twLst: lst } });
    for (const [i, tw] of twLst.entries()) {
      const pillDiv = this.chart.ringLine(i).append("div").attr("class", "sjpp-sunburst-ringpill").style("min-width", "0").style("overflow", "hidden").style("white-space", "nowrap").style("font-size", ".9em").style("text-overflow", "ellipsis").attr("title", tw.term.name);
      const others = twLst.filter((_, j) => j != i);
      const p = await this.ringPill(
        pillDiv,
        (newTw) => {
          const lst = twLst.slice();
          if (newTw?.term) lst[i] = newTw;
          else lst.splice(i, 1);
          edit(lst);
        },
        allowedSampleTypes(others, sampleTypes)
      );
      this.ringPills.push({ pill: p, arg: { term: tw.term, q: tw.q, $id: tw.$id, disable_terms } });
    }
    const addDiv = this.chart.ringRow(twLst.length).style("margin-top", "6px").append("div").style("margin-left", "21px");
    const add = await this.ringPill(
      addDiv,
      (newTw) => {
        if (newTw?.term) edit([...twLst, newTw]);
      },
      allowedSampleTypes(twLst, sampleTypes),
      "+ Add ring"
    );
    this.ringPills.push({ pill: add, arg: { term: null, q: null, disable_terms } });
    await Promise.all(this.ringPills.map(({ pill: pill2, arg }) => pill2.main({ ...arg, filter })));
    this.chart.markShownRings();
  }
  /** a ring term pill; `sampleTypes` limits the terms it offers (see allowedSampleTypes) */
  async ringPill(holder, callback, sampleTypes, placeholder) {
    return await termsettingInit({
      holder,
      vocabApi: this.app.vocabApi,
      usecase: { target: "sunburst", ...sampleTypes ? { sampleTypes } : {} },
      // the full term name; a name too long for the box is clipped, with the name as its tooltip
      abbrCutoff: 1e3,
      menuOptions: "*",
      numericEditMenuVersion: ["discrete"],
      defaultQ4fillTW: { numeric: { mode: "discrete" } },
      ...placeholder ? { placeholder } : {},
      debug: this.app.opts.debug,
      callback
    });
  }
  destroy() {
    this.chart?.destroy();
  }
};
async function getPlotConfig(opts, app) {
  const config = {
    chartType: "sunburst",
    settings: {
      sunburst: { visibleRings: app.vocabApi.termdbConfig?.sunburst?.visibleRings ?? DEFAULT_RINGS }
    }
  };
  copyMerge(config, opts);
  const visibleRings = config.settings.sunburst.visibleRings;
  if (!RING_CHOICES.includes(visibleRings))
    throw `invalid sunburst visibleRings ${JSON.stringify(visibleRings)}, must be one of ${RING_CHOICES.join(", ")}`;
  if (!config.twLst) config.twLst = structuredClone(app.vocabApi.termdbConfig?.sunburst?.twLst || []);
  config.twLst = await Promise.all(
    config.twLst.map((tw) => fillTermWrapper(tw, app.vocabApi, { numeric: { mode: "discrete" } }))
  );
  return config;
}
var sunburstInit = getCompInit(Sunburst);
var componentInit = sunburstInit;

export {
  SunburstChart,
  getPlotConfig,
  sunburstInit,
  componentInit
};
//# sourceMappingURL=chunk-NEFTZDSW.js.map
