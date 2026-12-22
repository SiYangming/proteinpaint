import {
  renderTable
} from "./chunk-DG5GNQSU.js";
import "./chunk-FTRQE7MV.js";
import "./chunk-AHPCXZV3.js";
import "./chunk-BJT3DRV6.js";
import {
  escapeHtml
} from "./chunk-MYV2MMQH.js";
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

// filter/tvs.samplelst.js
var handler = {
  term_name_gen,
  get_pill_label,
  fillMenu,
  getSelectRemovePos,
  getNegateText(self) {
    return self.tvs.isnot ? "NOT IN" : "IN";
  }
};
async function fillMenu(self, div, tvs) {
  tvs = JSON.parse(JSON.stringify(tvs));
  div.selectAll("*").remove();
  div = div.append("div");
  div.style("font-size", "0.8em");
  for (const field in tvs.term.values) {
    if (tvs.term.values[field].in === false) continue;
    addTable(div, tvs, field);
  }
  div.append("div").style("padding", "6px").append("button").attr("data-testid", "sjpp-tvs-samplelst-apply").text("Apply").on("click", () => {
    for (const field in tvs.term.values) {
      const value = tvs.term.values[field];
      value.list = value.list.filter((s) => !("checked" in s) || s.checked);
    }
    self.opts.callback(tvs);
  });
}
function addTable(div, tvs, field) {
  div.style("padding", "6px").append("div").style("margin", "10px").style("font-size", "0.8rem").html(`<b> ${field}</b>.`);
  const value = tvs.term.values[field];
  const rows = [];
  for (const sample of value.list) rows.push([{ value: sample.sample }]);
  const columns = [{ label: "Sample" }];
  renderTable({
    rows,
    columns,
    div,
    maxWidth: "30vw",
    maxHeight: "40vh",
    noButtonCallback: (index, node) => {
      value.list[index].checked = node.checked;
    },
    striped: false,
    showHeader: false,
    selectAll: true
  });
}
function getSelectRemovePos(j) {
  return j;
}
function term_name_gen() {
  return "Samples";
}
function get_pill_label(tvs) {
  return { txt: getGroupLabel(tvs.term) };
}
function getGroupLabel(term) {
  const name = escapeHtml(term.name);
  let n = 0;
  for (const item in term.values) {
    if (term.values[item].in === false) continue;
    const list = term.values[item].list;
    if (!Array.isArray(list)) return name;
    n += list.length;
  }
  return `${name} n=${n}`;
}
export {
  addTable,
  handler
};
//# sourceMappingURL=tvs.samplelst-ZMDEFQZM.js.map
