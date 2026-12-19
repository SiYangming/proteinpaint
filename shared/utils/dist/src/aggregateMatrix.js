import {
  CATEGORICAL,
  DNA_METHYLATION,
  FLOAT,
  GENE_EXPRESSION,
  GENE_VARIANT,
  INTEGER,
  ISOFORM_EXPRESSION,
  PSEUDOBULK,
  SINGLECELL_CELLTYPE,
  SSGSEA
} from "#types";
import { isNonDictionaryType } from "./terms.js";
const AGG_MATRIX_TERM_TYPES = [
  CATEGORICAL,
  INTEGER,
  FLOAT,
  GENE_EXPRESSION,
  ISOFORM_EXPRESSION,
  SSGSEA,
  DNA_METHYLATION,
  GENE_VARIANT,
  SINGLECELL_CELLTYPE
];
function expandsToValues(type) {
  return type == SINGLECELL_CELLTYPE || !isNonDictionaryType(type);
}
function getAxisTermTypes(axis) {
  return axis && typeof axis == "object" ? Object.values(axis).flatMap((terms) => Array.isArray(terms) ? terms.map((tw) => tw?.term?.type) : []) : [];
}
function isPieOnly(rows, columns) {
  const rowTypes = getAxisTermTypes(rows);
  const colTypes = getAxisTermTypes(columns);
  const allVariants = (list) => list.length > 0 && list.every((type) => type == GENE_VARIANT);
  const noVariants = (list) => list.length > 0 && list.every((type) => type && type != GENE_VARIANT);
  return allVariants(rowTypes) && noVariants(colTypes) || allVariants(colTypes) && noVariants(rowTypes);
}
function hasPieAxes(rows, columns) {
  const rowTypes = getAxisTermTypes(rows);
  const colTypes = getAxisTermTypes(columns);
  const hasOther = (list) => list.some((type) => type && type != GENE_VARIANT);
  return rowTypes.includes(GENE_VARIANT) && hasOther(colTypes) || colTypes.includes(GENE_VARIANT) && hasOther(rowTypes);
}
const AGG_MATRIX_ROW_TYPES = AGG_MATRIX_TERM_TYPES;
const AGG_MATRIX_COLUMN_TYPES = [...AGG_MATRIX_TERM_TYPES, PSEUDOBULK];
function getAggMatrixTermId(term) {
  const id = term?.gene || term?.id || term?.name;
  if (id) return String(id);
  if (!Array.isArray(term?.genes) || !term.genes.length) return;
  const ids = term.genes.map(getGeneEntryId);
  if (ids.some((id2) => !id2)) return;
  return ids.join(",");
}
function getAggMatrixTermLabel(term) {
  return term?.name || getAggMatrixTermId(term);
}
function getGeneEntryId(entry) {
  const id = entry?.gene || entry?.name || entry?.id;
  if (id) return String(id);
  if (entry?.chr && Number.isFinite(entry.start) && Number.isFinite(entry.stop)) {
    return `${entry.chr}:${entry.start}-${entry.stop}`;
  }
}
function validateAggMatrixAxis(axis, name, allowEmpty = false) {
  if (!axis || typeof axis != "object" || Array.isArray(axis)) throw new Error(`invalid .${name}`);
  const sections = Object.entries(axis);
  if (!sections.length && !allowEmpty) throw new Error(`invalid .${name}: no sections`);
  const allowedTypes = name == "rows" ? AGG_MATRIX_ROW_TYPES : AGG_MATRIX_COLUMN_TYPES;
  for (const [section, terms] of sections) {
    if (!section.trim()) throw new Error(`every .${name} section requires a name`);
    if (!Array.isArray(terms) || !terms.length) throw new Error(`invalid .${name}[${section}]`);
    if (terms.some((tw) => !tw?.term || typeof tw.term != "object")) {
      throw new Error(`${name} section '${section}' must contain term wrappers, such as { term, q }`);
    }
    const types = new Set(terms.map((tw) => tw.term.type));
    if (types.size != 1 || types.has(void 0)) {
      throw new Error(`${name} section '${section}' must contain one term type`);
    }
    const termType = terms[0].term.type;
    if (!allowedTypes.includes(termType)) {
      throw new Error(`${name} section '${section}' has unsupported term type '${termType}'`);
    }
    if (termType == SINGLECELL_CELLTYPE) {
      if (terms.length != 1) throw new Error(`${name} cell type section '${section}' must contain one term`);
      if (!getAggMatrixTermId(terms[0].term)) {
        throw new Error(`${name} section '${section}' has a ${termType} term without an identifier`);
      }
    } else if (!isNonDictionaryType(termType)) {
      if (terms.length != 1) throw new Error(`${name} dictionary section '${section}' must contain one term`);
    } else if (terms.some((tw) => !getAggMatrixTermId(tw.term))) {
      throw new Error(`${name} section '${section}' has a ${termType} term without an identifier`);
    }
  }
}
function validateAggMatrixAxes(rows, columns) {
  validateAggMatrixAxis(rows, "rows");
  validateAggMatrixAxis(columns, "columns");
  const termTypes = (axis) => Object.values(axis).flatMap((terms) => terms.map((tw) => tw.term.type));
  const allTypes = /* @__PURE__ */ new Set([...termTypes(rows), ...termTypes(columns)]);
  if (allTypes.has(SINGLECELL_CELLTYPE) && allTypes.size > 1) {
    const others = [...allTypes].filter((type) => type != SINGLECELL_CELLTYPE).join(", ");
    throw new Error(
      `${SINGLECELL_CELLTYPE} terms are cells and cannot be combined with sample-level terms (${others}) in an aggregate matrix`
    );
  }
  const columnTypes = new Set(Object.values(columns).flatMap((terms) => terms.map((tw) => tw.term.type)));
  if (!columnTypes.has(PSEUDOBULK)) return;
  if (columnTypes.size > 1) {
    throw new Error("pseudobulk columns cannot be combined with other column term types");
  }
  const rowTypes = new Set(Object.values(rows).flatMap((terms) => terms.map((tw) => tw.term.type)));
  if (rowTypes.size != 1 || !rowTypes.has(GENE_EXPRESSION)) {
    throw new Error(`pseudobulk columns require ${GENE_EXPRESSION} rows`);
  }
}
export {
  AGG_MATRIX_COLUMN_TYPES,
  AGG_MATRIX_ROW_TYPES,
  AGG_MATRIX_TERM_TYPES,
  expandsToValues,
  getAggMatrixTermId,
  getAggMatrixTermLabel,
  getAxisTermTypes,
  hasPieAxes,
  isPieOnly,
  validateAggMatrixAxes,
  validateAggMatrixAxis
};
//# sourceMappingURL=aggregateMatrix.js.map
