import {
  SearchHandler,
  embedRegionPicker,
  makeMethylationRegionTerm
} from "./chunk-KPC5BQA2.js";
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

// termdb/handlers/test/dnaMethylation.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
(0, import_tape.default)("\n", function(test) {
  test.comment("-***- termdb/handlers/dnaMethylation -***-");
  test.end();
});
function getHandler(dnaMethylation) {
  const handler = new SearchHandler();
  handler.app = {
    vocabApi: {
      termdbConfig: {
        queries: { dnaMethylation: { unit: "Average M-value", ...dnaMethylation } },
        sampleTypes: {
          1: { plural_name: "Primary tumors" },
          2: { plural_name: "Relapses" }
        }
      }
    }
  };
  return handler;
}
var region = { chr: "chr17", start: 100, stop: 200 };
(0, import_tape.default)("makeTerm() assigns a single sample type without labelling it", (test) => {
  const term = getHandler({ sampleTypes: [1] }).makeTerm(region);
  test.deepEqual(term.sampleTypes, [1], "Should assign the one available sample type");
  test.equal(term.sampleTypeLabel, "", "Should use an empty label");
  test.equal(term.name, "chr17:100-200 Average M-value", "Should not add a sample type to the name");
  test.end();
});
(0, import_tape.default)("makeTerm() names the selected sample-type subset", (test) => {
  const handler = getHandler({ sampleTypes: [1, 2] });
  handler.sampleTypeSelect = [
    { property: (key) => key == "checked" ? false : 1 },
    { property: (key) => key == "checked" ? true : 2 }
  ];
  const term = handler.makeTerm(region);
  test.deepEqual(term.sampleTypes, [2], "Should assign the selected sample types");
  test.equal(term.sampleTypeLabel, "Relapses", "Should label the selected subset");
  test.equal(term.id, void 0, "Should leave the id to be filled as the region");
  test.equal(term.name, "chr17:100-200 Average M-value (Relapses)", "Should name the selected subset");
  test.end();
});
(0, import_tape.default)("makeMethylationRegionTerm() builds a region term without a SearchHandler", (test) => {
  const vocabApi = getHandler({ sampleTypes: [1] }).app.vocabApi;
  const term = makeMethylationRegionTerm(void 0, vocabApi, region);
  test.deepEqual(term.sampleTypes, [1], "Should assign the one available sample type");
  test.equal(term.name, "chr17:100-200 Average M-value", "Should name the region with the unit");
  test.equal(term.chr, region.chr, "Should keep the region chr");
  test.equal(term.start, region.start, "Should keep the region start");
  test.equal(term.stop, region.stop, "Should keep the region stop");
  test.end();
});
(0, import_tape.default)("makeMethylationRegionTerm() names the selected sample-type subset", (test) => {
  const vocabApi = getHandler({ sampleTypes: [1, 2] }).app.vocabApi;
  const sampleTypeSelect = [
    { property: (key) => key == "checked" ? false : 1 },
    { property: (key) => key == "checked" ? true : 2 }
  ];
  const term = makeMethylationRegionTerm(sampleTypeSelect, vocabApi, region);
  test.deepEqual(term.sampleTypes, [2], "Should assign the selected sample types");
  test.equal(term.name, "chr17:100-200 Average M-value (Relapses)", "Should name the selected subset");
  test.end();
});
(0, import_tape.default)("makeMethylationRegionTerm() returns nothing when no sample type is selected", (test) => {
  const vocabApi = getHandler({ sampleTypes: [1, 2] }).app.vocabApi;
  const oldAlert = window.alert;
  let alertMsg = "";
  window.alert = (msg) => {
    alertMsg = msg;
  };
  const term = makeMethylationRegionTerm([{ property: (key) => key == "checked" ? false : 1 }], vocabApi, region);
  window.alert = oldAlert;
  test.equal(term, void 0, "Should not make a term");
  test.equal(alertMsg, "Please select at least one sample type.", "Should notify user to select sample type");
  test.end();
});
(0, import_tape.default)("embedRegionPicker() rejects an unresolved locus before rendering", async (test) => {
  const bad = [
    { chr: "", start: 1, stop: 2 },
    { chr: "chr17", start: NaN, stop: 2 },
    { chr: "chr17", start: 1, stop: void 0 }
  ];
  for (const locus of bad) {
    let message = "";
    try {
      await embedRegionPicker({ holder: {}, genomeObj: {}, onSubmit() {
      }, ...locus });
    } catch (e) {
      message = e.message;
    }
    test.equal(message, "unable to retrieve gene coordinate", `Should reject ${JSON.stringify(locus)}`);
  }
  test.end();
});
(0, import_tape.default)("makeTerm() returns nothing when no sample type is selected", (test) => {
  const handler = getHandler({ sampleTypes: [1, 2] });
  handler.sampleTypeSelect = [{ property: (key) => key == "checked" ? false : 1 }];
  const oldAlert = window.alert;
  let alertMsg = "";
  window.alert = (msg) => {
    alertMsg = msg;
  };
  const term = handler.makeTerm(region);
  window.alert = oldAlert;
  test.equal(term, void 0, "Should not make a term");
  test.equal(alertMsg, "Please select at least one sample type.", "Should notify user to select sample type");
  test.end();
});
//# sourceMappingURL=dnaMethylation.unit.spec-WAFTRGED.js.map
