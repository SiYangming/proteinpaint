import {
  SearchHandler
} from "./chunk-4J3CAXIU.js";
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
  TermTypes
} from "./chunk-2DGBNLMN.js";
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

// termdb/handlers/test/geneExpression.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
(0, import_tape.default)("\n", function(test) {
  test.comment("-***- termdb/handlers/geneExpression -***-");
  test.end();
});
(0, import_tape.default)("selectGene() should throw when no gene is selected", async (test) => {
  const handler = new SearchHandler();
  handler.app = { vocabApi: { termdbConfig: { queries: { geneExpression: {} } } } };
  handler.callback = () => {
  };
  try {
    await handler.selectGene(void 0);
    test.fail("Should throw when no gene is selected");
  } catch (e) {
    test.match(String(e), /No gene selected/, "Should throw expected message when gene is missing");
  }
  test.end();
});
(0, import_tape.default)("selectGene() should call callback with configured unit from termdbConfig", async (test) => {
  const handler = new SearchHandler();
  let selected;
  handler.callback = (t) => {
    selected = t;
  };
  handler.app = {
    vocabApi: {
      termdbConfig: {
        queries: {
          geneExpression: { unit: "log2 TPM" }
        }
      }
    }
  };
  handler.sampleTypeSelect = [
    { property: (key) => key == "checked" ? true : 1 },
    { property: (key) => key == "checked" ? false : 2 }
  ];
  await handler.selectGene({ geneSymbol: "TP53" });
  test.deepEqual(selected?.sampleTypes, [1], "Should pass selected sampleTypes as array");
  test.equal(selected?.gene, "TP53", "Should pass selected gene");
  test.equal(selected?.name, "TP53 log2 TPM", "Should include configured unit in name");
  test.equal(selected?.type, TermTypes.GENE_EXPRESSION, "Should set type to geneExpression");
  test.end();
});
(0, import_tape.default)("selectGene() should label a selected sample-type subset", async (test) => {
  const handler = new SearchHandler();
  let selected;
  handler.callback = (t) => {
    selected = t;
  };
  handler.app = {
    vocabApi: {
      termdbConfig: {
        queries: { geneExpression: { sampleTypes: [1, 2] } },
        sampleTypes: {
          1: { plural_name: "Primary tumors" },
          2: { plural_name: "Relapses" }
        }
      }
    }
  };
  handler.sampleTypeSelect = [
    { property: (key) => key == "checked" ? false : 1 },
    { property: (key) => key == "checked" ? true : 2 }
  ];
  await handler.selectGene({ geneSymbol: "TP53" });
  test.equal(selected?.sampleTypeLabel, "Relapses", "Should label the selected sample-type subset");
  test.equal(selected?.name, "TP53 Gene Expression", "Should preserve the gene expression term name");
  test.end();
});
(0, import_tape.default)("selectGene() should use default unit when not configured", async (test) => {
  const handler = new SearchHandler();
  let selected;
  handler.callback = (t) => {
    selected = t;
  };
  handler.app = {
    vocabApi: {
      termdbConfig: {
        queries: {}
      }
    }
  };
  await handler.selectGene({ geneSymbol: "BRCA1" });
  test.equal(selected?.sampleTypes, void 0, "Should include sampleTypes key with undefined value when not provided");
  test.equal(selected?.gene, "BRCA1", "Should pass selected gene");
  test.equal(selected?.name, "BRCA1 Gene Expression", "Should use default unit when config unit is not provided");
  test.equal(selected?.type, TermTypes.GENE_EXPRESSION, "Should set type to geneExpression");
  test.end();
});
(0, import_tape.default)("selectGene() should require at least one sample type when selector is rendered", async (test) => {
  const handler = new SearchHandler();
  let called = false;
  let alertMsg = "";
  const oldAlert = window.alert;
  handler.callback = () => {
    called = true;
  };
  handler.app = {
    vocabApi: {
      termdbConfig: {
        queries: {}
      }
    }
  };
  handler.sampleTypeSelect = [{ property: (key) => key == "checked" ? false : 1 }];
  window.alert = (msg) => {
    alertMsg = msg;
  };
  await handler.selectGene({ geneSymbol: "BRCA1" });
  window.alert = oldAlert;
  test.equal(called, false, "Should not call callback when no sample type is selected");
  test.equal(alertMsg, "Please select at least one sample type.", "Should notify user to select sample type");
  test.end();
});
//# sourceMappingURL=geneExpression.unit.spec-35FGQHMQ.js.map
