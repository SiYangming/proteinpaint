import {
  format_val_text
} from "./chunk-BJJMVFN4.js";
import "./chunk-HCZZKHHM.js";
import {
  renderFractionSelection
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
import {
  getTvsDenominators,
  validateTermCollectionTvs
} from "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import {
  NumericRangeInput
} from "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// filter/tvs.termCollection.ts
var handler = {
  type: "termCollection",
  term_name_gen,
  get_pill_label,
  getSelectRemovePos,
  fillMenu,
  setTvsDefaults
};
function setTvsDefaults(tvs) {
  if (!tvs.ranges) tvs.ranges = [];
}
async function fillMenu(self, div, tvs) {
  tvs = structuredClone(tvs);
  div.selectAll("*").remove();
  div = div.append("div").style("font-size", "0.8em");
  let details = self.opts.vocabApi.termdbConfig.termCollections?.find((c) => c.name === tvs.term.name);
  if (!details) {
    if (tvs.term.isCustom && tvs.term.termlst?.length) {
      details = { termlst: tvs.term.termlst, type: tvs.term.memberType || "numeric" };
    } else {
      throw new Error(`No termCollection found for name=${tvs.term.name}`);
    }
  }
  if (details.type !== "numeric") throw new Error("filter only supports numeric term collection");
  const rangeInput = renderRangeInput(div, tvs, applyRange);
  const validateSelection = await addFilterTable({ holder: div, tvs, details, vocabApi: self.opts.vocabApi });
  async function applyRange(tvs2) {
    if (!validateSelection()) return;
    self.dom.tip.hide();
    self.opts.callback({ term: tvs2.term, ranges: [rangeInput.getRange()] });
  }
}
function renderRangeInput(div, tvs, applyRange) {
  const savedRange = tvs.ranges?.[0] || tvs.term.range;
  const range = savedRange || { start: 0.1, startinclusive: false, stopunbounded: true };
  const num_div = div.append("div").style("display", "flex").style("align-items", "center").style("column-gap", "5px");
  num_div.append("span").text("Fraction 0 to 1");
  const rangeInput = new NumericRangeInput(num_div, range, () => {
  }, { min: 0, max: 1 });
  num_div.append("button").text("Apply").on("click", () => {
    try {
      rangeInput.parseRange();
    } catch (e) {
      return window.alert(e);
    }
    applyRange(tvs);
  });
  return rangeInput;
}
async function addFilterTable(opts) {
  const term = opts.tvs.term;
  term.denominators = getTvsDenominators(term);
  if (!term.numerators?.length) term.numerators = term.denominators.slice(0, 1);
  term.termlst = opts.details.termlst;
  renderFractionSelection({
    holder: opts.holder,
    selection: term,
    propsByTermId: term.propsByTermId
  });
  return () => {
    try {
      validateTermCollectionTvs(term);
      return true;
    } catch (e) {
      window.alert(e.message);
      return false;
    }
  };
}
function getSelectRemovePos(j) {
  return j;
}
function term_name_gen(d) {
  return `Fraction(${d.term.numerators.join("+")})`;
}
function get_pill_label(tvs) {
  return { txt: format_val_text(tvs.ranges[0], tvs.term) };
}
export {
  addFilterTable,
  handler
};
//# sourceMappingURL=tvs.termCollection-CRPN7UYV.js.map
