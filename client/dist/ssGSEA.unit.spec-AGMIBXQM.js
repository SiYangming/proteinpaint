import {
  SearchHandler
} from "./chunk-DFB3HEQC.js";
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
import {
  select_default
} from "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import {
  __toESM
} from "./chunk-HS5PO5ZQ.js";

// termdb/handlers/test/ssGSEA.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
function getHolder() {
  return select_default("body").append("div");
}
(0, import_tape.default)("\n", function(test) {
  test.comment("-***- termdb/handlers/ssGSEA -***-");
  test.end();
});
(0, import_tape.default)("init() should throw when genomeObj.termdbs is missing", async (test) => {
  const handler = new SearchHandler();
  const holder = getHolder();
  try {
    await handler.init({
      holder,
      callback: () => {
      },
      app: {},
      genomeObj: { name: "hg38" }
    });
    test.fail("Should throw when genesetDbName is missing");
  } catch (e) {
    test.match(String(e), /genesetDbName missing/, "Should throw expected error message");
  }
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("init() should throw when genomeObj.termdbs is empty", async (test) => {
  const handler = new SearchHandler();
  const holder = getHolder();
  try {
    await handler.init({
      holder,
      callback: () => {
      },
      app: {},
      genomeObj: { name: "hg38", termdbs: {} }
    });
    test.fail("Should throw when no databases are available");
  } catch (e) {
    test.match(String(e), /genesetDbName missing/, "Should throw expected error message for empty termdbs");
  }
  if (test["_ok"]) holder.remove();
  test.end();
});
//# sourceMappingURL=ssGSEA.unit.spec-AGMIBXQM.js.map
