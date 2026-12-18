import { mclass } from "./common.js";
import { matchesGvQueryEntry } from "./terms.js";
const statusClasses = /* @__PURE__ */ new Set(["WT", "Blank"]);
function unsupported(what) {
  return `tw.q.variantFilter does not support ${what}, which qualifies a sample rather than an individual variant. Use a groupset (q.type='custom-groupset') for a sample-level filter.`;
}
function validateVariantFilter(filter, term) {
  if (!filter) return;
  if (filter.type != "tvslst") throw `tw.q.variantFilter.type must be 'tvslst'`;
  if (!Array.isArray(filter.lst) || !filter.lst.length) throw "tw.q.variantFilter.lst[] is empty";
  if (filter.lst.length > 1 && filter.join != "and" && filter.join != "or")
    throw `tw.q.variantFilter.join must be 'and' or 'or' when lst[] has more than one item`;
  const dts = term?.childTerms?.length ? new Set(term.childTerms.map((t) => t.dt)) : null;
  for (const item of filter.lst) {
    if (item.type == "tvslst") {
      validateVariantFilter(item, term);
      continue;
    }
    if (item.type != "tvs") throw `unexpected tw.q.variantFilter item.type='${item.type}'`;
    const tvs = item.tvs;
    if (!tvs) throw "missing tvs of a tw.q.variantFilter item";
    if (!Number.isInteger(tvs.term?.dt)) throw "tw.q.variantFilter tvs.term must be a dt term, with an integer .dt";
    if (dts && !dts.has(tvs.term.dt))
      throw `tw.q.variantFilter tvs.term.dt=${tvs.term.dt} is not a dt of term '${term.name}'`;
    if (!Array.isArray(tvs.values) || !tvs.values.length) throw "tw.q.variantFilter tvs.values[] is empty";
    for (const v of tvs.values) {
      if (!v.key) throw "a tw.q.variantFilter tvs.values[] entry is missing .key";
      if (statusClasses.has(v.key))
        throw `tw.q.variantFilter cannot select the '${v.key}' class, which is a testing status and not a variant`;
      if (v.partnerBreakpointRange) throw unsupported("partnerBreakpointRange");
    }
    if (tvs.genotype && tvs.genotype != "variant") throw unsupported(`genotype='${tvs.genotype}'`);
    if (tvs.mcount && tvs.mcount != "any") throw unsupported(`mcount='${tvs.mcount}'`);
    if (tvs.mafFilter) throw unsupported("mafFilter");
    if (tvs.continuousCnv) throw unsupported("continuousCnv");
    if (tvs.selfBreakpointRange) throw unsupported("selfBreakpointRange");
  }
}
function getTvsOrigins(tvs) {
  return tvs.origins?.length ? tvs.origins : void 0;
}
function getFilterScope(filter, scope = /* @__PURE__ */ new Set()) {
  for (const item of filter.lst) {
    if (item.type == "tvslst") {
      getFilterScope(item, scope);
      continue;
    }
    const origins = getTvsOrigins(item.tvs);
    if (origins) for (const origin of origins) scope.add(`${item.tvs.term.dt}:${origin}`);
    else scope.add(`${item.tvs.term.dt}:*`);
  }
  return scope;
}
function isInScope(v, scope) {
  return scope.has(`${v.dt}:*`) || scope.has(`${v.dt}:${v.origin || ""}`);
}
function matchTvs(v, tvs) {
  let match = false;
  const origins = getTvsOrigins(tvs);
  if (v.dt == tvs.term.dt && (!origins || origins.includes(v.origin))) {
    match = tvs.values.some((e) => e.key == v.class && (!e.mname || e.mname == v.mname && matchesGvQueryEntry(e, v)));
  }
  return tvs.isnot ? !match : match;
}
function matchFilter(v, filter) {
  const lst = filter.type == "tvslst" ? filter.lst : [filter];
  let numMatched = 0;
  for (const item of lst) {
    const matched = item.type == "tvslst" ? matchFilter(v, item) : matchTvs(v, item.tvs);
    if (matched) numMatched++;
    if (filter.join == "or" && numMatched) break;
  }
  const pass = filter.join == "or" ? numMatched > 0 : numMatched == lst.length;
  return filter.in === false ? !pass : pass;
}
function filterVariantValues(values, filter) {
  if (!filter || !values) return values;
  const scope = getFilterScope(filter);
  const kept = [];
  const annotated = /* @__PURE__ */ new Set();
  const dropped = /* @__PURE__ */ new Map();
  for (const v of values) {
    if (!isInScope(v, scope)) continue;
    const key = `${v.dt}:${v.origin || ""}`;
    if (statusClasses.has(v.class) || matchFilter(v, filter)) {
      kept.push(v);
      annotated.add(key);
    } else if (!dropped.has(key)) {
      dropped.set(key, v);
    }
  }
  for (const [key, v] of dropped) {
    if (annotated.has(key)) continue;
    const wt = { dt: v.dt, class: "WT", label: mclass.WT.label };
    if (v.gene) wt.gene = v.gene;
    if (v.origin) wt.origin = v.origin;
    kept.push(wt);
  }
  return kept;
}
function variantFilterLabel(filter, mclassOverride, maxItems = 3) {
  if (!filter) return "";
  const entries = [];
  collect(filter, false);
  function collect(f, negated) {
    const flipped = f.in === false ? !negated : negated;
    for (const item of f.lst) {
      if (item.type == "tvslst") collect(item, flipped);
      else if (flipped === !!item.tvs.isnot) entries.push(...item.tvs.values);
    }
  }
  if (!entries.length) return "";
  const classes = mclass;
  const names = [
    ...new Set(entries.map((e) => e.mname || mclassOverride?.[e.key]?.label || classes[e.key]?.label || e.key))
  ];
  return names.length > maxItems ? `${names.slice(0, maxItems).join("/")}\u2026` : names.join("/");
}
export {
  filterVariantValues,
  validateVariantFilter,
  variantFilterLabel
};
//# sourceMappingURL=geneVariantFilter.js.map
