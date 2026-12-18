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

// termsetting/handlers/test/NumBinaryEditor.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
var pct50 = 6.3475409836;
var pct70 = 1000.36986301355;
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
    q: {
      mode: "binary"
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
        values: handler?.editHandler?.q.cutoffPercentile === 70 ? [pct70] : [pct50]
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
        numericEditMenuVersion: ["binary"],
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
  handler.density_data = { min: 0, max: 100 };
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
  editHandler.termsetting.tw.q = { mode: "continuous" };
  test.deepEqual(
    await editHandler.getDefaultQ(),
    {
      mode: "binary",
      type: "custom-bin",
      lst: [
        {
          startunbounded: true,
          startinclusive: false,
          stopinclusive: false,
          stop: 50,
          label: "<50",
          range: '<span style="font-family:Times;font-style:italic;">x</span> <50'
        },
        {
          stopunbounded: true,
          startinclusive: true,
          stopinclusive: false,
          start: 50,
          label: "\u226550",
          range: '<span style="font-family:Times;font-style:italic;">x</span> \u226550'
        }
      ],
      cutoffType: "normal"
    },
    "should give the expected defaultQ"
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
    editHandler.dom.cutoff_div.selectAll(`input[type='number']`).size(),
    2,
    `should render cutoff inputs, absolute and in percentile`
  );
  test.equal(
    editHandler.dom.cutoff_div.selectAll(`input[type='checkbox']`).size(),
    1,
    `should render cutoff option for percentile`
  );
  test.equal(editHandler.dom.cutoffInputPercentile.style("display"), "none", `should hide percentile input by default`);
  editHandler.dom.cutoffPercentileCheckbox.property("checked", true);
  editHandler.dom.cutoffPercentileCheckbox.node().dispatchEvent(new Event("input", { bubbles: true }));
  await sleep(0);
  test.equal(
    editHandler.dom.cutoffInputPercentile.style("display"),
    "inline-block",
    `should show the percentile input when the checkbox is checked`
  );
  test.equal(
    editHandler.dom.cutoffInputPercentile.property("value"),
    "50",
    `should default to 50% percentile input value`
  );
  const newCutoff = 6.3475409836;
  const ranges = editHandler.dom.inputsDiv.node().querySelectorAll('div[name="range"]');
  test.equal(ranges[0].innerText, `x \u2264${newCutoff}`, `should render the expected first bin range`);
  test.equal(ranges[1].innerText, `x >${newCutoff}`, `should render the expected last bin range`);
  const binInputs = editHandler.dom.inputsDiv.node().querySelectorAll("input");
  test.equal(binInputs[0].value, `\u2264${newCutoff}`, `should render the expected first bin input value`);
  test.equal(binInputs[1].value, `>${newCutoff}`, `should render the expected last bin input value`);
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("cutoff interactivity", async (test) => {
  const { editHandler, holder, destroy } = await getNumericHandler();
  await editHandler.showEditMenu(holder);
  const lines = editHandler.handler.density.dom.binsize_g.selectAll("line");
  test.equal(lines.size(), 1, `should render only one draggable line in the density plot`);
  const line = lines.node();
  const x1 = Number(line.getAttribute("x1"));
  editHandler.dom.boundaryInclusionSelect.property("value", "startinclusive");
  editHandler.dom.boundaryInclusionSelect.node().dispatchEvent(new Event("change", { bubbles: true }));
  const newCutoff = 500;
  editHandler.dom.cutoffInput.property("value", newCutoff);
  editHandler.dom.cutoffInput.node().dispatchEvent(new Event("change", { bubbles: true }));
  const ranges = editHandler.dom.inputsDiv.node().querySelectorAll('div[name="range"]');
  test.equal(ranges[0].innerText, `x <${newCutoff}`, `should render the expected first bin range`);
  test.equal(ranges[1].innerText, `x \u2265${newCutoff}`, `should render the expected last bin range`);
  const binInputs = editHandler.dom.inputsDiv.node().querySelectorAll("input");
  test.equal(binInputs[0].value, `<${newCutoff}`, `should render the expected first bin input value`);
  test.equal(binInputs[1].value, `\u2265${newCutoff}`, `should render the expected last bin input value`);
  const line2 = editHandler.handler.density.dom.binsize_g.select("line").node();
  test.true(x1 <= Number(line2.getAttribute("x1")), "should trigger the density line to move to the right");
  editHandler.dom.cutoffPercentileCheckbox.property("checked", true);
  editHandler.dom.cutoffPercentileCheckbox.node().dispatchEvent(new Event("input", { bubbles: true }));
  editHandler.dom.cutoffInputPercentile.property("value", 70);
  editHandler.dom.cutoffInputPercentile.node().dispatchEvent(new Event("change", { bubbles: true }));
  await sleep(0);
  {
    const lines2 = [...editHandler.handler.density.dom.binsize_g.node().querySelectorAll("line")];
    test.deepEqual(
      lines2.map((l) => l.getAttribute("x1")),
      ["116"],
      `should re-render a draggable line in the updated x-position`
    );
    const ranges2 = editHandler.dom.inputsDiv.node().querySelectorAll('div[name="range"]');
    test.equal(ranges2[0].innerText, `x <${pct70}`, `should render the expected first bin range`);
    test.equal(ranges2[1].innerText, `x \u2265${pct70}`, `should render the expected last bin range`);
    const binInputs2 = editHandler.dom.inputsDiv.node().querySelectorAll("input");
    test.equal(binInputs2[0].value, `<${pct70}`, `should render the expected first bin input value`);
    test.equal(binInputs2[1].value, `\u2265${pct70}`, `should render the expected last bin input value`);
  }
  test.deepEqual(
    editHandler.getEditedQ(false),
    {
      mode: "binary",
      type: "custom-bin",
      lst: [
        {
          startunbounded: true,
          stop: pct70,
          startinclusive: false,
          stopinclusive: false,
          label: `<${pct70}`,
          range: `<span style="font-family:Times;font-style:italic;">x</span> <${pct70}`
        },
        {
          start: pct70,
          startinclusive: true,
          stopinclusive: false,
          stopunbounded: true,
          label: `\u2265${pct70}`,
          range: `<span style="font-family:Times;font-style:italic;">x</span> \u2265${pct70}`
        }
      ]
    },
    `should give the expected edited q object`
  );
  const density_div = editHandler.dom.density_div.node();
  await editHandler.showEditMenu(holder);
  test.equal(
    density_div,
    editHandler.dom.density_div.node(),
    `should not re-render the menu when the holder has not changed`
  );
  await editHandler.undoEdits();
  await sleep(0);
  {
    const lines2 = [...editHandler.handler.density.dom.binsize_g.node().querySelectorAll("line")];
    test.deepEqual(
      lines2.map((l) => l.getAttribute("x1")),
      ["11"],
      `should render a draggable line in the expected x-position`
    );
  }
  if (test._ok) destroy();
  test.end();
});
(0, import_tape.default)("converted term", async (test) => {
  const { editHandler, holder, destroy } = await getNumericHandler({ term: getConvertedTerm() });
  await editHandler.showEditMenu(holder);
  test.equal(
    editHandler.dom.cutoffInput.property("value"),
    String(Number((pct50 * DAY_TO_YEAR).toFixed(2))),
    `should fill the cutoff input in years`
  );
  editHandler.dom.cutoffInput.property("value", 5);
  editHandler.dom.cutoffInput.node().dispatchEvent(new Event("change", { bubbles: true }));
  const editedQ = editHandler.getEditedQ(false);
  test.deepEqual(
    [editedQ.lst[0].stop, editedQ.lst[1].start],
    [1826.25, 1826.25],
    `should store a cutoff typed in years as days`
  );
  test.deepEqual(
    editedQ.lst.map((bin) => bin.label),
    // the default boundary inclusion is stopinclusive
    ["\u22645y", ">5y"],
    `should label the two bins in years`
  );
  if (test._ok) destroy();
  test.end();
});
//# sourceMappingURL=NumBinaryEditor.unit.spec-XFV573KP.js.map
