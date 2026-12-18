import {
  getPillNameDefault,
  renderTable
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

// termsetting/handlers/samplelst.ts
function getHandler(self) {
  return {
    showEditMenu(div) {
      div.selectAll("*").remove();
      const q = self.q;
      const groups = q.groups.filter((g) => Array.isArray(g.values));
      for (const group of q.groups) {
        if (groups.includes(group)) continue;
        const row = div.append("div").style("padding", "6px 10px").style("font-size", "0.8rem");
        row.append("b").text(group.name);
        if (Number.isFinite(group.sampleCount)) row.append("span").text(`, n=${group.sampleCount}`);
      }
      if (!groups.length) return;
      if (self.vocabApi.termdbConfig?.displaySampleIds && self.vocabApi.hasVerifiedToken()) {
        for (const group of groups) {
          const groupDiv = div.append("div").style("display", "inline-block").style("vertical-align", "top");
          const noButtonCallback = (i, node) => {
            group.values[i].checked = node.checked;
          };
          const name = group.in ? group.name : `${group.name} will exclude these samples`;
          addTable(groupDiv, name, group, noButtonCallback);
        }
        div.append("div").style("padding", "6px").append("button").attr("data-testid", "sjpp-ts-samplelst-apply").text("Apply").on("click", () => {
          for (const group of groups)
            group.values = group.values.filter((value) => !("checked" in value) || value.checked);
          self.api.runCallback();
        });
      } else {
        const e = self.vocabApi.tokenVerificationPayload;
        const missingAccess = e?.error == "Missing access" && self.vocabApi.termdbConfig.dataDownloadCatch?.missingAccess;
        const message = e && missingAccess?.message?.replace("MISSING-ACCESS-LINK", missingAccess?.links[e.linkKey || ""]);
        const helpLink = self.vocabApi.termdbConfig?.dataDownloadCatch?.helpLink;
        div.append("div").style("color", "#e44").style("padding", "10px").html(
          message || (self.vocabApi.tokenVerificationMessage || "Requires sign-in") + (helpLink ? ` <a href='${helpLink}' target=_blank>Tutorial</a>` : "")
        );
      }
    },
    getPillStatus() {
    },
    getPillName(d) {
      return getPillNameDefault(self, d);
    }
  };
}
function addTable(div, name, group, noButtonCallback) {
  div.style("padding", "6px").append("div").style("margin", "10px").style("font-size", "0.8rem").html(`<b> ${name}</b>.`);
  const rows = [];
  for (const value of group.values) rows.push([{ value: value.sample }]);
  const columns = [{ label: "Sample" }];
  renderTable({
    rows,
    columns,
    div,
    maxWidth: "30vw",
    maxHeight: "40vh",
    noButtonCallback,
    striped: false,
    showHeader: false,
    selectAll: true,
    columnButtons: void 0,
    //Leave until table.js is typed
    buttons: void 0
  });
}
async function fillTW(tw, vocabApi) {
  if (!tw.q.groups) tw.q.groups = [];
  if (tw.q.groups.length == 0 && Object.values(tw.term.values || {}).some((v) => !Array.isArray(v.list))) {
    const customTws = await vocabApi?.getCustomTerms?.() || [];
    const customTw = customTws.find((t) => t.term.type == "samplelst" && t.term.name == tw.term.name);
    if (customTw?.q?.groups?.length) tw.q.groups = structuredClone(customTw.q.groups);
  }
  if (tw.q.groups.length == 0) {
    for (const k in tw.term.values) {
      const v = tw.term.values[k];
      tw.q.groups.push({
        name: k,
        inuse: v.inuse,
        values: v.list
      });
    }
  }
}
export {
  fillTW,
  getHandler
};
//# sourceMappingURL=samplelst-YPSIMCXU.js.map
