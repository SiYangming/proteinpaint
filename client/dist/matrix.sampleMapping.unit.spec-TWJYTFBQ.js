import {
  getRootSampleTypeName
} from "./chunk-M4B7TNHA.js";
import {
  getPlotConfig
} from "./chunk-JHKCHTNX.js";
import "./chunk-GZYWR6L7.js";
import "./chunk-D2OY6DQD.js";
import "./chunk-KRAHD7E7.js";
import {
  getMatrixRequestOpts
} from "./chunk-NQN76Q3Q.js";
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
import "./chunk-2DGBNLMN.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
import {
  __toESM
} from "./chunk-HS5PO5ZQ.js";

// plots/matrix/test/matrix.sampleMapping.unit.spec.js
var import_tape = __toESM(require_tape(), 1);
var app = { vocabApi: { termdbConfig: { hasSampleAncestry: true } } };
async function getConfig(settings = {}, appWithTermdbConfig = app) {
  return getPlotConfig({ settings: { matrix: settings } }, appWithTermdbConfig);
}
(0, import_tape.default)("matrix sample mapping default and legacy root setting", async (test) => {
  const defaultConfig = await getConfig();
  test.equal(defaultConfig.settings.matrix.sampleMapping, "parentToChildren", "defaults to parent-to-children mapping");
  const noAncestryConfig = await getConfig({}, { vocabApi: { termdbConfig: { hasSampleAncestry: false } } });
  test.equal(
    noAncestryConfig.settings.matrix.sampleMapping,
    null,
    "disables mapping when sample ancestry is unavailable"
  );
  const legacyConfig = await getConfig({ mapChildren2Root: true });
  test.equal(legacyConfig.settings.matrix.sampleMapping, "childrenToParent", "migrates legacy root mapping");
  test.notOk("mapChildren2Root" in legacyConfig.settings.matrix, "removes the legacy setting");
  const configWithBothSettings = await getConfig({
    mapChildren2Root: true,
    sampleMapping: "parentToChildren"
  });
  test.equal(configWithBothSettings.settings.matrix.sampleMapping, "parentToChildren", "prefers the new setting");
  test.end();
});
(0, import_tape.default)("matrix request uses sample mapping only for ancestry-enabled datasets", async (test) => {
  const state = {
    filter: {},
    filter0: {},
    config: { settings: { matrix: { maxGenes: 50 } } }
  };
  const config = {
    termgroups: [],
    settings: { matrix: { sampleMapping: "childrenToParent" } }
  };
  const matrix = {
    chartType: "matrix",
    app: { vocabApi: { termdbConfig: { hasSampleAncestry: true } } }
  };
  test.equal(
    getMatrixRequestOpts.call(matrix, state, config).sampleMapping,
    "childrenToParent",
    "passes the selected mapping to the request"
  );
  matrix.chartType = "hierCluster";
  test.equal(
    getMatrixRequestOpts.call(matrix, state, config).sampleMapping,
    "childrenToParent",
    "passes the selected mapping for hierarchical clustering"
  );
  matrix.app.vocabApi.termdbConfig.hasSampleAncestry = false;
  const optsWithoutAncestry = getMatrixRequestOpts.call(matrix, state, config);
  test.notOk("sampleMapping" in optsWithoutAncestry, "omits sample mapping when sample ancestry is unavailable");
  test.end();
});
(0, import_tape.default)("getRootSampleTypeName() names the root sample type of a sample hierarchy", (test) => {
  const sampleTypes = {
    1: { name: "case", parent_id: null },
    2: { name: "visit", parent_id: 1 },
    3: { name: "Bone Marrow", parent_id: 2 },
    4: { name: "CD138pos", parent_id: 3 }
  };
  test.equal(
    getRootSampleTypeName({ hasSampleAncestry: true, sampleTypes }),
    "Case",
    "should give the capitalized name of the root sample type of a multilevel hierarchy"
  );
  test.equal(
    getRootSampleTypeName({ hasSampleAncestry: false, sampleTypes }),
    void 0,
    "should give no name without sample ancestry"
  );
  test.throws(
    () => getRootSampleTypeName({ hasSampleAncestry: true, sampleTypes: { 2: { name: "visit", parent_id: 1 } } }),
    /missing root sample type name/,
    "should throw when the root sample type is not defined"
  );
  test.end();
});
//# sourceMappingURL=matrix.sampleMapping.unit.spec-TWJYTFBQ.js.map
