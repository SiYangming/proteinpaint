import {
  dtgeneexpression,
  dtssgsea,
  dtdnamethylation,
  dtmetaboliteintensity,
  dtproteomeabundance,
  TermTypeGroups,
  dtTerms
} from "./common.js";
import {
  GENE_VARIANT,
  GENE_EXPRESSION,
  ISOFORM_EXPRESSION,
  SSGSEA,
  DNA_METHYLATION,
  CATEGORICAL,
  INTEGER,
  JUNCTION,
  LIGAND_RECEPTOR,
  FLOAT,
  SNP,
  SNP_LIST,
  SNP_LOCUS,
  CONDITION,
  SURVIVAL,
  SAMPLELST,
  METABOLITE_INTENSITY,
  PROTEOME_ABUNDANCE,
  PSEUDOBULK,
  SINGLECELL_CELLTYPE,
  SINGLECELL_GENE_EXPRESSION,
  SINGLECELL_NUMERIC_VALUE,
  MULTIVALUE,
  DATE,
  TERM_COLLECTION,
  COHORT
} from "#types";
import { TermTypeGroups as TermTypeGroups2 } from "./common.js";
const ROOT_SAMPLE_TYPE = 1;
const DEFAULT_SAMPLE_TYPE = 2;
const NumericModes = {
  continuous: "continuous",
  discrete: "discrete"
};
const dtTermTypes = new Set(dtTerms.map((t) => t.type));
const TermTypes2Dt = {
  [GENE_EXPRESSION]: dtgeneexpression,
  [SSGSEA]: dtssgsea,
  [DNA_METHYLATION]: dtdnamethylation,
  [METABOLITE_INTENSITY]: dtmetaboliteintensity,
  [PROTEOME_ABUNDANCE]: dtproteomeabundance
};
const typeGroup = {
  [CATEGORICAL]: TermTypeGroups.DICTIONARY_VARIABLES,
  [CONDITION]: TermTypeGroups.DICTIONARY_VARIABLES,
  [FLOAT]: TermTypeGroups.DICTIONARY_VARIABLES,
  [INTEGER]: TermTypeGroups.DICTIONARY_VARIABLES,
  [SAMPLELST]: TermTypeGroups.DICTIONARY_VARIABLES,
  [SURVIVAL]: TermTypeGroups.DICTIONARY_VARIABLES,
  [DATE]: TermTypeGroups.DICTIONARY_VARIABLES,
  [MULTIVALUE]: TermTypeGroups.DICTIONARY_VARIABLES,
  [GENE_VARIANT]: TermTypeGroups.MUTATION_CNV_FUSION,
  [SNP]: TermTypeGroups.SNP,
  [SNP_LIST]: TermTypeGroups.SNP_LIST,
  [SNP_LOCUS]: TermTypeGroups.SNP_LOCUS,
  [GENE_EXPRESSION]: TermTypeGroups.GENE_EXPRESSION,
  [ISOFORM_EXPRESSION]: TermTypeGroups.ISOFORM_EXPRESSION,
  [JUNCTION]: TermTypeGroups.SPLICE_JUNCTION,
  [SSGSEA]: TermTypeGroups.SSGSEA,
  [DNA_METHYLATION]: TermTypeGroups.DNA_METHYLATION,
  [METABOLITE_INTENSITY]: TermTypeGroups.METABOLITE_INTENSITY,
  [PROTEOME_ABUNDANCE]: TermTypeGroups.PROTEOME_ABUNDANCE,
  [PSEUDOBULK]: TermTypeGroups.PSEUDOBULK,
  [LIGAND_RECEPTOR]: TermTypeGroups.LIGAND_RECEPTOR,
  [TERM_COLLECTION]: TermTypeGroups.TERM_COLLECTION,
  [SINGLECELL_CELLTYPE]: TermTypeGroups.SINGLECELL_CELLTYPE,
  [SINGLECELL_GENE_EXPRESSION]: TermTypeGroups.SINGLECELL_GENE_EXPRESSION,
  [SINGLECELL_NUMERIC_VALUE]: TermTypeGroups.SINGLECELL_NUMERIC_VALUE,
  [COHORT]: TermTypeGroups.COHORT
};
const nonDictTypes = /* @__PURE__ */ new Set([
  SNP,
  SNP_LIST,
  SNP_LOCUS,
  GENE_EXPRESSION,
  ISOFORM_EXPRESSION,
  JUNCTION,
  SSGSEA,
  DNA_METHYLATION,
  GENE_VARIANT,
  METABOLITE_INTENSITY,
  PROTEOME_ABUNDANCE,
  PSEUDOBULK,
  LIGAND_RECEPTOR,
  SINGLECELL_CELLTYPE,
  SINGLECELL_GENE_EXPRESSION,
  SINGLECELL_NUMERIC_VALUE,
  COHORT
]);
for (const dtTermType of dtTermTypes) {
  nonDictTypes.add(dtTermType);
}
const numericTypes = /* @__PURE__ */ new Set([
  INTEGER,
  FLOAT,
  GENE_EXPRESSION,
  ISOFORM_EXPRESSION,
  JUNCTION,
  SSGSEA,
  DNA_METHYLATION,
  METABOLITE_INTENSITY,
  PROTEOME_ABUNDANCE,
  SINGLECELL_GENE_EXPRESSION,
  SINGLECELL_NUMERIC_VALUE,
  DATE,
  PSEUDOBULK,
  LIGAND_RECEPTOR
]);
const dictionaryNumericTypes = /* @__PURE__ */ new Set([INTEGER, FLOAT, DATE]);
const categoricalTypes = /* @__PURE__ */ new Set([CATEGORICAL, SNP]);
const singleCellTerms = /* @__PURE__ */ new Set([
  SINGLECELL_CELLTYPE,
  SINGLECELL_GENE_EXPRESSION,
  SINGLECELL_NUMERIC_VALUE
  /*PSEUDOBULK*/
]);
function isSingleCellTerm(term) {
  if (!term) return false;
  if (typeof term !== "object") throw new Error("Term is not an object. Did you provide the type instead?");
  return singleCellTerms.has(term.type);
}
function isNumericTerm(term) {
  if (!term) return false;
  return numericTypes.has(term.type);
}
function isNumericTw(tw) {
  if (!tw?.term) return false;
  return isNumericTerm(tw.term) || tw.term.type === TERM_COLLECTION && tw.term.memberType === "numeric" && tw.type === "TermCollectionTWFraction";
}
function isCategoricalTerm(term) {
  if (!term) return false;
  return categoricalTypes.has(term.type);
}
function isDictionaryType(type) {
  return !isNonDictionaryType(type);
}
function isNonDictionaryType(type) {
  if (!type) throw new Error("Type is not defined");
  return nonDictTypes.has(type);
}
function isNumTermCollection(term) {
  if (!term || !term.type) throw new Error("Term or term type is not defined");
  return term.type === TERM_COLLECTION;
}
function equals(t1, t2) {
  if (!t1) throw new Error("First term is not defined ");
  if (!t2) throw new Error("Second term is not defined ");
  if (t1.type !== t2.type) return false;
  if (isDictionaryType(t1.type) && isDictionaryType(t2.type) && t1.type != SAMPLELST) return t1.id === t2.id;
  switch (t1.type) {
    case GENE_EXPRESSION:
      return t1.gene == t2.gene;
    case ISOFORM_EXPRESSION:
      return t1.isoform == t2.isoform;
    case JUNCTION:
      return t1.chr == t2.chr && t1.start == t2.start && t1.stop == t2.stop && t1.strand == t2.strand && // the read count and the IR ratio of a junction are different terms
      t1.measure == t2.measure;
    case SSGSEA:
      return t1.id == t2.id;
    case DNA_METHYLATION:
      return t1.chr == t2.chr && t1.start == t2.start && t1.stop == t2.stop;
    case METABOLITE_INTENSITY:
    case PROTEOME_ABUNDANCE:
      return t1.name == t2.name;
    case LIGAND_RECEPTOR:
      return t1.source == t2.source && t1.target == t2.target && t1.featureType == t2.featureType && t1.feature == t2.feature;
    case GENE_VARIANT:
      return t1.gene == t2.gene || t1.chr == t2.chr && t1.start == t2.start && t1.stop == t2.stop;
    // TO DO: Add more cases
    // case SNP_LIST:
    // case SNP_LOCUS:
    // case SAMPLELST:
    default:
      return false;
  }
}
function trimGvTermCopy(term, q) {
  if (term?.type != GENE_VARIANT) return term;
  delete term.childTerms;
  if (q?.customset) clearGroupsetParentTerms(q.customset);
  const lst = term.groupsetting?.lst;
  if (!lst?.length) return term;
  if (q?.type == "predefined-groupset") {
    const idx = q.predefined_groupset_idx;
    term.groupsetting.lst = lst.map((groupset, i) => i === idx ? groupset : null);
    clearDtTermMnames(term.groupsetting.lst[idx]);
    clearGroupsetParentTerms(term.groupsetting.lst[idx]);
  } else {
    delete term.groupsetting.lst;
  }
  return term;
}
function forEachGvTw(obj, callback) {
  if (!obj || typeof obj != "object") return;
  if (obj.q && obj.term?.type == GENE_VARIANT) callback(obj);
  for (const value of Object.values(obj)) forEachGvTw(value, callback);
}
function trimGvTermsForSave(obj) {
  forEachGvTw(obj, (tw) => {
    delete tw.term.childTerms;
    delete tw.term.groupsetting;
    if (tw.q.customset) clearGroupsetParentTerms(tw.q.customset);
  });
  return obj;
}
function getGvGeneKey(term) {
  const genes = term?.genes?.length ? term.genes : term ? [term] : [];
  const keys = genes.map((gene) => {
    if (getGvGeneKind(gene) == "coord") {
      const region = getGvQueryRegion(gene);
      return region ? `${region.chr}:${region.start + 1}-${region.stop}` : void 0;
    }
    return gene.gene || gene.name;
  }).filter((key) => typeof key == "string" && key);
  if (!keys.length || keys.length != genes.length) return "";
  return keys.sort().join(",");
}
const gvQCacheKeyPrefix = "gv:";
function getGvQCacheKey(term) {
  const key = getGvGeneKey(term);
  return key ? gvQCacheKeyPrefix + key : "";
}
function getGvGeneKind(gene) {
  if (gene?.kind) return gene.kind;
  if (gene?.gene || gene?.name && !gene.chr) return "gene";
  if (gene?.chr) return "coord";
  return void 0;
}
function trimGvQForCache(q) {
  const copy = structuredClone(q);
  delete copy.isAtomic;
  delete copy.hiddenValues;
  delete copy.dtLst;
  if (copy.customset) {
    clearDtTermMnames(copy.customset);
    clearGroupsetParentTerms(copy.customset);
  }
  return copy;
}
function getDtQueryKey(dt) {
  return dtTerms.find((t) => t.dt == dt)?.query;
}
function canQueryDtByRegion(queries, dt) {
  const query = getDtQueryKey(dt);
  return !!query && !!queries?.[query]?.methods?.includes("coord");
}
function getGvQueryRegion(gene) {
  if (!gene?.chr || !Number.isInteger(gene.start) || !Number.isInteger(gene.stop)) return;
  return { chr: gene.chr, start: gene.start, stop: gene.stop };
}
function getGvQueryKey(v) {
  if (v?.gene) return v.gene;
  const r = v?.region;
  return r ? `${r.chr}:${r.start}-${r.stop}` : "";
}
function internGvQueryEntry(v, queries, idxByKey) {
  const key = getGvQueryKey(v);
  if (!key) return false;
  let i = idxByKey.get(key);
  if (i === void 0) {
    i = queries.length;
    const entry = {};
    if (v.gene) entry.gene = v.gene;
    if (v.region) entry.region = v.region;
    queries.push(entry);
    idxByKey.set(key, i);
  }
  v.$q = i;
  delete v.gene;
  delete v.region;
  return true;
}
function restoreGvQueryEntry(v, queries) {
  if (!queries || v?.$q === void 0) return false;
  Object.assign(v, queries[v.$q]);
  delete v.$q;
  return true;
}
function matchesGvQueryEntry(entry, v) {
  if (entry.gene) return entry.gene == v.gene;
  const r = entry.region;
  if (r) return !!v.region && r.chr == v.region.chr && r.start == v.region.start && r.stop == v.region.stop;
  return true;
}
function setGroupsetParentTerms(groupset, term) {
  if (term?.type != GENE_VARIANT) throw "parent of a groupset tvs must be a geneVariant term";
  const parentTerm = structuredClone(term);
  delete parentTerm.childTerms;
  delete parentTerm.groupsetting;
  walkTvs(groupset, (tvs) => {
    if (!dtTermTypes.has(tvs.term?.type)) throw `groupset tvs term is not a dt term`;
    tvs.term.parentTerm = parentTerm;
  });
  return groupset;
}
function clearGroupsetParentTerms(groupset) {
  walkTvs(groupset, (tvs) => {
    if (tvs.term) delete tvs.term.parentTerm;
  });
  return groupset;
}
function hasLegacyGroupsetOrigins(groupset) {
  let found = false;
  walkTvs(groupset, (tvs) => {
    if (tvs.term?.origin) found = true;
  });
  return found;
}
function migrateLegacyTvsOrigins(tvs) {
  if (!tvs?.term) return tvs;
  if (tvs.term.origin && !tvs.origins?.length) tvs.origins = [tvs.term.origin];
  delete tvs.term.origin;
  delete tvs.term.name_noOrigin;
  return tvs;
}
function migrateLegacyGroupsetOrigins(groupset) {
  walkTvs(groupset, migrateLegacyTvsOrigins);
  return groupset;
}
function getOriginLabel(origins, byOrigin) {
  if (!origins?.length || !byOrigin) return "";
  if (origins.length == Object.keys(byOrigin).length) return "";
  return origins.map((origin) => byOrigin[origin]?.label || origin).join(", ");
}
function getTermLabelSuffix(term, q) {
  const labels = [q?.originLabel, term?.sampleTypeLabel].filter(Boolean);
  return labels.length ? ` (${labels.join(", ")})` : "";
}
function setGroupsetOrigins(groupset, byDt, seed) {
  walkTvs(groupset, (tvs) => {
    const origins = resolveDtOrigins(byDt, tvs.term?.dt, seed);
    if (origins) tvs.origins = origins;
    else delete tvs.origins;
  });
  return groupset;
}
function resolveDtOrigins(byDt, dt, seed) {
  const byOrigin = byDt?.[dt]?.byOrigin;
  if (!byOrigin) return;
  const seeded = seed?.filter((origin) => origin in byOrigin);
  return seeded?.length ? seeded : Object.keys(byOrigin);
}
function walkTvs(obj, fn) {
  if (!obj || typeof obj != "object") return;
  if (obj.type == "tvs" && obj.tvs) {
    fn(obj.tvs);
    return;
  }
  for (const k in obj) walkTvs(obj[k], fn);
}
function getDtsFromGroups(groups) {
  const dts = /* @__PURE__ */ new Set();
  for (const group of groups) {
    for (const dt of getDtsFromFilter(group.filter)) dts.add(dt);
  }
  return [...dts];
}
function getDtsFromFilter(filter) {
  const dts = /* @__PURE__ */ new Set();
  for (const item of filter.lst) {
    if (item.type == "tvslst") {
      for (const dt of getDtsFromFilter(item)) dts.add(dt);
    } else {
      dts.add(item.tvs.term.dt);
    }
  }
  return dts;
}
function clearDtTermMnames(obj) {
  walkTvs(obj, (tvs) => {
    if (tvs.term) delete tvs.term.mnames;
  });
  return obj;
}
function getBin(lst, value) {
  let bin = lst.findIndex(
    (b) => b.startunbounded && value < b.stop || b.startunbounded && b.stopinclusive && value == b.stop
  );
  if (bin == -1)
    bin = lst.findIndex(
      (b) => b.stopunbounded && value > b.start || b.stopunbounded && b.startinclusive && value == b.start
    );
  if (bin == -1)
    bin = lst.findIndex(
      (b) => value > b.start && value < b.stop || b.startinclusive && value == b.start || b.stopinclusive && value == b.stop
    );
  return bin;
}
function getTwSampleTypes(tw, ds) {
  const term = tw?.term;
  if (!term) return {};
  const dataSampleTypes = getTermDataSampleTypes(term, ds);
  if (term.sampleTypes) {
    const withData = dataSampleTypes ? term.sampleTypes.filter((type) => dataSampleTypes.includes(Number(type))) : [];
    return { sampleTypes: withData.length ? withData : term.sampleTypes };
  }
  if (dtTermTypes.has(term.type)) {
    if (term.parentTerm.sampleTypes) {
      return { sampleTypes: term.parentTerm.sampleTypes };
    }
  }
  if (ds.cohort.termdb.term2SampleType.has(term.id)) {
    const sampleType = ds.cohort.termdb.term2SampleType.get(term.id);
    if (Number.isInteger(sampleType)) {
      return { sampleTypes: [sampleType] };
    } else if (sampleType && typeof sampleType == "object") {
      if (!Number.isInteger(sampleType.sampleType)) throw new Error("sampleType.sampleType is non-numeric");
      if (!Array.isArray(sampleType.childSampleTypes)) throw new Error("sampleType.childSampleTypes is not array");
      return { sampleTypes: [sampleType.sampleType], childSampleTypes: sampleType.childSampleTypes };
    } else {
      return {};
    }
  }
  if (term.type == "samplelst") {
    const sampleId = Object.values(term.values || {}).find((v) => v?.list?.[0]?.sampleId)?.list[0].sampleId;
    if (sampleId) {
      const sampleType = ds.sampleId2Type.get(Number(sampleId) || sampleId);
      return Number.isInteger(sampleType) ? { sampleTypes: [sampleType] } : {};
    }
  }
  term.sampleTypeLabel = "";
  return { sampleTypes: dataSampleTypes || getDefaultSampleTypes(ds) };
}
function getTermDataSampleTypes(term, ds) {
  const q = ds?.queries;
  if (!q) return;
  const query = termType2query[term.type]?.(q, term);
  return query?.sampleTypes?.length ? query.sampleTypes : void 0;
}
const termType2query = {
  [GENE_EXPRESSION]: (q) => q.geneExpression,
  [ISOFORM_EXPRESSION]: (q) => q.isoformExpression,
  [SSGSEA]: (q) => q.ssGSEA,
  [DNA_METHYLATION]: (q) => q.dnaMethylation,
  [JUNCTION]: (q) => q.junction,
  [LIGAND_RECEPTOR]: (q) => q.singleCell?.LR,
  // a category (cell type) has its own files, thus its own samples; term.id is the category of a term without a gene
  [PSEUDOBULK]: (q, term) => {
    const pseudobulk = q.singleCell?.pseudobulk;
    const category = pseudobulk?.[term.assay]?.[term.memberId]?.categories?.[term.category ?? term.id];
    return category?.sampleTypes?.length ? category : pseudobulk;
  }
};
function getDefaultSampleTypes(ds) {
  const sampleTypes = ds.cohort.termdb.sampleTypes;
  const parents = new Set(Object.values(sampleTypes).map((config) => config.parent_id));
  return Object.keys(sampleTypes).map(Number).filter((type) => Number.isInteger(sampleTypes[type].parent_id) && !parents.has(type));
}
function setQuerySampleTypes(q, sampleIds, ds) {
  const sampleTypes = /* @__PURE__ */ new Set();
  if (ds.sampleId2Type) {
    for (const id of sampleIds) {
      const sampleType = ds.sampleId2Type.get(id);
      if (sampleType != void 0) sampleTypes.add(sampleType);
    }
  }
  q.sampleTypes = [...sampleTypes];
}
const typeMap = {
  categorical: "Categorical",
  condition: "Condition",
  float: "Numerical",
  integer: "Numerical",
  date: "Date",
  geneExpression: "Gene Expression",
  isoformExpression: "Isoform Expression",
  [JUNCTION]: "Splice Junction",
  [LIGAND_RECEPTOR]: "Cell-Cell Communication",
  ssGSEA: "Geneset Expression",
  dnaMethylation: "DNA Methylation",
  geneVariant: "Gene Variant",
  metaboliteIntensity: "Metabolite Intensity",
  proteomeAbundance: "Proteome Abundance",
  proteomeDAP: "Proteome DAP",
  multivalue: "Multi Value",
  singleCellGeneExpression: "Single Cell, Gene Expression",
  singleCellCellType: "Single Cell, Cell Type",
  singleCellNumericValue: "Single Cell, Numeric Value",
  snplocus: "SNP Locus",
  snp: "SNP",
  snplst: "SNP List",
  termCollection: "Term Collection"
};
function termItemType(t) {
  switch (t.type) {
    case JUNCTION:
      return "Splice junction";
    case GENE_EXPRESSION:
    case SINGLECELL_GENE_EXPRESSION:
      return "Gene";
    case ISOFORM_EXPRESSION:
      return "Isoform";
    case SSGSEA:
      return "Gene set";
    case METABOLITE_INTENSITY:
      return "Metabolite";
    // keep adding here
    default:
      return "Variable";
  }
}
function termType2label(type) {
  const s = typeMap[type];
  if (s) return s;
  throw new Error("termType2label(): unknown value");
}
function getDateFromNumber(value) {
  const year = Math.floor(value);
  const january1st = new Date(year, 0, 1);
  const totalDays = getDaysInYear(year);
  const time = Math.round((value - year) * totalDays) * oneDayTime;
  const date = new Date(january1st.getTime() + time);
  return date;
}
const oneDayTime = 24 * 60 * 60 * 1e3;
function getDateStrFromNumber(value) {
  const date = getDateFromNumber(value);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long"
  });
}
function getNumberFromDateStr(str) {
  const date = new Date(str);
  return getNumberFromDate(date);
}
function getNumberFromDate(date) {
  const year = date.getFullYear();
  const january1st = new Date(year, 0, 1);
  const diffDays = (date.getTime() - january1st.getTime()) / oneDayTime;
  const daysTotal = getDaysInYear(year);
  const decimal = diffDays / daysTotal;
  return year + decimal;
}
function getDaysInYear(year) {
  const isLeap = new Date(year, 1, 29).getMonth() === 1;
  const days = isLeap ? 366 : 365;
  return days;
}
export {
  DEFAULT_SAMPLE_TYPE,
  NumericModes,
  ROOT_SAMPLE_TYPE,
  TermTypeGroups2 as TermTypeGroups,
  TermTypes2Dt,
  canQueryDtByRegion,
  clearDtTermMnames,
  dictionaryNumericTypes,
  dtTermTypes,
  equals,
  forEachGvTw,
  getBin,
  getDateFromNumber,
  getDateStrFromNumber,
  getDaysInYear,
  getDefaultSampleTypes,
  getDtQueryKey,
  getDtsFromGroups,
  getGvGeneKey,
  getGvQCacheKey,
  getGvQueryKey,
  getGvQueryRegion,
  getNumberFromDate,
  getNumberFromDateStr,
  getOriginLabel,
  getTermDataSampleTypes,
  getTermLabelSuffix,
  getTwSampleTypes,
  gvQCacheKeyPrefix,
  hasLegacyGroupsetOrigins,
  internGvQueryEntry,
  isCategoricalTerm,
  isDictionaryType,
  isNonDictionaryType,
  isNumTermCollection,
  isNumericTerm,
  isNumericTw,
  isSingleCellTerm,
  matchesGvQueryEntry,
  migrateLegacyGroupsetOrigins,
  migrateLegacyTvsOrigins,
  numericTypes,
  restoreGvQueryEntry,
  setGroupsetOrigins,
  setGroupsetParentTerms,
  setQuerySampleTypes,
  termItemType,
  termType2label,
  trimGvQForCache,
  trimGvTermCopy,
  trimGvTermsForSave,
  typeGroup,
  walkTvs
};
//# sourceMappingURL=terms.js.map
