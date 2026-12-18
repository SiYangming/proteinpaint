import {
  Matrix
} from "./chunk-ZLIHNWZ3.js";
import "./chunk-LSVHDCSY.js";
import "./chunk-3QA2MDYR.js";
import "./chunk-JNBSFBYR.js";
import "./chunk-YRIBTKTO.js";
import "./chunk-ATIETXFH.js";
import "./chunk-IQMEEWOD.js";
import "./chunk-L74OXSFO.js";
import "./chunk-5NLMTOMK.js";
import "./chunk-CSK6UVYN.js";
import "./chunk-HQG2EYC5.js";
import "./chunk-C2MCQZWH.js";
import "./chunk-DDKS3MV3.js";
import "./chunk-YP5PUJES.js";
import "./chunk-BIZXN36R.js";
import "./chunk-JON7B2YQ.js";
import {
  require_tape
} from "./chunk-O4SX7LVO.js";
import "./chunk-V2OJLJSK.js";
import "./chunk-WUBUTTA3.js";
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

// plots/matrix/test/matrix.unit.spec.js
var import_tape = __toESM(require_tape(), 1);
var filter0A = { op: "in", content: { field: "cases.project.project_id", value: "TCGA-PAAD" } };
var filter0B = { op: "in", content: { field: "cases.project.project_id", value: "TCGA-LAML" } };
var i = 0;
function getMatrix() {
  const id = `_${i++}`;
  const holder = select_default("body").append("div").attr("class", "sja_root_holder");
  return {
    id,
    app: {
      vocabApi: {
        hasVerifiedToken: () => true,
        tokenVerificationMessage: void 0
      }
    },
    // as assigned in main(), where settings.matrix is filled-in from config.settings
    settings: { matrix: { showHints: ["genesetEdit"] } },
    dom: {
      cohortMsgDiv: holder.append("div").style("display", "none")
    },
    controlsRenderer: { btns: select_default(null) },
    getState: Matrix.prototype.getState,
    mayDisplayCohortMessage: Matrix.prototype.mayDisplayCohortMessage
  };
}
function getAppState(filter0) {
  return {
    plots: [],
    termfilter: {
      filter: { type: "tvslst", join: "", in: 1, lst: [] },
      filter0
    },
    termdbConfig: {},
    vocab: {},
    nav: {},
    groups: []
  };
}
function update(matrix, filter0) {
  const appState = getAppState(filter0);
  appState.plots.push({ id: matrix.id, settings: { matrix: {} } });
  matrix.state = matrix.getState(appState);
  matrix.mayDisplayCohortMessage();
}
(0, import_tape.default)("\n", function(test) {
  test.comment("-***- plots/matrix -***-");
  test.end();
});
(0, import_tape.default)("cohort message on filter0 change", function(test) {
  const matrix = getMatrix();
  update(matrix, filter0A);
  test.equal(
    matrix.dom.cohortMsgDiv.style("display"),
    "none",
    "should not display the cohort message on the initial render with a filter0"
  );
  update(matrix, filter0A);
  test.equal(
    matrix.dom.cohortMsgDiv.style("display"),
    "none",
    "should not display the cohort message when filter0 does not change"
  );
  update(matrix, filter0B);
  test.notEqual(
    matrix.dom.cohortMsgDiv.style("display"),
    "none",
    "should display the cohort message when filter0 changes"
  );
  test.true(
    matrix.dom.cohortMsgDiv.text().includes("The gene list is persisted across cohorts."),
    "should display the expected cohort message text"
  );
  update(matrix, filter0B);
  test.equal(
    matrix.dom.cohortMsgDiv.style("display"),
    "none",
    "should hide the cohort message on the next update after a cohort change"
  );
  test.end();
});
(0, import_tape.default)("no cohort message without filter0", function(test) {
  const matrix = getMatrix();
  update(matrix, void 0);
  test.equal(
    matrix.dom.cohortMsgDiv.style("display"),
    "none",
    "should not display the cohort message on the initial render without a filter0"
  );
  update(matrix, void 0);
  test.equal(
    matrix.dom.cohortMsgDiv.style("display"),
    "none",
    "should not display the cohort message on a subsequent render without a filter0"
  );
  test.end();
});
//# sourceMappingURL=matrix.unit.spec-DWNNPO6O.js.map
