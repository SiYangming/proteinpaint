import {
  Matrix
} from "./chunk-ZJXA7R6G.js";
import "./chunk-AUUFTKQT.js";
import "./chunk-7YZHLFMZ.js";
import "./chunk-BHQ7U7GR.js";
import "./chunk-2QOVFSTZ.js";
import "./chunk-TZKBGG3D.js";
import "./chunk-MM5YK3VI.js";
import "./chunk-GZYWR6L7.js";
import "./chunk-QXP75FMD.js";
import "./chunk-VRD6AY6T.js";
import "./chunk-UYIJAR76.js";
import "./chunk-D2OY6DQD.js";
import "./chunk-32UBAYF3.js";
import "./chunk-KRAHD7E7.js";
import "./chunk-NQN76Q3Q.js";
import "./chunk-3OYSENMK.js";
import {
  require_tape
} from "./chunk-SV2TODSF.js";
import "./chunk-V2OJLJSK.js";
import "./chunk-ACEQJICQ.js";
import "./chunk-WRT7GM5V.js";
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
import "./chunk-2DGBNLMN.js";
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

// plots/matrix/test/matrix.unit.spec.js
var import_tape = __toESM(require_tape(), 1);
var filter0A = { op: "in", content: { field: "cases.project.project_id", value: "TCGA-PAAD" } };
var filter0B = { op: "in", content: { field: "cases.project.project_id", value: "TCGA-LAML" } };
var i = 0;
function getMatrix() {
  const id = `_${i++}`;
  const holder = select("body").append("div").attr("class", "sja_root_holder");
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
    controlsRenderer: { btns: select(null) },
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
//# sourceMappingURL=matrix.unit.spec-LBIHFUXE.js.map
