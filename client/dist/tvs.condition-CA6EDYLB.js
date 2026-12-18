import "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import {
  escapeHtml
} from "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// filter/tvs.condition.js
var handler = {
  type: "condition",
  term_name_gen,
  get_pill_label,
  getSelectRemovePos,
  fillMenu,
  setTvsDefaults
};
async function fillMenu(self, div, tvs) {
  const bar_by_select = div.append("select").attr("class", "value_select").style("display", "block").style("margin", "5px 10px").style("padding", "3px").on("change", () => {
    const new_tvs = JSON.parse(JSON.stringify(tvs));
    const value = bar_by_select.node().value;
    new_tvs.bar_by_grade = value === "grade";
    new_tvs.bar_by_children = value === "sub";
    if (value === "grade") {
      new_tvs.value_by_max_grade = true;
      delete new_tvs.value_by_most_recent;
      delete new_tvs.value_by_computable_grade;
    }
    div.selectAll("*").remove();
    fillMenu(self, div, new_tvs);
  });
  bar_by_select.append("option").attr("value", "grade").text("By Grade").property("selected", tvs.bar_by_grade);
  bar_by_select.append("option").attr("value", "sub").text("By Subcondition").property("selected", tvs.bar_by_children);
  const grade_type_select = div.append("select").attr("class", "grade_select").style("margin", "5px 10px").style("padding", "3px").style("display", tvs.bar_by_grade ? "block" : "none").on("change", () => {
    const new_tvs = JSON.parse(JSON.stringify(tvs));
    update_value_by(new_tvs);
    div.selectAll("*").remove();
    fillMenu(self, div, new_tvs);
  });
  grade_type_select.append("option").attr("value", "max").text("Max grade per patient").property("selected", tvs.value_by_max_grade);
  grade_type_select.append("option").attr("value", "recent").text("Most recent grade per patient").property("selected", tvs.value_by_most_recent);
  grade_type_select.append("option").attr("value", "computable").text("Any grade per patient").property("selected", tvs.value_by_computable_grade);
  div.append("span").style("margin", "5px 10px").style("padding", "3px").style("display", tvs.bar_by_children ? "block" : "none").style("color", "#888").html("Using any grade per patient");
  const body = { term1_q: {} };
  for (const key in tvs) {
    if (key.includes("_by_")) body.term1_q[key] = tvs[key];
  }
  const data = await self.opts.vocabApi.getCategories(tvs.term, self.filter, body);
  const callback = (indexes) => {
    const new_tvs = JSON.parse(JSON.stringify(tvs));
    delete new_tvs.groupset_label;
    new_tvs.values = data.lst.filter((v, i, array) => indexes.includes(i));
    const bar_by_value = bar_by_select.node().value;
    new_tvs.bar_by_grade = bar_by_value !== "sub";
    new_tvs.bar_by_children = bar_by_value === "sub";
    update_value_by(new_tvs);
    try {
      validateConditionTvs(new_tvs);
    } catch (e) {
      window.alert(e);
      return;
    }
    self.dom.tip.hide();
    self.opts.callback(new_tvs);
  };
  self.values_table = self.makeValueTable(div, tvs, data.lst, callback).node();
  function update_value_by(new_tvs) {
    const bar_by_value = bar_by_select.property("value");
    const grade_type_value = grade_type_select.property("value");
    if (bar_by_value === "sub") {
      new_tvs.value_by_computable_grade = true;
      delete new_tvs.value_by_max_grade;
      delete new_tvs.value_by_most_recent;
    } else {
      new_tvs.value_by_max_grade = grade_type_value === "max";
      new_tvs.value_by_most_recent = grade_type_value === "recent";
      new_tvs.value_by_computable_grade = grade_type_value === "computable";
    }
  }
}
function term_name_gen(d) {
  const name = d.term.name;
  return name.length < 21 ? escapeHtml(name) : '<label title="' + escapeHtml(name) + '">' + escapeHtml(name.substring(0, 18)) + "...</label>";
}
function get_pill_label(tvs) {
  return {
    txt: escapeHtml(get_value_text(tvs)),
    grade_type: tvs.bar_by_children ? "" : tvs.value_by_max_grade ? "[Max Grade]" : tvs.value_by_most_recent ? "[Most Recent Grade]" : tvs.value_by_computable_grade ? "[Any Grade]" : ""
  };
}
function get_value_text(tvs) {
  if (tvs.bar_by_grade || tvs.bar_by_children) {
    if (tvs.values.length == 1) {
      return tvs.values[0].label;
    }
    if (tvs.groupset_label) return tvs.groupset_label;
    return tvs.values.length + (tvs.bar_by_grade ? " Grades" : "Subconditions");
  }
  if (tvs.grade_and_child) {
    console.error(term);
    return "todo";
  }
  throw "unknown tvs setting for a condition term";
}
function getSelectRemovePos(j) {
  return j;
}
function setTvsDefaults(tvs) {
  if (!tvs.values) tvs.values = [];
  if (!tvs.bar_by_grade && !tvs.bar_by_children_) {
    tvs.bar_by_grade = true;
  }
  if (!tvs.value_by_max_grade && !tvs.value_by_most_recent && !tvs.value_by_computable_grade) {
    tvs.value_by_max_grade = true;
  }
}
function validateConditionTvs(tvs) {
  if (!tvs.term) throw "tvs.term is not defined";
  if (!tvs.values) throw `.values[] missing for a term ${tvs.term.name}`;
  if (!Array.isArray(tvs.values)) throw `.values[] is not an array for a term ${tvs.term.name}`;
  if (!tvs.values.length) throw `no categories selected for ${tvs.term.name}`;
  if (!tvs.values.every((v) => v.key !== void 0))
    throw `every value in tvs.values[] must have 'key' defined for ${tvs.term.name}`;
  if (tvs.term.isleaf == true) {
    if (!tvs.bar_by_grade) throw `tvs.bar_by_grade must be true for leaf term ${tvs.term.name}`;
    if (!tvs.value_by_max_grade && !tvs.value_by_most_recent && !tvs.value_by_computable_grade)
      throw `unknown value_type for a bar_by_grade for condition term ${tvs.term.name}`;
  } else {
    if (tvs.bar_by_grade) {
      if (!tvs.value_by_max_grade && !tvs.value_by_most_recent && !tvs.value_by_computable_grade)
        throw `unknown value_type for a bar_by_grade for condition term ${tvs.term.name}`;
    } else if (tvs.bar_by_children) {
      if (!tvs.value_by_computable_grade)
        throw `value_type must be value_by_computable_grade for bar_by_children for condition term ${tvs.term.name}`;
    } else {
      throw `neither bar_by_grade or bar_by_children is set for a condition term ${tvs.term.name}`;
    }
  }
}
export {
  handler
};
//# sourceMappingURL=tvs.condition-CA6EDYLB.js.map
