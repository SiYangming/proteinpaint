import { isNumericTerm } from "./terms.js";
import { TermTypes, SINGLECELL_CELLTYPE, SINGLECELL_GENE_EXPRESSION, ISOFORM_EXPRESSION } from "#types";
const graphableTypes = /* @__PURE__ */ new Set([
  "categorical",
  "integer",
  "float",
  "condition",
  "survival",
  "snplst",
  "snplocus",
  "geneVariant",
  "samplelst",
  "geneExpression",
  ISOFORM_EXPRESSION,
  "dtcnv",
  "dtsnvindel",
  "dtfusion",
  "dtsv",
  "date",
  TermTypes.SSGSEA,
  TermTypes.DNA_METHYLATION,
  TermTypes.METABOLITE_INTENSITY,
  TermTypes.PROTEOME_ABUNDANCE,
  TermTypes.PSEUDOBULK,
  TermTypes.JUNCTION,
  TermTypes.LIGAND_RECEPTOR,
  SINGLECELL_GENE_EXPRESSION,
  SINGLECELL_CELLTYPE,
  TermTypes.SINGLECELL_NUMERIC_VALUE,
  TermTypes.SNP,
  TermTypes.TERM_COLLECTION,
  TermTypes.COHORT,
  TermTypes.MULTIVALUE
]);
function isUsableTerm(term, _usecase, termdbConfig, ds) {
  const usecase = _usecase || {};
  if (typeof ds?.usecase?.[usecase.target] == "function") {
    return ds.usecase[usecase.target](term, usecase);
  }
  const uses = /* @__PURE__ */ new Set();
  const child_types = term.child_types || [];
  switch (usecase.target) {
    case "barchart":
    case "violin":
    case "boxplot":
    case "summary": {
      const excluded = usecase.detail == "term2" ? ["survival", "multivalue"] : ["survival"];
      if (term.type && !excluded.includes(term.type)) uses.add("plot");
      if (hasAllowedChildTypes({ child_types, excluded_types: excluded })) uses.add("branch");
      return uses;
    }
    case "summaryInput":
      if (usecase.detail === "term2" || usecase.detail == "term0") {
        const excluded = usecase.detail === "term2" ? ["survival", "multivalue"] : ["survival"];
        if (term.type && !excluded.includes(term.type)) uses.add("plot");
        if (hasAllowedChildTypes({ child_types, excluded_types: excluded })) uses.add("branch");
        return uses;
      } else {
        if (graphableTypes.has(term.type)) uses.add("plot");
        if (!term.isleaf) uses.add("branch");
        return uses;
      }
    case "matrix":
      if (term.type) uses.add("plot");
      if (!term.isleaf) uses.add("branch");
      return uses;
    case "table":
      if (usecase.detail == "term") uses.add("plot");
      if (child_types.length > 1) uses.add("branch");
      return uses;
    case "sampleScatter":
      if (usecase.detail == "numeric") {
        if (isNumericTerm(term)) {
          uses.add("plot");
        }
        if (hasNumericChild(child_types)) uses.add("branch");
      } else {
        if (graphableTypes.has(term.type) && term.type != "multivalue") uses.add("plot");
        if (!term.isleaf) uses.add("branch");
      }
      return uses;
    case "runChart2":
      if (usecase.detail == "date" || usecase.detail == "xtw") {
        if (term.type == "date") {
          uses.add("plot");
        }
        if (child_types.includes("date")) uses.add("branch");
      } else if (usecase.detail == "numeric") {
        if (isNumericTerm(term) && term.type != "date") {
          uses.add("plot");
        }
        if (hasNumericChild(child_types)) uses.add("branch");
      } else {
        if (graphableTypes.has(term.type) && term.type != "multivalue") uses.add("plot");
        if (!term.isleaf) uses.add("branch");
      }
      return uses;
    case "numericDictTermCluster":
      if (!usecase.detail?.exclude?.includes(term.id)) {
        if (isNumericTerm(term)) {
          uses.add("plot");
        }
        if (hasNumericChild(child_types)) {
          uses.add("branch");
        }
      }
      return uses;
    case "termCollections":
      if (usecase.detail?.termIds?.includes(term.id)) uses.add("plot");
      if (usecase.detail?.branchIds?.includes(term.id)) uses.add("branch");
      return uses;
    case "profileForms":
      if (!term.isleaf) {
        const ancestors = term.id.split("__").length;
        if (ancestors == 3) {
          uses.add("plot");
        } else if (ancestors < 3) uses.add("branch");
      }
      return uses;
    // case 'boxplot':
    // 	if (term.type == 'float' || term.type == 'integer') uses.add('plot')
    // 	if (usecase.detail === 'term2' && hasNumericChild(child_types)) uses.add('branch')
    // 	return uses
    case "cuminc":
      if (usecase.detail == "term") {
        if (term.type == "condition") uses.add("plot");
        if (child_types.includes("condition")) uses.add("branch");
        return uses;
      }
      if (usecase.detail === "term2" || usecase.detail == "term0") {
        if (term.type && term.type != "condition" && term.type != "survival" && term.type != "multivalue")
          uses.add("plot");
        if (hasAllowedChildTypes({
          child_types,
          excluded_types: ["condition", "survival", "multivalue"]
        }))
          uses.add("branch");
        return uses;
      }
      return uses;
    case "survival":
      if (usecase.detail == "term") {
        if (term.type == "survival") uses.add("plot");
        if (child_types.includes("survival")) uses.add("branch");
        return uses;
      }
      if (usecase.detail === "term2" || usecase.detail == "term0") {
        if (term.type && term.type != "survival" && term.type != "multivalue") uses.add("plot");
        if (hasAllowedChildTypes({ child_types, excluded_types: ["survival", "multivalue"] })) uses.add("branch");
        return uses;
      }
      return uses;
    case "regression":
      if (usecase.detail == "outcome") {
        if (usecase.regressionType == "linear") {
          if (term.type == "float" || term.type == "integer") uses.add("plot");
          if (hasNumericChild(child_types)) uses.add("branch");
          return uses;
        }
        if (usecase.regressionType == "logistic") {
          if (term.type && term.type != "survival" && term.type != "multivalue") uses.add("plot");
          if (hasAllowedChildTypes({ child_types, excluded_types: ["survival", "multivalue"] })) uses.add("branch");
          return uses;
        } else if (usecase.regressionType == "cox") {
          if (term.type == "condition" || term.type == "survival") uses.add("plot");
          if (child_types.includes("condition") || child_types.includes("survival")) uses.add("branch");
          return uses;
        }
      }
      if (usecase.detail == "independent") {
        if (term.type == TermTypes.TERM_COLLECTION) {
          if (term.memberType == "numeric") uses.add("plot");
          return uses;
        }
        if (term.type == "float" || term.type == "integer" || term.type == "categorical" || term.type == "samplelst")
          uses.add("plot");
        if (hasAllowedChildTypes({ child_types, included_types: ["categorical", "float", "integer"] }))
          uses.add("branch");
        return uses;
      }
      return uses;
    case "filter": {
      if (term.type == "samplelst" && !samplelstListsSamples(term)) return uses;
      const exlst = termdbConfig?.excludedTermtypeByTarget?.filter;
      if (exlst) {
        if (graphableTypes.has(term.type) && !exlst.includes(term.type)) uses.add("plot");
        if (child_types.find((t) => !exlst.includes(t))) uses.add("branch");
        return uses;
      }
      if (graphableTypes.has(term.type)) uses.add("plot");
      if (!term.isleaf) uses.add("branch");
      return uses;
    }
    case "correlationVolcano":
      if (usecase.detail == "numeric") {
        if (isNumericTerm(term)) {
          uses.add("plot");
        }
        if (hasNumericChild(child_types)) uses.add("branch");
      } else {
        if (graphableTypes.has(term.type) && term.type != "multivalue") uses.add("plot");
        if (!term.isleaf) uses.add("branch");
      }
      return uses;
    case "proteinView":
      if (term.type == TermTypes.PROTEOME_ABUNDANCE) uses.add("plot");
      if (child_types.includes(TermTypes.PROTEOME_ABUNDANCE)) uses.add("branch");
      return uses;
    case "brainImaging": {
      const allowMultivalue = usecase.detail == "term0";
      if (graphableTypes.has(term.type) && (allowMultivalue || term.type != "multivalue")) uses.add("plot");
      if (!term.isleaf) uses.add("branch");
      return uses;
    }
    case "swimmer": {
      if (usecase.detail == "pointTerm") {
        const excluded2 = ["survival", "multivalue"];
        if (graphableTypes.has(term.type) && !excluded2.includes(term.type) && hasSampleType(term.sample_type, usecase.sampleTypes))
          uses.add("plot");
        if (hasAllowedChildTypes({
          child_types,
          child_sample_types: term.child_sample_types,
          excluded_types: excluded2,
          included_sample_types: usecase.sampleTypes
        }))
          uses.add("branch");
        return uses;
      }
      const excluded = ["survival"];
      if (graphableTypes.has(term.type) && !excluded.includes(term.type)) uses.add("plot");
      if (hasAllowedChildTypes({ child_types, excluded_types: excluded })) uses.add("branch");
      return uses;
    }
    case "sunburst": {
      const allowed = ["categorical", "integer", "float"];
      if (allowed.includes(term.type) && hasSampleType(term.sample_type, usecase.sampleTypes)) uses.add("plot");
      if (hasAllowedChildTypes({
        child_types,
        child_sample_types: term.child_sample_types,
        included_types: allowed,
        included_sample_types: usecase.sampleTypes
      }))
        uses.add("branch");
      return uses;
    }
    case "dictionary":
      if (graphableTypes.has(term.type)) uses.add("plot");
      if (!term.isleaf) uses.add("branch");
      return uses;
    default:
      if (graphableTypes.has(term.type) && term.type != "multivalue") uses.add("plot");
      if (!term.isleaf) uses.add("branch");
      return uses;
  }
}
function hasAllowedChildTypes(arg) {
  const {
    child_types,
    child_sample_types,
    included_types,
    excluded_types,
    included_sample_types,
    excluded_sample_types
  } = arg;
  const hasTypeCriteria = child_types?.length || included_types?.length || excluded_types?.length;
  const hasSampleTypeCriteria = child_sample_types?.length || included_sample_types?.length || excluded_sample_types?.length;
  if (!hasTypeCriteria && !hasSampleTypeCriteria) return false;
  if (hasTypeCriteria && !hasAllowedChildValues(child_types, included_types, excluded_types)) return false;
  if (hasSampleTypeCriteria && !hasAllowedChildValues(child_sample_types, included_sample_types, excluded_sample_types))
    return false;
  return true;
}
function hasAllowedChildValues(child_values, included_values, excluded_values) {
  if (!child_values?.length) return false;
  return child_values.some(
    (value) => (!included_values?.length || included_values.includes(value)) && !excluded_values?.includes(value)
  );
}
function hasNumericChild(child_types) {
  return child_types.includes("float") || child_types.includes("integer");
}
function hasSampleType(sample_type, allowed) {
  if (!allowed?.length) return true;
  return allowed.includes(Number(sample_type));
}
function samplelstListsSamples(term) {
  const groups = Object.values(term.values || {});
  return groups.length > 0 && groups.every((g) => Array.isArray(g.list));
}
export {
  graphableTypes,
  isUsableTerm
};
//# sourceMappingURL=termdb.usecase.js.map
