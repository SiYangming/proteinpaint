import {
  SearchHandler,
  createPseudobulkTerm
} from "./chunk-VF3PPQW7.js";
import {
  require_tape
} from "./chunk-O4SX7LVO.js";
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
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import {
  __toESM
} from "./chunk-HS5PO5ZQ.js";

// termdb/handlers/test/pseudbulk.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
(0, import_tape.default)("\n", function(test) {
  test.comment("-***- termdb/handlers/pseudobulk -***-");
  test.end();
});
(0, import_tape.default)("buildRenderingDataMap() groups terms by assay and memberId", function(test) {
  const handler = new SearchHandler();
  const terms = [
    { id: "t1", name: "A", assay: "geneExpression", memberId: "CD4" },
    { id: "t2", name: "B", assay: "geneExpression", memberId: "CD4" },
    { id: "t3", name: "C", assay: "geneExpression", memberId: "CD8" },
    { id: "t4", name: "D", assay: "cellType", memberId: "Myeloid" }
  ];
  const map = handler.buildRenderingDataMap(terms);
  test.equal(map.size, 2, "creates one top-level key per assay");
  test.ok(map.has("geneExpression"), "contains geneExpression assay");
  test.ok(map.has("cellType"), "contains cellType assay");
  const geneExpressionMap = map.get("geneExpression");
  test.equal(geneExpressionMap.size, 2, "creates one nested key per memberId within assay");
  test.equal(geneExpressionMap.get("CD4").length, 2, "groups multiple terms under same assay/memberId");
  test.equal(geneExpressionMap.get("CD8")[0].id, "t3", "stores the correct term under another memberId");
  const cellTypeMap = map.get("cellType");
  test.equal(cellTypeMap.size, 1, "cellType assay has one memberId");
  test.equal(cellTypeMap.get("Myeloid")[0].id, "t4", "stores term under expected cellType memberId");
  test.end();
});
(0, import_tape.default)("buildRenderingDataMap() returns an empty map for empty input", function(test) {
  const handler = new SearchHandler();
  const map = handler.buildRenderingDataMap([]);
  test.equal(map.size, 0, "empty input produces empty map");
  test.end();
});
(0, import_tape.default)("createPseudobulkTerm() creates one term for one cell type and gene", function(test) {
  const selectedTerm = {
    id: "blast",
    name: "Blast",
    type: "pseudobulk",
    assay: "geneExpression",
    memberId: "Cell Type"
  };
  const term = createPseudobulkTerm(selectedTerm, "TP53");
  test.equal(term.id, "geneExpression blast TP53", "sets a unique term.id");
  test.equal(term.category, "blast", "sets term.category");
  test.equal(term.gene, "TP53", "sets term.gene");
  test.equal(term.name, "geneExpression blast TP53", "sets term.name");
  test.notOk("genes" in term, "does not add the obsolete genes array");
  test.end();
});
(0, import_tape.default)("runCallback() adds selected sample types to a term", async (test) => {
  const handler = new SearchHandler();
  let selected;
  handler.app = {
    vocabApi: {
      termdbConfig: {
        queries: { singleCell: { pseudobulk: { sampleTypes: [1, 2] } } }
      }
    }
  };
  handler.callback = (term) => {
    selected = term;
  };
  await handler.runCallback({ id: "t1", name: "A", assay: "geneExpression", memberId: "CD4" });
  test.deepEqual(selected.sampleTypes, [1, 2], "passes the query sample types to the callback");
  test.equal(selected.sampleTypeLabel, "", "adds the sample-type label");
  test.end();
});
(0, import_tape.default)("runCallback() adds selected sample types to every term in a bulk selection", async (test) => {
  const handler = new SearchHandler();
  let selected;
  handler.app = {
    vocabApi: {
      termdbConfig: {
        queries: { singleCell: { pseudobulk: { sampleTypes: [1, 2] } } }
      }
    }
  };
  handler.callback = (terms) => {
    selected = terms;
  };
  await handler.runCallback([
    { id: "t1", name: "A", assay: "geneExpression", memberId: "CD4" },
    { id: "t2", name: "B", assay: "geneExpression", memberId: "CD8" }
  ]);
  test.deepEqual(
    selected.map((term) => term.sampleTypes),
    [
      [1, 2],
      [1, 2]
    ],
    "passes the query sample types to each term"
  );
  test.end();
});
//# sourceMappingURL=pseudbulk.unit.spec-JHHYAS43.js.map
