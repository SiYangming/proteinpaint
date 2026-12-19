import {
  launchPlot
} from "./chunk-JLTGRAYG.js";
import {
  addGeneSearchbox,
  fillTermWrapper,
  getT0T2defaultQ,
  table2col,
  termsettingInit
} from "./chunk-ACEQJICQ.js";
import "./chunk-WRT7GM5V.js";
import {
  Menu
} from "./chunk-AHPCXZV3.js";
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

// plots/summarizeGeneexpSurvival.ts
var tip = new Menu({ padding: "0px" });
async function makeChartBtnMenu(holder, chartsInstance) {
  let dictTw;
  {
    const t = chartsInstance.app.vocabApi.termdbConfig.defaultTw4correlationPlot?.survival;
    if (!t) throw "defaultTw4correlationPlot missing";
    dictTw = structuredClone(t);
    await fillTermWrapper(dictTw, chartsInstance.app.vocabApi);
  }
  const table = table2col({
    holder: holder.append("div"),
    margin: "10px",
    cellPadding: "10px"
  });
  {
    const [td1, td2] = table.addRow();
    td1.text("Search Gene For Expression");
    const searchDiv = td2.append("div");
    const loadingDiv = td2.append("div").style("display", "none").style("margin", "5px").style("font-size", ".7em").text("LOADING ...");
    const errDiv = td2.append("div").style("display", "none").attr("class", "sja_errorbar");
    const result = addGeneSearchbox({
      row: searchDiv,
      tip,
      searchOnly: "gene",
      testid: "sjpp-summarizeGeneexpSurvival-genesearch",
      genome: chartsInstance.app.opts.genome,
      callback: async () => {
        try {
          loadingDiv.style("display", "block");
          const expTw = { term: { gene: result.geneSymbol, type: "geneExpression" } };
          await fillTermWrapper(expTw, chartsInstance.app.vocabApi, getT0T2defaultQ(true));
          launchPlot({
            tw1: dictTw,
            tw2: expTw,
            chartsInstance,
            holder
          });
        } catch (e) {
          loadingDiv.style("display", "none");
          errDiv.style("display", "block").text(`Error: ` + (e.message || e.error || String(e)));
        }
      }
    });
  }
  {
    const [td1, td2] = table.addRow();
    td1.text("Compare Expression Against");
    const pillDiv = td2.append("div");
    const pill = await termsettingInit({
      usecase: { target: "survival", detail: "term" },
      // limit to survival terms
      vocabApi: chartsInstance.app.vocabApi,
      holder: pillDiv,
      callback: async (tw) => {
        await pill.main(tw);
        dictTw = tw;
      }
    });
    await fillTermWrapper(dictTw, chartsInstance.app.vocabApi);
    await pill.main(dictTw);
  }
}
export {
  makeChartBtnMenu
};
//# sourceMappingURL=summarizeGeneexpSurvival-7MGA7TAO.js.map
