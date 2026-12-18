import {
  getActiveCohortStr
} from "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/profile/form3.ts
var EMPTY_MESSAGE = "No templates are currently available for this cohort.";
var VALID_CHARTS = /* @__PURE__ */ new Set(["heatmap", "stacked_bar", "thermometer"]);
var IMPRESSION_SUFFIX = "__Impression";
function assertTemplateMapping(x) {
  const fail = (msg) => {
    throw new Error(`template3 mapping invalid: ${msg}`);
  };
  if (!x || typeof x !== "object") fail("not an object");
  const m = x;
  if (!m.templates || typeof m.templates !== "object") fail("missing templates dictionary");
  for (const [key, t] of Object.entries(m.templates)) {
    if (!t || typeof t.label !== "string" || !t.label) fail(`template ${key} missing label`);
    if (!VALID_CHARTS.has(t.chart)) fail(`template ${key} has invalid chart ${JSON.stringify(t.chart)}`);
  }
  if (!m.legend?.forms || typeof m.legend.forms !== "object") fail("missing legend.forms");
  if (!Array.isArray(m.modules)) fail("modules is not an array");
  for (const mod of m.modules) {
    if (!mod.name) fail("a module is missing name");
    for (const field of ["color", "textColor"]) {
      if (!/^#[0-9A-Fa-f]{6}$/.test(mod[field] || "")) fail(`module ${mod.name} has invalid ${field}`);
    }
    if (!Array.isArray(mod.domains) || !mod.domains.length) fail(`module ${mod.name} has no domains`);
    for (const d of mod.domains) {
      if (!d.domain) fail(`module ${mod.name} has a domain missing its name`);
      for (const code of d.forms || []) {
        if (!m.legend.forms[code]) fail(`form code ${code} in ${d.domain} not in legend.forms`);
      }
      for (const key of Object.keys(d.templates || {})) {
        if (!m.templates[key]) fail(`domain ${d.domain} references unknown template ${key}`);
      }
    }
  }
}
function buildTemplateView(mapping) {
  return mapping.modules.map((mod) => ({
    name: mod.name,
    color: mod.color,
    textColor: mod.textColor,
    domains: mod.domains.map((d) => ({
      domain: d.domain,
      templates: Object.keys(d.templates).map((key) => ({ key, meta: mapping.templates[key] }))
    }))
  }));
}
var CHART_LABELS = {
  heatmap: "Heat map",
  stacked_bar: "Stacked Bar Chart",
  thermometer: "Thermometer"
};
async function makeChartBtnMenu(holder, chartsInstance, _chartType) {
  const termdbConfig = chartsInstance.app.vocabApi.termdbConfig;
  const cohortKey = getActiveCohortStr(chartsInstance.state);
  const mapping = termdbConfig?.plotConfigByCohort?.[cohortKey]?.template3;
  const showMessage = (text, color) => holder.append("div").style("padding", "15px").style("color", color).style("font-style", "italic").text(text);
  if (!mapping) return void showMessage(EMPTY_MESSAGE, "#777");
  try {
    assertTemplateMapping(mapping);
  } catch (e) {
    return void showMessage(e.message, "#c00");
  }
  const modules = buildTemplateView(mapping);
  if (!modules.length) return void showMessage(EMPTY_MESSAGE, "#777");
  const vocabApi = chartsInstance.app.vocabApi;
  const cohortValuelst = termdbConfig?.selectCohort?.values?.[chartsInstance.state.activeCohort]?.keys || null;
  const cohortPlots = termdbConfig?.plotConfigByCohort?.[cohortKey] || {};
  const formsOptions = cohortPlots.profileForms?.options || [];
  const optionByTemplateKey = /* @__PURE__ */ new Map();
  const templateKeyBySubtype = /* @__PURE__ */ new Map();
  for (const o of formsOptions) {
    if (!o.templateKey) continue;
    optionByTemplateKey.set(o.templateKey, { name: o.name, subtype: o.subtype, hasSC: o.hasSC });
    if (o.subtype) templateKeyBySubtype.set(o.subtype, o.templateKey);
  }
  const container = holder.append("div").attr("class", "sjpp-templates3").style("max-width", "560px");
  const loading = container.append("div").style("padding", "15px").style("color", "#777").text("Loading\u2026");
  let moduleIdMap;
  const getModuleIdMap = () => {
    if (!moduleIdMap)
      moduleIdMap = (async () => {
        const root = await vocabApi.getTermChildren({ __tree_isroot: true }, cohortValuelst);
        const components = (root?.lst || []).filter((c) => !c.isleaf);
        const perComponent = await Promise.all(
          components.map((c) => vocabApi.getTermChildren({ id: c.id }, cohortValuelst))
        );
        const map = /* @__PURE__ */ new Map();
        for (const res of perComponent) for (const mod of res?.lst || []) map.set(mod.name, mod.id);
        return map;
      })();
    return moduleIdMap;
  };
  const moduleDataById = /* @__PURE__ */ new Map();
  const getModuleData = async (moduleName) => {
    const moduleId = (await getModuleIdMap()).get(moduleName);
    if (!moduleId) return;
    let p = moduleDataById.get(moduleId);
    if (!p) {
      p = (async () => {
        const res = await vocabApi.getTermChildren({ id: moduleId }, cohortValuelst);
        const domainIdByName = /* @__PURE__ */ new Map();
        let impressionId;
        for (const t of res?.lst || []) {
          domainIdByName.set(t.name, t.id);
          if (String(t.id).endsWith(IMPRESSION_SUFFIX)) impressionId = t.id;
        }
        return { domainIdByName, impressionId };
      })();
      moduleDataById.set(moduleId, p);
    }
    return p;
  };
  const formsKeysByDomainId = /* @__PURE__ */ new Map();
  const getDomainFormsKeys = (domainId) => {
    let p = formsKeysByDomainId.get(domainId);
    if (!p) {
      p = (async () => {
        const [twLst, children] = await Promise.all([
          vocabApi.getMultivalueTWs({ parent_id: domainId }),
          vocabApi.getTermChildren({ id: domainId }, cohortValuelst)
        ]);
        const keys = /* @__PURE__ */ new Set();
        for (const tw of twLst || []) {
          const key = tw?.term?.subtype && templateKeyBySubtype.get(tw.term.subtype);
          if (key) keys.add(key);
        }
        for (const t of children?.lst || []) {
          if (t.type == "multivalue" || !t.subtype) continue;
          const key = templateKeyBySubtype.get(t.subtype);
          if (key && optionByTemplateKey.get(key)?.hasSC) keys.add(key);
        }
        return keys;
      })();
      formsKeysByDomainId.set(domainId, p);
    }
    return p;
  };
  const dispatch = (config) => {
    chartsInstance.dom.tip.hide();
    chartsInstance.app.dispatch({ type: "plot_create", id: (+/* @__PURE__ */ new Date()).toString(16), config });
  };
  const openPlot = (domainId, activeTab) => dispatch({
    chartType: "profileForms",
    activeCohort: chartsInstance.state.activeCohort,
    tw: { term: { id: domainId } },
    ...activeTab ? { activeTab } : {}
  });
  const unresolvedNames = [];
  let rendered;
  try {
    rendered = (await Promise.all(
      modules.map(async (mod) => {
        const md = await getModuleData(mod.name);
        if (!md) {
          unresolvedNames.push(`module "${mod.name}"`);
          return { name: mod.name, color: mod.color, textColor: mod.textColor, domains: [] };
        }
        const domains = (await Promise.all(
          mod.domains.map(async (d) => {
            const domainId = md.domainIdByName.get(d.domain);
            const builtTemplates = d.templates.filter((t) => t.meta.status !== "NEW");
            const hasFormsTemplate = builtTemplates.some((t) => optionByTemplateKey.has(t.key));
            if (hasFormsTemplate && !domainId) unresolvedNames.push(`domain "${mod.name} / ${d.domain}"`);
            const formsKeys = hasFormsTemplate && domainId ? await getDomainFormsKeys(domainId) : /* @__PURE__ */ new Set();
            const chips = [];
            for (const { key, meta } of builtTemplates) {
              const option = optionByTemplateKey.get(key);
              if (option) {
                if (domainId && formsKeys.has(key))
                  chips.push({
                    label: `${meta.label} \xB7 ${CHART_LABELS[meta.chart] || meta.chart}`,
                    title: `Open ${meta.label} for ${d.domain}`,
                    onClick: () => openPlot(domainId, option.name)
                  });
              } else if (meta.chart === "thermometer" && md.impressionId) {
                const impressionId = md.impressionId;
                chips.push({
                  label: `${meta.label} \xB7 ${CHART_LABELS[meta.chart] || meta.chart}`,
                  title: `Open ${meta.label} for ${mod.name}`,
                  onClick: () => openPlot(impressionId)
                });
              }
            }
            return { domain: d.domain, chips };
          })
        )).filter((d) => d.chips.length);
        return { name: mod.name, color: mod.color, textColor: mod.textColor, domains };
      })
    )).filter((mod) => mod.domains.length);
  } catch (e) {
    loading.remove();
    console.error(e);
    return void showMessage(`Templates could not be loaded: ${e instanceof Error ? e.message : e}`, "#c00");
  }
  loading.remove();
  if (unresolvedNames.length)
    console.warn(`Templates 3: mapping names not found in the termdb: ${unresolvedNames.join(", ")}`);
  if (!rendered.length) return void showMessage(EMPTY_MESSAGE, "#777");
  const sections = [];
  container.append("input").attr("type", "search").attr("placeholder", "Search domains").style("width", "100%").style("box-sizing", "border-box").style("margin", "4px 0 8px").style("padding", "4px 8px").on("input", function() {
    const q = this.value.trim().toLowerCase();
    for (const { header, rows } of sections) {
      let anyShown = false;
      for (const { searchText, row } of rows) {
        const shown = !q || searchText.includes(q);
        row.style("display", shown ? "" : "none");
        anyShown ||= shown;
      }
      header.style("display", anyShown ? "" : "none");
    }
  });
  const listDiv = container.append("div").style("max-height", "65vh").style("overflow-y", "auto");
  const makeChip = (parent, chip) => parent.append("button").attr("type", "button").attr("class", "sja_filter_tag_btn").style("border", "none").style("font-family", "inherit").style("margin", "0 4px 4px 0").style("padding", "2px 9px").style("font-size", ".85em").style("border-radius", "6px").style("background-color", "#cfe2f3").style("color", "black").style("cursor", "pointer").attr("title", chip.title).text(chip.label).on("click", chip.onClick);
  for (const mod of rendered) {
    const header = listDiv.append("div").style("margin", "10px 0 4px").style("padding", "4px 8px").style("border-radius", "4px").style("background-color", mod.color).style("color", mod.textColor).style("font-weight", "bold").text(mod.name);
    const section = { header, rows: [] };
    sections.push(section);
    for (const d of mod.domains) {
      const row = listDiv.append("div").style("display", "flex").style("flex-wrap", "wrap").style("align-items", "baseline").style("gap", "6px").style("padding", "2px 8px 2px 14px");
      section.rows.push({ searchText: `${mod.name} ${d.domain}`.toLowerCase(), row });
      row.append("div").style("min-width", "190px").style("font-size", ".9em").text(d.domain);
      const btns = row.append("div");
      for (const chip of d.chips) makeChip(btns, chip);
    }
  }
}
export {
  assertTemplateMapping,
  buildTemplateView,
  makeChartBtnMenu
};
//# sourceMappingURL=form3-TC6WFPI2.js.map
