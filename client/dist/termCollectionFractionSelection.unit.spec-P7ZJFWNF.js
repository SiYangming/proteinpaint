import {
  require_tape
} from "./chunk-O4SX7LVO.js";
import {
  mayRenderFractionSelection,
  renderFractionSelection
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

// termdb/handlers/test/termCollectionFractionSelection.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
function getDivs() {
  const holder = select_default("body").append("div");
  return { holder, listDiv: holder.append("div"), fractionDiv: holder.append("div").style("display", "none") };
}
function getCollectionTerm(overrides = {}) {
  return {
    type: "termCollection",
    isCustom: true,
    memberType: "numeric",
    name: "Splice junction event",
    termlst: [
      { id: "junction-1", name: "junction-1" },
      { id: "junction-2", name: "junction-2" }
    ],
    ...overrides
  };
}
(0, import_tape.default)("\n", function(test) {
  test.comment("-***- termdb/handlers/termCollectionFractionSelection -***-");
  test.end();
});
(0, import_tape.default)("mayRenderFractionSelection() renders the chooser for a numeric collection", (test) => {
  const { holder, listDiv, fractionDiv } = getDivs();
  let selected;
  const term = getCollectionTerm();
  const isStaged = mayRenderFractionSelection({
    term,
    selectionMode: "fraction",
    listDiv,
    fractionDiv,
    callback: (tw) => selected = tw
  });
  test.equal(isStaged, true, "defers the selection to the chooser");
  test.equal(listDiv.style("display"), "none", "hides the term list");
  test.ok(fractionDiv.text().includes("Denominator"), "renders the denominator selector");
  test.ok(fractionDiv.text().includes("Numerator"), "renders the numerator selector");
  fractionDiv.select('[data-testid="sjpp-term-collection-fraction-select"]').node().click();
  test.equal(selected?.type, "TermCollectionTWFraction", "submits a fraction wrapper");
  test.deepEqual(selected?.q.denominators, ["junction-1", "junction-2"], "defaults all members as denominators");
  test.deepEqual(selected?.q.numerators, ["junction-1"], "defaults only the first member as numerator");
  test.equal(selected?.term, term, "wraps the clicked term as is");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("mayRenderFractionSelection() back button restores the term list", (test) => {
  const { holder, listDiv, fractionDiv } = getDivs();
  mayRenderFractionSelection({
    term: getCollectionTerm(),
    selectionMode: "fraction",
    listDiv,
    fractionDiv,
    callback: () => {
    }
  });
  fractionDiv.select('[data-testid="sjpp-term-collection-fraction-back"]').node().click();
  test.notEqual(listDiv.style("display"), "none", "shows the term list again");
  test.equal(fractionDiv.style("display"), "none", "hides the chooser");
  test.equal(fractionDiv.selectAll("*").size(), 0, "clears the chooser");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("mayRenderFractionSelection() skips terms that do not require a fraction", (test) => {
  const cases = [
    { label: "no fraction selection mode", selectionMode: void 0, term: getCollectionTerm() },
    {
      label: "categorical collection",
      selectionMode: "fraction",
      term: getCollectionTerm({ memberType: "categorical" })
    },
    { label: "collection without members", selectionMode: "fraction", term: getCollectionTerm({ termlst: [] }) },
    { label: "non-collection term", selectionMode: "fraction", term: { type: "junction", id: "junction-1" } }
  ];
  for (const c of cases) {
    const { holder, listDiv, fractionDiv } = getDivs();
    const isStaged = mayRenderFractionSelection({
      term: c.term,
      selectionMode: c.selectionMode,
      listDiv,
      fractionDiv,
      callback: () => {
      }
    });
    test.equal(isStaged, false, `does not stage a selection for ${c.label}`);
    test.equal(fractionDiv.selectAll("*").size(), 0, `renders no chooser for ${c.label}`);
    test.notEqual(listDiv.style("display"), "none", `keeps the term list visible for ${c.label}`);
    if (test["_ok"]) holder.remove();
  }
  test.end();
});
(0, import_tape.default)("renderFractionSelection() only renders the Select button with a selectCallback", (test) => {
  const holder = select_default("body").append("div");
  const term = getCollectionTerm();
  renderFractionSelection({
    holder,
    termlst: term.termlst,
    selection: { numerators: ["junction-1"], denominators: ["junction-1", "junction-2"] }
  });
  test.equal(
    holder.selectAll('[data-testid="sjpp-term-collection-fraction-select"]').size(),
    0,
    "renders no button for a caller with its own apply button"
  );
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("renderFractionSelection() disables the Select button for an inapplicable selection", (test) => {
  const holder = select_default("body").append("div");
  const term = getCollectionTerm({
    termlst: [
      { id: "junction-1", name: "junction-1" },
      { id: "junction-2", name: "junction-2" },
      { id: "junction-3", name: "junction-3" }
    ]
  });
  const selected = [];
  const selection = { numerators: ["junction-1"], denominators: term.termlst.map((t) => t.id) };
  renderFractionSelection({
    holder,
    termlst: term.termlst,
    selection,
    selectCallback: (s) => selected.push(structuredClone(s))
  });
  const selectBtn = holder.select('[data-testid="sjpp-term-collection-fraction-select"]').node();
  const numerators = holder.selectAll('[data-testid="sjpp-term-collection-numerator"]').nodes();
  const denominators = holder.selectAll('[data-testid="sjpp-term-collection-denominator"]').nodes();
  test.equal(selectBtn.disabled, false, "enables the button for the starting selection");
  numerators[0].click();
  test.equal(selectBtn.disabled, true, "disables the button without a numerator");
  test.ok(`${selectBtn.title}`.includes("numerator"), `titles the button with the reason: ${selectBtn.title}`);
  selectBtn.click();
  test.equal(selected.length, 0, "a disabled button does not submit the selection");
  numerators[0].click();
  denominators[1].click();
  test.equal(selectBtn.disabled, false, "stays enabled with two denominators");
  denominators[2].click();
  test.equal(selectBtn.disabled, true, "disables the button with a single denominator");
  test.ok(`${selectBtn.title}`.includes("denominator"), `titles the button with the reason: ${selectBtn.title}`);
  denominators[1].click();
  test.equal(selectBtn.disabled, false, "re-enables the button for an applicable selection");
  selectBtn.click();
  test.deepEqual(
    selected,
    [{ numerators: ["junction-1"], denominators: ["junction-1", "junction-2"] }],
    "submits the current selection"
  );
  if (test["_ok"]) holder.remove();
  test.end();
});
//# sourceMappingURL=termCollectionFractionSelection.unit.spec-P7ZJFWNF.js.map
