import {
  launchPlot
} from "./chunk-MZ3ECBP3.js";
import {
  addGeneSearchbox,
  fillTermWrapper,
  make_one_checkbox,
  table2col
} from "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import {
  Menu
} from "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import {
  dtcnv,
  dtsnvindel
} from "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import {
  select_default
} from "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/summarizeMutationCnv.ts
var tip = new Menu({ padding: "0px" });
async function makeChartBtnMenu(holder, chartsInstance) {
  let mutTw, cnvTw, cnvGeneSameAsMut = true, mutSearchPrompt, cnvTableRow;
  make_one_checkbox({
    holder: holder.append("div").style("margin", "20px 10px 5px 15px"),
    labeltext: "Use Same Gene For CNV",
    checked: true,
    testid: "sjpp-summarizeMutationCnv-useSameGeneCheckbox",
    callback: async (checked) => {
      cnvGeneSameAsMut = checked;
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
    td1.text("Search Gene for Mutation");
    const searchDiv = td2.append("div");
    mutSearchPrompt = td2.append("div").style("font-size", ".7em");
    const result = addGeneSearchbox({
      row: searchDiv,
      tip,
      searchOnly: "gene",
      testid: "sjpp-summarizeMutationCnv-genesearch-mutation",
      genome: chartsInstance.app.opts.genome,
      callback: async () => {
        mutSearchPrompt.text("LOADING ...");
        try {
          mutTw = await fillGvTw(result.geneSymbol, dtsnvindel);
          await updateUi();
          if (cnvGeneSameAsMut) launch();
          mutSearchPrompt.text("");
        } catch (e) {
          mutSearchPrompt.text("Error: " + (e.message || e));
          if (e.stack) console.log(e.stack);
        }
      }
    });
  }
  {
    const [td1, td2] = table.addRow();
    cnvTableRow = select_default(td1.node().parentNode);
    td1.text("Search Gene for CNV");
    const searchDiv = td2.append("div");
    const cnvSearchPrompt = td2.append("div").style("font-size", ".7em");
    const result = addGeneSearchbox({
      row: searchDiv,
      tip,
      searchOnly: "gene",
      testid: "sjpp-summarizeMutationCnv-genesearch-cnv",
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
  const submitBtn = holder.append("button").attr("data-testid", "sjpp-summarizeMutationCnv-submitBtn").text("Launch Plot").style("margin", "0px 15px 15px 15px").property("disabled", true).on("click", launch);
  async function updateUi() {
    if (cnvGeneSameAsMut) {
      if (mutTw) {
        cnvTw = await fillGvTw(mutTw.term.id, dtcnv);
      }
    }
    cnvTableRow.style("display", cnvGeneSameAsMut ? "none" : "");
    mutSearchPrompt.text(cnvGeneSameAsMut ? "Hit ENTER to launch plot." : "");
    submitBtn.style("display", cnvGeneSameAsMut ? "none" : "").property("disabled", !mutTw || !cnvTw);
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
    if (!mutTw || !cnvTw) throw "either tw is missing";
    launchPlot({
      tw1: mutTw,
      tw2: cnvTw,
      chartsInstance,
      holder
    });
  }
}
export {
  makeChartBtnMenu
};
//# sourceMappingURL=summarizeMutationCnv-TKEV2QX7.js.map
