import {
  SearchHandler
} from "./chunk-3FJWQIPD.js";
import {
  require_tape
} from "./chunk-WQTYTOKR.js";
import "./chunk-DG5GNQSU.js";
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
import {
  SINGLECELL_CELLTYPE,
  TermTypeGroups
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
import {
  __toESM
} from "./chunk-HS5PO5ZQ.js";

// termdb/handlers/test/singleCellCellType.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
function getHolder() {
  return select("body").append("div");
}
function getUsecase(plotName = "Plot A") {
  return {
    target: "sampleScatter",
    detail: "term",
    specialCase: {
      config: { name: plotName }
    }
  };
}
(0, import_tape.default)("\n", function(test) {
  test.comment("-***- termdb/handlers/singleCellCellType -***-");
  test.end();
});
(0, import_tape.default)("validateOpts() should require callback, termType2terms, and specialCase.config.name", (test) => {
  const handler = new SearchHandler();
  const holder = getHolder();
  test.throws(
    () => handler.validateOpts({
      holder,
      app: { vocabApi: { termdbConfig: { termType2terms: {} } } },
      usecase: getUsecase("Plot A")
    }),
    /callback is required/,
    "Should throw when callback is missing"
  );
  test.throws(
    () => handler.validateOpts({
      holder,
      callback: () => {
      },
      app: { vocabApi: { termdbConfig: {} } },
      usecase: getUsecase("Plot A")
    }),
    /termType2terms is required in termdbConfig for singleCellCellType handler/,
    "Should throw when termType2terms is missing"
  );
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("init() should render only terms matching usecase plot and call callback on click", async (test) => {
  const handler = new SearchHandler();
  const holder = getHolder();
  let selectedTerm;
  const scctTerms = [
    { id: "t1", name: "Myeloid", type: SINGLECELL_CELLTYPE, plot: "Plot A" },
    { id: "t2", name: "Lymphoid", type: SINGLECELL_CELLTYPE, plot: "Plot A" },
    { id: "t3", name: "Nonmatching", type: SINGLECELL_CELLTYPE, plot: "Plot B" }
  ];
  await handler.init({
    holder,
    callback: (t) => {
      selectedTerm = t;
    },
    app: {
      vocabApi: {
        termdbConfig: {
          termType2terms: {
            [TermTypeGroups.SINGLECELL_CELLTYPE]: scctTerms
          }
        }
      }
    },
    usecase: getUsecase("Plot A")
  });
  const labels = holder.selectAll(".termlabel");
  test.equal(labels.size(), 2, "Should render only two matching terms for Plot A");
  test.deepEqual(
    labels.nodes().map((n) => n.textContent),
    ["Myeloid", "Lymphoid"],
    "Should render labels in the filtered order"
  );
  const firstLabel = labels.nodes()[0];
  firstLabel.click();
  test.equal(selectedTerm?.id, "t1", "Should pass clicked term object to callback");
  test.equal(selectedTerm?.type, SINGLECELL_CELLTYPE, "Callback term type should be singleCellCellType");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("init() should render sayerror when termType2terms key is missing for singleCellCellType", async (test) => {
  const handler = new SearchHandler();
  const holder = getHolder();
  await handler.init({
    holder,
    callback: () => {
    },
    app: {
      vocabApi: {
        termdbConfig: {
          termType2terms: {
            [TermTypeGroups.DICTIONARY_VARIABLES]: []
          }
        }
      }
    },
    usecase: getUsecase("Plot A")
  });
  const errorDiv = holder.select(".sja_errorbar").node();
  test.ok(errorDiv, "Should render an error message when singleCellCellType terms are missing");
  test.ok(
    holder.text().includes(
      `termType2terms[${TermTypeGroups.SINGLECELL_CELLTYPE}]:[] is required in termdbConfig for singleCellCellType handler`
    ),
    "Should show expected configuration error text"
  );
  test.equal(holder.selectAll(".termlabel").size(), 0, "Should not render term labels when config is missing");
  if (test["_ok"]) holder.remove();
  test.end();
});
//# sourceMappingURL=singleCellCellType.unit.spec-CWVEKGUG.js.map
