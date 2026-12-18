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

// termsetting/handlers/test/NumSplineEditor.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
var DAY_TO_YEAR = 1 / 365.25;
function getConvertedTerm() {
  const term = JSON.parse(JSON.stringify(termjson.agedx));
  term.valueConversion = { fromUnit: "day", toUnit: "year", scaleFactor: DAY_TO_YEAR };
  return term;
}
async function getNumericHandler(opts = {}) {
  const term = opts.term || JSON.parse(JSON.stringify(termjson.agedx));
  const rawTw = {
    term,
    q: opts.q || {
      mode: "spline",
      //[{value: 0.04}, {value: 3.13}, {value: 8.16}, {value: 17.87}]
      knots: [{ value: 10 }, { value: 100 }, { value: 500 }, { value: 1e3 }]
    }
  };
  let handler = {};
  const vocabApi = {
    state: {
      termfilter: { filter: { type: "tvslst", in: "", lst: [] } }
    },
    getViolinBox() {
      return agedx;
    },
    getPercentile() {
      return {
        values: [0.03537315665, 3.13072460515, 8.164619357749999, 17.8726813385]
      };
    }
  };
  const tw = await TwRouter.initRaw(rawTw, { vocabApi });
  handler = new NumericHandler({
    termsetting: {
      tw,
      term: rawTw.term,
      q: rawTw.q,
      opts: {
        numericEditMenuVersion: ["spline"],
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
  test.comment("-***- NumBinaryEditor.unit.spec -***-");
  test.end();
});
(0, import_tape.default)("handler methods", async (test) => {
  const { editHandler, destroy } = await getNumericHandler();
  test.deepEqual(editHandler.getPillStatus(), { text: "cubic spline" }, "should give the expected status");
  editHandler.termsetting.tw.q = { mode: "discrete" };
  test.deepEqual(
    await editHandler.getDefaultQ(),
    { mode: "spline", knots: [{ value: "0.04" }, { value: "3.13" }, { value: "8.16" }, { value: "17.87" }] },
    "should give the expected defaultQ"
  );
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("initial rendered UI", async (test) => {
  const { editHandler, holder, destroy } = await getNumericHandler();
  await editHandler.showEditMenu(holder);
  test.equal(editHandler.dom?.density_div.selectAll("svg").size(), 1, `should render a density plot svg`);
  const lines = [...editHandler.handler.density.dom.binsize_g.node().querySelectorAll("line")];
  test.equal(lines.length, 4, `should render 4 draggable lines in the density plot`);
  test.deepEqual(
    lines.map((l) => l.getAttribute("x1")),
    ["11", "21", "63", "116"],
    `should render the draggable lines in the expected x-positions`
  );
  test.equal(
    editHandler.dom.customKnotsInput.property("value"),
    "10\n100\n500\n1000",
    "should display line-separated values in the knots inputs"
  );
  test.equal(editHandler.dom.knot_select_div.selectAll("select").size(), 1, `should render an auto-compute dropdown`);
  test.equal(
    editHandler.dom.knot_select_div.select("select").property("value"),
    "4",
    `should default to 4 knots for auto-compute`
  );
  const density_div = editHandler.dom.density_div.node();
  await editHandler.showEditMenu(holder);
  test.equal(
    density_div,
    editHandler.dom.density_div.node(),
    `should not re-render the menu when the holder has not changed`
  );
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("knots interactivity", async (test) => {
  const { editHandler, holder, destroy } = await getNumericHandler();
  await editHandler.showEditMenu(holder);
  const newKnots = [10, 200, 600, 3e3];
  editHandler.dom.customKnotsInput.property("value", newKnots.join("\n"));
  editHandler.dom.customKnotsInput.node().dispatchEvent(new Event("change", { bubbles: true }));
  const lines = [...editHandler.handler.density.dom.binsize_g.node().querySelectorAll("line")];
  test.deepEqual(
    lines.map((l) => l.getAttribute("x1")),
    ["11", "31", "74", "328"],
    `should re-render the draggable lines in the updated x-positions`
  );
  test.deepEqual(
    editHandler.getEditedQ(false),
    { mode: "spline", knots: newKnots.map((value) => ({ value })) },
    `should give the expected edited q object`
  );
  editHandler.undoEdits();
  await sleep(0);
  {
    const lines2 = [...editHandler.handler.density.dom.binsize_g.node().querySelectorAll("line")];
    test.equal(lines2.length, 4, `should render 4 draggable lines in the density plot`);
    test.deepEqual(
      lines2.map((l) => l.getAttribute("x1")),
      ["11", "21", "63", "116"],
      `should render the draggable lines in the expected x-positions`
    );
  }
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("converted term", async (test) => {
  const q = { mode: "spline", knots: [365.25, 1826.25, 2922, 3652.5].map((value) => ({ value })) };
  const { editHandler, holder, destroy } = await getNumericHandler({ term: getConvertedTerm(), q });
  await editHandler.showEditMenu(holder);
  test.equal(
    editHandler.dom.customKnotsInput.property("value"),
    "1\n5\n8\n10",
    `should fill the knots textarea in years`
  );
  test.equal(
    editHandler.dom.density_div.node().nextSibling.firstChild.innerText.includes("unit of year"),
    true,
    `should note the unit immediately under the density plot`
  );
  editHandler.dom.customKnotsInput.property("value", [2, 6].join("\n"));
  editHandler.dom.customKnotsInput.node().dispatchEvent(new Event("change", { bubbles: true }));
  test.deepEqual(
    editHandler.getEditedQ(false),
    { mode: "spline", knots: [{ value: 730.5 }, { value: 2191.5 }] },
    `should give an edited q whose knots are in days`
  );
  if (test._ok) destroy();
  test.end();
});
//# sourceMappingURL=NumSplineEditor.unit.spec-FFMWY6IC.js.map
