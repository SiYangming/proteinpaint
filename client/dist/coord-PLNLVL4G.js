import {
  addActionButton
} from "./chunk-G63UIYRV.js";
import "./chunk-HS5PO5ZQ.js";

// mass/search/handlers/coord.ts
var SearchResultHandler = class {
  constructor() {
    this.key = "coord";
    this.heading = "Genomic region";
    this.noun = "genomic region";
    this.label = "Genomic regions";
    this.hint = "chr:start-stop";
    /** the genomic-alteration data this dataset has: a region opens the mutation track view */
    this.hasGenomic = false;
    /** the dataset has splice junction data: a region can open the junction track view */
    this.hasJunction = false;
  }
  init({ termdbConfig }) {
    const q = termdbConfig?.queries || {};
    this.hasGenomic = hasGenomicData(q);
    this.hasJunction = Boolean(q.junction);
  }
  /** No length gate: whether the text is a coordinate range decides. */
  includeInSearch({ prompt }) {
    return parseCoordCandidates(prompt) !== null;
  }
  /** The candidate spellings the server tries (see parseCoordCandidates). */
  requestExtras({ prompt }) {
    return { coordCandidates: parseCoordCandidates(prompt) ?? void 0 };
  }
  buildRows(data) {
    const coord = data.coord;
    return coord ? [{ name: formatCoord(coord), coord }] : [];
  }
  renderRow(tr, row, deps) {
    tr.append("td").text(row.name).style("padding", "5px 10px");
    const td = tr.append("td");
    if (this.hasGenomic) {
      addActionButton(td, deps, {
        label: "Genome Browser",
        testid: "sjpp-mass-search-coord-genomebrowser",
        onClick: () => deps.launcher.launchGenomeBrowserView("genomic", { coord: row.coord })
      });
    }
    if (this.hasJunction) {
      addActionButton(td, deps, {
        label: "Splice Junctions",
        testid: "sjpp-mass-search-coord-junction",
        onClick: () => deps.launcher.launchJunctionView(row.coord)
      });
    }
  }
};
function includeResult(termdbConfig) {
  const q = termdbConfig?.queries || {};
  const restrict = q.gbRestrictMode;
  return (hasGenomicData(q) || Boolean(q.junction)) && restrict != "protein";
}
function hasGenomicData(q) {
  return Boolean(q.snvindel || q.cnv || q.svfusion);
}
function formatCoord(coord) {
  return `${coord.chr}:${coord.start.toLocaleString()}-${coord.stop.toLocaleString()}`;
}
function parseCoordCandidates(prompt) {
  const m = /^\s*(\w+)\s*:\s*([\d,]+)\s*-\s*([\d,]+)\s*$/.exec(prompt);
  if (!m) return null;
  const [, chrToken, start, stop] = m;
  const chrCandidates = /^chr/i.test(chrToken) ? [chrToken, chrToken.replace(/^chr/i, "")] : [chrToken, "chr" + chrToken];
  return chrCandidates.map((chr) => `${chr}:${start}-${stop}`);
}
export {
  SearchResultHandler,
  formatCoord,
  includeResult,
  parseCoordCandidates
};
//# sourceMappingURL=coord-PLNLVL4G.js.map
