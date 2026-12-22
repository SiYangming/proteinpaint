import {
  launchPlot
} from "./chunk-BKITYDN4.js";
import {
  SearchHandler2 as SearchHandler,
  fillTermWrapper,
  table2col,
  termsettingInit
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

// plots/summarizeMutationSurvival.ts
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
    margin: "0px 10px 10px 10px",
    cellPadding: "10px"
  });
  {
    const [td1, td2] = table.addRow();
    td1.text("Mutation Variable");
    const searchDiv = td2.append("div");
    const geneSearchInst = new SearchHandler();
    geneSearchInst.init({
      holder: searchDiv,
      genomeObj: chartsInstance.app.opts.genome,
      app: chartsInstance.app,
      // required to supply "opts.app.vocabApi" for the search ui
      msg: "Hit ENTER to launch plot.",
      /* the geneTw below is used as it comes, so a grouping the user built for this gene
      elsewhere can be offered here, e.g. a BCR-ABL1 fusion grouping built as a barchart
      overlay is worth having as the overlay of this survival plot too. See keepsQ in
      client/termdb/TermTypeSearch.ts */
      keepsQ: true,
      callback: async (geneTw) => {
        await fillTermWrapper(geneTw, chartsInstance.app.vocabApi);
        launchPlot({
          tw1: dictTw,
          tw2: geneTw,
          chartsInstance,
          holder
        });
      }
    });
    searchDiv.style("padding", "0px 0px 5px 0px");
  }
  {
    const [td1, td2] = table.addRow();
    td1.text("Compare Mutations Against");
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
//# sourceMappingURL=summarizeMutationSurvival-M2XBYITC.js.map
