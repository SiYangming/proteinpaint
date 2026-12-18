import {
  require_tape
} from "./chunk-SV2TODSF.js";
import {
  SearchHandler2 as SearchHandler
} from "./chunk-ACEQJICQ.js";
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
import {
  dtsnvindel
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

// termdb/handlers/test/geneVariant.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
function getConfig(hasSampleAncestry) {
  return {
    hasSampleAncestry,
    queries: { snvindel: {} },
    sampleTypes: { 1: { name: "Primary", plural_name: "Primary" }, 2: { name: "Relapse", plural_name: "Relapses" } },
    assayAvailability: {
      byDt: {
        [dtsnvindel]: {
          byOrigin: {
            somatic: { bySampleType: { 1: { hasSamples: true } } },
            germline: { bySampleType: { 2: { hasSamples: true } } }
          }
        }
      }
    }
  };
}
async function getHandler(holder, hasSampleAncestry) {
  const handler = new SearchHandler();
  await handler.init({
    holder,
    app: { vocabApi: { termdbConfig: getConfig(hasSampleAncestry) } },
    genomeObj: {},
    callback: async () => {
    }
  });
  return handler;
}
var getSampleTypeBoxes = (holder) => holder.selectAll(".sjpp-genesearch-sampletype-checkboxes input").nodes();
(0, import_tape.default)(
  "sample type checkboxes are omitted without sample ancestry, while availability follows origin changes",
  async (test) => {
    const holder = select("body").append("div");
    const handler = await getHandler(holder, false);
    test.equal(getSampleTypeBoxes(holder).length, 0, "does not create sample type checkboxes");
    const [td1, td2] = handler.dom.sampleTypeSelectRow;
    test.equal(td1.style("display"), "none", "hides the label of the sample type row");
    test.equal(td2.style("display"), "none", "hides the cell of the sample type row");
    test.ok(handler.mayApplySampleType(), "can apply without a selector");
    test.deepEqual(handler.term.sampleTypes, [1, 2], "applies all available sample types");
    test.equal(handler.term.sampleTypeLabel, "", "uses an unrestricted label");
    const origins = holder.selectAll(".sjpp-genesearch-origin-checkboxes input").nodes();
    test.equal(origins.length, 2, "renders the origin choices");
    origins[0].click();
    test.equal(getSampleTypeBoxes(holder).length, 0, "does not create sample type checkboxes on an origin change");
    test.ok(handler.mayApplySampleType(), "can apply after an origin change");
    test.deepEqual(handler.term.sampleTypes, [2], "updates available sample types for the chosen origin");
    if (test["_ok"]) holder.remove();
    test.end();
  }
);
(0, import_tape.default)("sample type selection is applied for a dataset with sample ancestry", async (test) => {
  const holder = select("body").append("div");
  const handler = await getHandler(holder, true);
  test.equal(holder.selectAll("table tr").size(), 4, "creates the sample type row");
  const boxes = getSampleTypeBoxes(holder);
  test.equal(boxes.length, 2, "creates a checkbox per sample type");
  boxes[0].click();
  test.ok(handler.mayApplySampleType(), "can apply a checkbox selection");
  test.deepEqual(handler.term.sampleTypes, [2], "applies the selected sample types");
  test.equal(handler.term.sampleTypeLabel, "Relapses", "names the selected sample types");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("a single sample type is shown, disabled, for a dataset with sample ancestry", async (test) => {
  const holder = select("body").append("div");
  const handler = await getHandler(holder, true);
  const origins = holder.selectAll(".sjpp-genesearch-origin-checkboxes input").nodes();
  origins[0].click();
  const boxes = getSampleTypeBoxes(holder);
  test.equal(boxes.length, 1, "keeps the checkbox of the one sample type available for the chosen origin");
  test.equal(boxes[0].checked, true, "checks it");
  test.equal(boxes[0].disabled, true, "disables it");
  test.ok(handler.mayApplySampleType(), "can apply the single sample type");
  test.deepEqual(handler.term.sampleTypes, [2], "applies the sample type");
  test.equal(handler.term.sampleTypeLabel, "", "uses an unrestricted label");
  if (test["_ok"]) holder.remove();
  test.end();
});
//# sourceMappingURL=geneVariant.unit.spec-JB4Z55RO.js.map
