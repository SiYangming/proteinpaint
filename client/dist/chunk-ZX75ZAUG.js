// plots/proteome.catalog.ts
function deriveCatalogRows(organisms) {
  const rows = [];
  for (const organism in organisms || {}) {
    const species = organism.charAt(0).toUpperCase() + organism.slice(1);
    const assays = organisms[organism]?.assays || {};
    for (const assay in assays) {
      const proteome = assays[assay].proteomeLabel || assay;
      const cohorts = assays[assay].cohorts || {};
      for (const cohort in cohorts) {
        const dataType = assays[assay].PTMType ? "PTM" : "Proteome";
        rows.push({
          species,
          proteome,
          dataType,
          ...cohorts[cohort].catalog || {},
          organism,
          assay,
          cohort
        });
      }
    }
  }
  return rows;
}
function catalogRowKey(organism, assay, cohort) {
  return `${organism}|${assay}|${cohort}`;
}
function cohortMatches(m, organism, assay, catalog) {
  if (!m) return false;
  if (m.organism && m.organism !== organism) return false;
  if (m.assay && m.assay !== assay) return false;
  const c = catalog || {};
  for (const k in m.catalog || {}) if (c[k] !== m.catalog[k]) return false;
  for (const k of m.with || []) if (!c[k]) return false;
  for (const k of m.without || []) if (c[k]) return false;
  return true;
}

export {
  deriveCatalogRows,
  catalogRowKey,
  cohortMatches
};
//# sourceMappingURL=chunk-ZX75ZAUG.js.map
