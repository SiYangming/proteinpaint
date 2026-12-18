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

// termsetting/handlers/test/NumRegularBinEditor.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
var DAY_TO_YEAR = 1 / 365.25;
function getConvertedTerm() {
  const term = JSON.parse(JSON.stringify(termjson.agedx));
  term.valueConversion = { fromUnit: "day", toUnit: "year", scaleFactor: DAY_TO_YEAR };
  term.bins.default = {
    type: "regular-bin",
    label_offset: 1,
    bin_size: 365.25,
    first_bin: { startunbounded: true, stop: 365.25 }
  };
  return term;
}
async function getNumericHandler(opts = {}) {
  const term = opts.term || JSON.parse(JSON.stringify(termjson.agedx));
  if (term.bins.default.type == "regular-bin" && !opts.term) term.bins.default.bin_size = 500;
  const rawTw = {
    term,
    q: term.bins.default
  };
  let handler = {};
  const vocabApi = {
    state: {
      termfilter: { filter: { type: "tvslst", in: "", lst: [] } }
    },
    getViolinBox() {
      return agedx;
    }
  };
  const tw = await TwRouter.initRaw(rawTw, { vocabApi });
  handler = new NumericHandler({
    termsetting: {
      tw,
      term: rawTw.term,
      q: rawTw.q,
      opts: {
        numericEditMenuVersion: ["discrete"],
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
      vocabApi
    }
  });
  handler.density_data = { min: agedx.min, max: agedx.max };
  const holder = select_default("body").append("div").style("position", "relative").style("width", "fit-content").style("margin", "20px").style("padding", "5px").style("border", "1px solid #000");
  handler.dom.editDiv = holder;
  await handler.setEditHandler(handler.tabs[0]);
  const binsEditor = handler.editHandler.editorsByType["regular-bin"];
  return {
    rawTw,
    tw,
    handler,
    editHandler: handler.editHandler,
    binsEditor,
    holder,
    destroy: () => {
      if ("destroy" in handler.editHandler) handler.editHandler.destroy();
      if (typeof handler.destroy == "function") handler.destroy();
      holder.remove();
    }
  };
}
(0, import_tape.default)("\n", (test) => {
  test.comment("-***- NumRegularBinEditor.unit.spec -***-");
  test.end();
});
(0, import_tape.default)("handler methods", async (test) => {
  const { binsEditor, destroy } = await getNumericHandler();
  test.deepEqual(
    binsEditor.getDefaultQ(),
    {
      type: "regular-bin",
      label_offset: 1,
      bin_size: 500,
      first_bin: { startunbounded: true, stop: 2 },
      isAtomic: true,
      mode: "discrete",
      hiddenValues: {}
    },
    `should give the expected default tw.q object`
  );
  binsEditor.tw.q = { mode: "continuous" };
  test.deepEqual(
    binsEditor.getDefaultQ(),
    {
      type: "regular-bin",
      label_offset: 1,
      bin_size: 500,
      first_bin: { startunbounded: true, stop: 2 },
      isAtomic: true,
      mode: "discrete",
      hiddenValues: {}
    },
    `should give the expected default tw.q object if the mode is not discrete`
  );
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("initial rendered UI", async (test) => {
  const { editHandler, binsEditor, holder, destroy } = await getNumericHandler();
  await editHandler.showEditMenu(holder);
  test.equal(binsEditor.dom.binsTable.selectAll("tr").size(), 3, `should render a boundary inputs table with 3 rows`);
  const numberInputs = binsEditor.dom.binsTable.node().querySelectorAll(`input[type='number']`);
  test.equal(
    numberInputs.length,
    3,
    `should render 3 number inputs for bin size, first bin stop, and optional last bin start`
  );
  test.equal(
    numberInputs[2].parentNode?.style.display,
    "none",
    `should hide the input for last bin start, if not specified in q`
  );
  const radios = binsEditor.dom.binsTable.node().querySelectorAll(`input[type='radio']`);
  test.equal(radios.length, 2, `should render 2 radio inputs for optional last bin`);
  test.equal(radios[0].checked, true, `should checked the automatic last bin start radio`);
  test.equal(radios[1].checked, false, `should not check the fixed last bin start radio`);
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("edit interactivity", async (test) => {
  const { editHandler, binsEditor, holder, destroy } = await getNumericHandler();
  await editHandler.showEditMenu(holder);
  binsEditor.dom.bin_size_input.property("value", 300);
  binsEditor.dom.bin_size_input.node().dispatchEvent(new Event("change", { bubbles: true }));
  binsEditor.dom.first_stop_input.property("value", 100);
  binsEditor.dom.first_stop_input.node().dispatchEvent(new Event("change", { bubbles: true }));
  binsEditor.dom.fixed_radio.property("checked", true);
  binsEditor.dom.fixed_radio.node().dispatchEvent(new Event("input", { bubbles: true }));
  binsEditor.dom.last_start_input.property("value", 1e3);
  binsEditor.dom.last_start_input.node().dispatchEvent(new Event("change", { bubbles: true }));
  test.equal(
    binsEditor.dom.last_start_input.style("display"),
    "inline-block",
    `should display the last start input when fixed stop option is selected`
  );
  test.deepEqual(
    editHandler.getEditedQ(false),
    {
      mode: "discrete",
      type: "regular-bin",
      startinclusive: false,
      stopinclusive: true,
      bin_size: 300,
      first_bin: { startunbounded: true, stop: 100 },
      rounding: ".0f",
      last_bin: { start: 1e3, stopunbounded: true }
    },
    `should give the expected edited tw.q object`
  );
  {
    const lines = [...editHandler.handler.density.dom.binsize_g.node().querySelectorAll("line")];
    test.deepEqual(
      lines.filter((l) => l.style.display !== "none").map((l) => l.getAttribute("x1")),
      ["21", "52", "84", "116"],
      `should render 4 lines in the expected x-positions of the density plot`
    );
  }
  const binsTable = binsEditor.dom.binsTable.node();
  await binsEditor.render(editHandler.dom.binsDiv.node().firstChild);
  test.equal(
    binsTable,
    binsEditor.dom.binsTable.node(),
    `should not re-render the menu when the holder has not changed`
  );
  await editHandler.undoEdits();
  {
    const lines = [...editHandler.handler.density.dom.binsize_g.node().querySelectorAll("line")];
    test.deepEqual(
      lines.map((l) => l.getAttribute("x1")),
      ["10", "63", "116", "169", "223", "276", "329", "382", "435", "488"],
      `should render a draggable line in the expected x-position`
    );
  }
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("converted term", async (test) => {
  const alerts = [];
  const origAlert = window.alert;
  window.alert = (msg) => alerts.push(msg);
  const { editHandler, binsEditor, holder, destroy } = await getNumericHandler({ term: getConvertedTerm() });
  await editHandler.showEditMenu(holder);
  test.equal(binsEditor.dom.bin_size_input.property("value"), "1", `should fill the bin size input in years`);
  test.equal(binsEditor.dom.first_stop_input.property("value"), "1", `should fill the first bin stop input in years`);
  test.equal(binsEditor.q.bin_size, 365.25, `should keep the bin size of q in days`);
  const note = editHandler.dom.density_div.node().nextSibling;
  test.equal(note?.innerText.includes("unit of year"), true, `should note the unit immediately under the density plot`);
  test.equal(
    editHandler.dom.boundaryInclusionDiv.node().previousSibling,
    note,
    `should note the unit above the boundary inclusion row`
  );
  binsEditor.dom.bin_size_input.property("value", 2.5);
  binsEditor.dom.bin_size_input.node().dispatchEvent(new Event("change", { bubbles: true }));
  test.equal(binsEditor.q.bin_size, 913.125, `should store a bin size typed in years as days`);
  binsEditor.dom.first_stop_input.property("value", 3);
  binsEditor.dom.first_stop_input.node().dispatchEvent(new Event("change", { bubbles: true }));
  binsEditor.dom.fixed_radio.property("checked", true);
  binsEditor.dom.fixed_radio.node().dispatchEvent(new Event("input", { bubbles: true }));
  binsEditor.dom.last_start_input.property("value", 10);
  binsEditor.dom.last_start_input.node().dispatchEvent(new Event("change", { bubbles: true }));
  test.deepEqual(
    editHandler.getEditedQ(false),
    {
      mode: "discrete",
      type: "regular-bin",
      startinclusive: false,
      stopinclusive: true,
      bin_size: 913.125,
      first_bin: { startunbounded: true, stop: 1095.75 },
      rounding: ".0f",
      last_bin: { start: 3652.5, stopunbounded: true }
    },
    `should give an edited q in the stored unit, rounding the bin labels as whole days`
  );
  test.deepEqual(alerts, [], `should not alert for a value that the editor filled in itself`);
  window.alert = origAlert;
  if (test._ok) destroy();
  test.end();
});
//# sourceMappingURL=NumRegularBinEditor.unit.spec-S5TFXCOB.js.map
