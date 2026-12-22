import {
  SearchHandler
} from "./chunk-7GADE3LT.js";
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
import {
  select
} from "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
import {
  __toESM
} from "./chunk-HS5PO5ZQ.js";

// termdb/handlers/test/ssGSEA.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
function getHolder() {
  return select("body").append("div");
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
//# sourceMappingURL=ssGSEA.unit.spec-YU33CTBY.js.map
