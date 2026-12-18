import {
  MIN_PROMPT_LENGTH_FOR_DICT_SEARCH,
  withinLength
} from "./chunk-B5K5GHS3.js";
import {
  escapeHtml
} from "./chunk-MYV2MMQH.js";
import "./chunk-HS5PO5ZQ.js";

// mass/search/handlers/dictionaryTerms.ts
var SearchResultHandler = class {
  constructor() {
    this.key = "dictionaryTerms";
    this.heading = "Dictionary";
    this.noun = "dictionary variable";
    this.label = "Dictionary variables";
  }
  init() {
  }
  /** Typing: from the dictionary minimum length up to the max; Enter ignores the length gates. */
  includeInSearch({ prompt, enter }) {
    return enter || withinLength(prompt, MIN_PROMPT_LENGTH_FOR_DICT_SEARCH);
  }
  buildRows(data) {
    return (Array.isArray(data.dictionaryTerms) ? data.dictionaryTerms : []).map((t) => ({
      name: t.name,
      term: t,
      selectable: Boolean(t.type),
      ancestors: (t.__ancestorNames || []).join(" > ")
    }));
  }
  renderRow(tr, row, deps) {
    const nameTd = tr.append("td").text(row.name);
    if (row.selectable) {
      nameTd.style("cursor", "pointer").attr("class", "sja_menuoption").attr("data-testid", `sjpp-mass-search-term-${row.term.id}`).on("click", async () => {
        deps.addBubble({ msg: escapeHtml(row.name) + " (dictionary variable)", me: 1 });
        try {
          await deps.launcher.launchPlot({
            chartType: row.term.type == "survival" ? "survival" : "summary",
            term: { term: row.term }
          });
        } catch (e) {
          deps.popup.showError(e);
        }
      });
    } else {
      nameTd.style("padding", "5px 10px").style("opacity", 0.5);
    }
    tr.append("td").text(row.ancestors).style("opacity", 0.5).style("font-size", ".7em");
  }
};
function includeResult(_termdbConfig) {
  return true;
}
export {
  SearchResultHandler,
  includeResult
};
//# sourceMappingURL=dictionaryTerms-J7NR5OUX.js.map
