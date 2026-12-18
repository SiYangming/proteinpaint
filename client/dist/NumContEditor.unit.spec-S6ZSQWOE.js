import {
  agedx
} from "./chunk-32AI7I4C.js";
import {
  termjson
} from "./chunk-CGMLQV3L.js";
import {
  require_tape
} from "./chunk-O4SX7LVO.js";
import {
  NumericHandler
} from "./chunk-C34PP6H4.js";
import "./chunk-SAUHUSEK.js";
import {
  TwRouter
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
import {
  select_default
} from "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import {
  __toESM
} from "./chunk-HS5PO5ZQ.js";

// termsetting/handlers/test/NumContEditor.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
async function getNumericHandler(opts = {}) {
  const term = JSON.parse(JSON.stringify(termjson.agedx));
  if (opts.valueConversion) term.valueConversion = opts.valueConversion;
  const rawTw = {
    term,
    q: Object.assign({ mode: "continuous" }, opts.q)
  };
  const tw = await TwRouter.initRaw(rawTw);
  const handler = new NumericHandler({
    termsetting: {
      tw,
      term: rawTw.term,
      q: rawTw.q,
      opts: {
        numericEditMenuVersion: ["continuous", "discrete", "binary", "spline"],
        usecase: opts.usecase
      },
      api: {
        runCallback() {
        }
      },
      dom: {
        tip: {
          hide() {
          }
        }
      },
      vocabApi: {
        getViolinBox() {
          return agedx;
        }
      }
    }
  });
  const holder = select_default("body").append("div").style("position", "relative").style("width", "fit-content").style("margin", "20px").style("padding", "5px").style("border", "1px solid #000");
  await handler.setEditHandler(handler.tabs[0]);
  return {
    rawTw,
    tw,
    handler,
    editHandler: handler.editHandler,
    holder,
    destroy: () => {
      if ("destroy" in handler.editHandler) handler.editHandler.destroy();
      if (typeof handler.destroy == "function") handler.destroy();
      holder.remove();
    }
  };
}
(0, import_tape.default)("\n", (test) => {
  test.comment("-***- NumContEditor.unit.spec -***-");
  test.end();
});
(0, import_tape.default)("no opts.usecase", async (test) => {
  const { editHandler, holder, destroy } = await getNumericHandler();
  await editHandler.showEditMenu(holder);
  test.equal(editHandler.dom?.density_div.selectAll("svg").size(), 1, `should render a density plot svg`);
  test.equal(
    editHandler.dom.inputsDiv.selectAll("option").size(),
    5,
    `should render scale dropdown with the expected number of options`
  );
  test.equal(
    editHandler.dom.inputsDiv.selectAll(`input[type='checkbox']`).size(),
    0,
    `should not render a checkbox for z-score conversion`
  );
  const scaleValue = 100;
  editHandler.dom?.scaleSelect.property("value", scaleValue);
  editHandler.dom?.scaleSelect.node().dispatchEvent(new Event("change", { bubbles: true }));
  test.equal(editHandler.q.scale, scaleValue, `should set q.scale to ${scaleValue}`);
  test.deepEqual(
    editHandler.getEditedQ(),
    { mode: "continuous", isAtomic: true, hiddenValues: {}, scale: 100 },
    `should give the expected edited q object`
  );
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)(`opts.usecase={target: 'matrix'}`, async (test) => {
  const { editHandler, holder, destroy } = await getNumericHandler({ usecase: { target: "matrix" } });
  await editHandler.showEditMenu(holder);
  test.equal(editHandler.dom?.density_div.selectAll("svg").size(), 1, `should render a density plot svg`);
  test.equal(
    editHandler.dom?.inputsDiv.selectAll("option").size(),
    5,
    `should render scale dropdown with the expected number of options`
  );
  test.equal(
    editHandler.dom?.inputsDiv.selectAll(`input[type='checkbox']`).size(),
    1,
    `should render a checkbox for z-score conversion`
  );
  const scaleValue = 1e3;
  editHandler.dom.scaleSelect.property("value", scaleValue);
  editHandler.dom.scaleSelect.node().dispatchEvent(new Event("change", { bubbles: true }));
  editHandler.dom.convert2ZCheckbox.property("checked", true);
  editHandler.dom.convert2ZCheckbox.node().dispatchEvent(new Event("input", { bubbles: true }));
  test.equal(editHandler.q.scale, void 0, `should delete q.scale when convert2ZCheckbox is checked`);
  editHandler.dom.scaleSelect.property("value", scaleValue);
  editHandler.dom.scaleSelect.node().dispatchEvent(new Event("change", { bubbles: true }));
  test.equal(
    editHandler.dom.convert2ZCheckbox.property("checked"),
    false,
    `should set convert2ZCheckbox to false when scale is set to >1`
  );
  test.deepEqual(
    editHandler.getEditedQ(),
    { mode: "continuous", isAtomic: true, hiddenValues: {}, convert2ZScore: false, scale: 1e3 },
    `should give the expected edited q object`
  );
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("log10(X+1) scaling option", async (test) => {
  const { editHandler, holder, destroy } = await getNumericHandler({ usecase: { target: "matrix" } });
  await editHandler.showEditMenu(holder);
  const select = editHandler.dom.scaleSelect;
  const change = (value) => {
    select.property("value", value);
    select.node().dispatchEvent(new Event("change", { bubbles: true }));
  };
  change("100");
  change("log10p1");
  test.equal(editHandler.q.transform, "log10p1", `should set q.transform='log10p1'`);
  test.equal(editHandler.q.scale, void 0, `should delete q.scale when log10(X+1) is selected`);
  test.deepEqual(
    editHandler.getEditedQ(),
    { mode: "continuous", isAtomic: true, hiddenValues: {}, convert2ZScore: false, transform: "log10p1" },
    `should give the expected edited q object`
  );
  change("10");
  test.equal(editHandler.q.transform, void 0, `should delete q.transform when a Per N option is selected`);
  test.equal(editHandler.q.scale, 10, `should set q.scale when a Per N option is selected`);
  change("log10p1");
  editHandler.dom.convert2ZCheckbox.property("checked", true);
  editHandler.dom.convert2ZCheckbox.node().dispatchEvent(new Event("input", { bubbles: true }));
  test.equal(editHandler.q.transform, void 0, `should delete q.transform when convert2ZCheckbox is checked`);
  test.equal(select.property("value"), "1", `should reset the dropdown to No Scaling when convert2ZCheckbox is checked`);
  change("1");
  test.deepEqual(
    editHandler.getEditedQ(),
    { mode: "continuous", isAtomic: true, hiddenValues: {}, convert2ZScore: true },
    `should have neither q.scale nor q.transform for No Scaling`
  );
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("log10(X+1) is selected for a tw with q.transform", async (test) => {
  const { editHandler, holder, destroy } = await getNumericHandler({ q: { transform: "log10p1" } });
  await editHandler.showEditMenu(holder);
  test.equal(editHandler.dom.scaleSelect.property("value"), "log10p1", `should select the log10(X+1) option`);
  test.equal(editHandler.getEditedQ().transform, "log10p1", `should keep q.transform in the edited q`);
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("no log10(X+1) option for a term with valueConversion", async (test) => {
  const { editHandler, holder, destroy } = await getNumericHandler({
    valueConversion: { fromUnit: "day", toUnit: "year", scaleFactor: "0.00274" }
  });
  await editHandler.showEditMenu(holder);
  const values = editHandler.dom.scaleSelect.selectAll("option").nodes().map((o) => o.value);
  test.deepEqual(values, ["1", "10", "100", "1000"], `should not render the log10(X+1) option`);
  if (test._ok) destroy();
  test.end();
});
//# sourceMappingURL=NumContEditor.unit.spec-S6ZSQWOE.js.map
