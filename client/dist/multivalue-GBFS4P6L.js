import {
  getPillNameDefault,
  set_hiddenvalues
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

// termsetting/handlers/multivalue.ts
function getHandler(self) {
  return {
    getPillName(d) {
      return getPillNameDefault(self, d);
    },
    getPillStatus() {
      const hidden = Object.keys(self.q?.hiddenValues || {}).length;
      if (hidden) return { text: `${hidden} hidden` };
    },
    async showEditMenu(div) {
      await makeCategoryMenu(self, div);
    }
  };
}
async function makeCategoryMenu(self, div) {
  const data = await self.vocabApi.getCategories(self.term, self.filter);
  const lst = (data.lst || []).sort((a, b) => b.samplecount - a.samplecount);
  const holder = div.append("div").style("padding", "10px");
  if (!lst.length) {
    holder.append("div").style("opacity", 0.6).text("No categories");
    return;
  }
  holder.append("div").style("opacity", 0.6).style("font-size", ".8em").style("padding-bottom", "5px").text("CHECK TO SHOW CATEGORY");
  const checkboxes = /* @__PURE__ */ new Map();
  for (const c of lst) {
    const row = holder.append("div");
    const label = row.append("label");
    const checkbox = label.append("input").attr("type", "checkbox").property("checked", !self.q.hiddenValues?.[c.key]);
    checkboxes.set(c.key, checkbox);
    label.append("span").text(` ${c.label || c.key} `);
    label.append("span").style("opacity", 0.6).style("font-size", ".8em").text(`n=${c.samplecount}`);
  }
  holder.append("button").style("margin-top", "10px").text("Apply").on("click", () => {
    const hiddenValues = {};
    for (const [key, checkbox] of checkboxes) {
      if (!checkbox.property("checked")) hiddenValues[key] = 1;
    }
    self.q.hiddenValues = hiddenValues;
    self.dom.tip.hide();
    self.api.runCallback();
  });
}
function fillTW(tw, _vocabApi) {
  const q = tw.q;
  if (!q.type) q.type = "values";
  set_hiddenvalues(q, tw.term);
}
export {
  fillTW,
  getHandler
};
//# sourceMappingURL=multivalue-GBFS4P6L.js.map
