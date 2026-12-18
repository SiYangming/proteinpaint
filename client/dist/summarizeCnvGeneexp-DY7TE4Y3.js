import {
  launchPlot
} from "./chunk-JLTGRAYG.js";
import {
  addGeneSearchbox,
  fillTermWrapper,
  make_one_checkbox,
  table2col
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
import {
  dtcnv
} from "./chunk-2DGBNLMN.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import {
  select
} from "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
import "./chunk-HS5PO5ZQ.js";

// plots/summarizeCnvGeneexp.ts
var tip = new Menu({ padding: "0px" });
async function makeChartBtnMenu(holder, chartsInstance) {
  let expTw, cnvTw, cnvGeneSameAsExp = true, expSearchPrompt, cnvTableRow;
  make_one_checkbox({
    holder: holder.append("div").style("margin", "20px 10px 5px 15px"),
    labeltext: "Use Same Gene For CNV",
    checked: true,
    testid: "sjpp-summarizeCnvGeneexp-useSameGeneCheckbox",
    callback: async (checked) => {
      cnvGeneSameAsExp = checked;
      await updateUi();
    }
  });
  const table = table2col({
    holder: holder.append("div"),
    margin: "10px",
    cellPadding: "10px"
  });
  {
    const [td1, td2] = table.addRow();
    td1.text("Search Gene For Expression");
    const searchDiv = td2.append("div");
    expSearchPrompt = td2.append("div").style("font-size", ".7em");
    const result = addGeneSearchbox({
      row: searchDiv,
      tip,
      searchOnly: "gene",
      testid: "sjpp-summarizeCnvGeneexp-genesearch-exp",
      genome: chartsInstance.app.opts.genome,
      callback: async () => {
        expSearchPrompt.text("LOADING ...");
        try {
          expTw = { term: { gene: result.geneSymbol, type: "geneExpression" }, q: {} };
          await updateUi();
          if (cnvGeneSameAsExp) launch();
          expSearchPrompt.text("");
        } catch (e) {
          expSearchPrompt.text("Error: " + (e.message || e));
          console.log(e.stack);
        }
      }
    });
  }
  {
    const [td1, td2] = table.addRow();
    cnvTableRow = select(td1.node().parentNode);
    td1.text("Search Gene for CNV");
    const searchDiv = td2.append("div");
    const cnvSearchPrompt = td2.append("div").style("font-size", ".7em");
    const result = addGeneSearchbox({
      row: searchDiv,
      tip,
      searchOnly: "gene",
      testid: "sjpp-summarizeCnvGeneexp-genesearch-cnv",
      genome: chartsInstance.app.opts.genome,
      callback: async () => {
        cnvSearchPrompt.text("LOADING ...");
        try {
          cnvTw = await fillGvTw(result.geneSymbol, dtcnv);
          await updateUi();
          cnvSearchPrompt.text("");
        } catch (e) {
          cnvSearchPrompt.text("Error: " + (e.message || e));
          if (e.stack) console.log(e.stack);
        }
      }
    });
  }
  const submitBtn = holder.append("button").attr("data-testid", "sjpp-summarizeCnvGeneexp-submitBtn").text("Launch Plot").style("margin", "0px 15px 15px 15px").property("disabled", true).on("click", launch);
  async function updateUi() {
    if (cnvGeneSameAsExp) {
      if (expTw) {
        cnvTw = await fillGvTw(expTw.term.gene, dtcnv);
      }
    }
    cnvTableRow.style("display", cnvGeneSameAsExp ? "none" : "");
    expSearchPrompt.text(cnvGeneSameAsExp ? "Hit ENTER to launch plot." : "");
    submitBtn.style("display", cnvGeneSameAsExp ? "none" : "").property("disabled", !expTw || !cnvTw);
  }
  updateUi();
  async function fillGvTw(geneSymbol, dt) {
    const name = geneSymbol;
    const tw = {
      term: {
        id: name,
        name,
        genes: [
          {
            kind: "gene",
            id: name,
            gene: name,
            name,
            type: "geneVariant"
          }
        ],
        type: "geneVariant"
      },
      q: { type: "predefined-groupset", dtLst: [dt] }
    };
    await fillTermWrapper(tw, chartsInstance.app.vocabApi);
    return tw;
  }
  function launch() {
    if (!expTw || !cnvTw) throw "either tw is missing";
    launchPlot({
      tw1: expTw,
      tw2: cnvTw,
      chartsInstance,
      holder
    });
  }
}
export {
  makeChartBtnMenu
};
//# sourceMappingURL=summarizeCnvGeneexp-DY7TE4Y3.js.map
