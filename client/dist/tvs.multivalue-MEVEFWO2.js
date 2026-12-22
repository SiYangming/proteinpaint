import {
  handler
} from "./chunk-DG5GNQSU.js";
import "./chunk-FTRQE7MV.js";
import "./chunk-AHPCXZV3.js";
import "./chunk-BJT3DRV6.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-QCLZ5DUA.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-O3WSBXEW.js";
import "./chunk-PTSFZXIV.js";
import "./chunk-2DGBNLMN.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
import "./chunk-HS5PO5ZQ.js";

// filter/tvs.multivalue.js
var handler2 = Object.assign({}, handler, {
  type: "multivalue",
  get_pill_label,
  fillMenu,
  setTvsDefaults
});
async function fillMenu(self, div, tvs) {
  const data = await self.opts.vocabApi.getCategories(tvs.term, self.filter, self.opts.getCategoriesArguments || {});
  const sortedVals = data.lst.sort((a, b) => {
    return b.samplecount - a.samplecount;
  });
  const joinDiv = div.append("div").style("margin", "10px 10px 0px 10px").style("font-size", ".9em");
  joinDiv.append("span").style("opacity", 0.6).text("Sample belongs to ");
  const joinSelect = joinDiv.append("select");
  joinSelect.append("option").attr("value", "or").text("any");
  joinSelect.append("option").attr("value", "and").text("all");
  joinSelect.property("value", tvs.join == "and" ? "and" : "or");
  joinDiv.append("span").style("opacity", 0.6).text(" of the checked categories");
  const callback = (indexes) => {
    const new_tvs = JSON.parse(JSON.stringify(tvs));
    delete new_tvs.groupset_label;
    new_tvs.values = sortedVals.filter((v, index) => indexes.includes(index));
    new_tvs.join = joinSelect.property("value");
    try {
      validateMultivalueTvs(new_tvs);
    } catch (e) {
      window.alert(e);
      return;
    }
    self.dom.tip.hide();
    self.opts.callback(new_tvs);
  };
  self.makeValueTable(div, tvs, sortedVals, callback);
}
function get_pill_label(tvs) {
  if (tvs.values.length == 1) {
    return handler.get_pill_label(tvs);
  }
  return { txt: `${tvs.values.length} groups (${tvs.join == "and" ? "all" : "any"})` };
}
function setTvsDefaults(tvs) {
  if (!tvs.values) tvs.values = [];
  if (!tvs.join) tvs.join = "or";
}
function validateMultivalueTvs(tvs) {
  if (!tvs.term) throw "tvs.term is not defined";
  if (!tvs.values) throw `.values[] missing for a term ${tvs.term.name}`;
  if (!Array.isArray(tvs.values)) throw `.values[] is not an array for a term ${tvs.term.name}`;
  if (!tvs.values.length) throw `no categories selected for ${tvs.term.name}`;
  if (!tvs.values.every((v) => v.key !== void 0))
    throw `every value in tvs.values[] must have 'key' defined for ${tvs.term.name}`;
  if (tvs.values.length > 1 && tvs.join != "or" && tvs.join != "and")
    throw `invalid tvs.join='${tvs.join}' for ${tvs.term.name}`;
}
export {
  handler2 as handler
};
//# sourceMappingURL=tvs.multivalue-MEVEFWO2.js.map
