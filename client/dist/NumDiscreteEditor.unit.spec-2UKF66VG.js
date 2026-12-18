import {
  sleep
} from "./chunk-WAVFCHC4.js";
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

// termsetting/handlers/test/NumDiscreteEditor.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
async function getNumericHandler(opts = {}) {
  const term = opts.term || JSON.parse(JSON.stringify(termjson.agedx));
  if (term.bins.default.type == "regular-bin") term.bins.default.bin_size = 500;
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
  test.comment("-***- NumDiscreteEditor.unit.spec -***-");
  test.end();
});
(0, import_tape.default)("handler methods", async (test) => {
  const { editHandler, destroy } = await getNumericHandler();
  editHandler.setDefaultBoundaryInclusion();
  test.equal(editHandler.boundaryInclusion, "stopinclusive", "should set the expected default boundaryInclusion");
  editHandler.termsetting.tw.q = {
    mode: "discrete",
    type: "custom-bin",
    lst: [
      { start: 0, stop: 5, startinclusive: true },
      { start: 5, stop: 10, startinclusive: true }
    ]
  };
  editHandler.setDefaultBoundaryInclusion();
  test.equal(
    editHandler.boundaryInclusion,
    "startinclusive",
    "should set the expected default boundaryInclusion for custom-bin"
  );
  editHandler.termsetting.tw.q = { mode: "continuous" };
  editHandler.setDefaultBoundaryInclusion();
  test.equal(
    editHandler.boundaryInclusion,
    "stopinclusive",
    `should set the expected default boundaryInclusion when q.mode != 'discrete'`
  );
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("initial rendered UI", async (test) => {
  const { editHandler, holder, destroy } = await getNumericHandler();
  await editHandler.showEditMenu(holder);
  test.equal(editHandler.dom?.density_div.selectAll("svg").size(), 1, `should render a density plot svg`);
  test.equal(
    editHandler.dom.boundaryInclusionDiv.selectAll("option").size(),
    2,
    `should render a boundary inclusion dropdown with 2 options`
  );
  test.equal(
    editHandler.dom.boundaryInclusionDiv.select("select").property("value"),
    "stopinclusive",
    `should default to startinclusive boundary inclusion input value`
  );
  test.deepEqual(
    [...editHandler.dom.binsDiv.node().querySelectorAll(`button[data-testid='sja_toggle_button']`)].map(
      (b) => b.firstChild.innerText
    ),
    ["Same bin size", "Varying bin sizes"],
    `should render 2 toggle buttons, one each for regular-bin and custom-bin menu`
  );
  const boundaryInclusionDiv = editHandler.dom.boundaryInclusionDiv.node();
  await editHandler.showEditMenu(holder);
  test.equal(
    boundaryInclusionDiv,
    editHandler.dom.boundaryInclusionDiv.node(),
    `should not re-render the menu when the holder has not changed`
  );
  editHandler.dom.boundaryInput.property("value", "startinclusive");
  editHandler.dom.boundaryInput.node().dispatchEvent(new Event("change", { bubbles: true }));
  test.deepEqual(
    editHandler.getEditedQ(false),
    {
      mode: "discrete",
      type: "regular-bin",
      startinclusive: true,
      stopinclusive: false,
      bin_size: 500,
      first_bin: { startunbounded: true, stop: 2 },
      rounding: ".0f"
    },
    `should give the expected edited tw.q object`
  );
  await editHandler.undoEdits();
  test.deepEqual(
    editHandler.getEditedQ(false),
    {
      mode: "discrete",
      type: "regular-bin",
      startinclusive: false,
      stopinclusive: true,
      bin_size: 500,
      first_bin: { startunbounded: true, stop: 2 },
      rounding: ".0f"
    },
    `should give the expected edited tw.q object`
  );
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("re-showing the menu for a term whose default bin type is custom-bin", async (test) => {
  const term = JSON.parse(JSON.stringify(termjson.agedx));
  term.bins = {
    default: {
      mode: "discrete",
      type: "custom-bin",
      lst: [
        { startunbounded: true, stop: 10950, stopinclusive: true, label: "<=30 years" },
        { start: 10950, stop: 21900, stopinclusive: true, label: "30-60 years" },
        { start: 21900, stopunbounded: true, startinclusive: false, label: ">60 years" }
      ]
    }
  };
  const { editHandler, holder, destroy } = await getNumericHandler({ term });
  await editHandler.showEditMenu(holder);
  await sleep(0);
  test.equal(editHandler.tabs, void 0, `should not render a regular/custom bin switch`);
  let err;
  try {
    await editHandler.showEditMenu(holder);
    await sleep(0);
  } catch (e) {
    err = e;
  }
  test.equal(err, void 0, `should not throw when the menu is shown again on the same holder`);
  test.equal(
    holder.node().querySelectorAll("textarea").length,
    1,
    `should keep the custom bin boundary input rendered`
  );
  if (test._ok) destroy();
  test.end();
});
//# sourceMappingURL=NumDiscreteEditor.unit.spec-2UKF66VG.js.map
