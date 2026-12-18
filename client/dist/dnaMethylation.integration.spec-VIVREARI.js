import {
  hg38
} from "./chunk-DRVH2UWP.js";
import {
  SearchHandler,
  embedRegionPicker
} from "./chunk-KPC5BQA2.js";
import {
  sleep
} from "./chunk-WAVFCHC4.js";
import {
  require_tape
} from "./chunk-O4SX7LVO.js";
import {
  vocabInit
} from "./chunk-WUBUTTA3.js";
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
import {
  TermTypes
} from "./chunk-IOMSXWGE.js";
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

// termdb/handlers/test/dnaMethylation.integration.spec.ts
var import_tape = __toESM(require_tape(), 1);
var vocabApi = await getVocabApi();
var handler = new SearchHandler();
(0, import_tape.default)("\n", function(test) {
  test.comment("-***- dnaMethylation search handler -***-");
  test.end();
});
(0, import_tape.default)("Search handler layout", async (test) => {
  const holder = getHolder();
  await initializeSearchHandler({ holder });
  const geneSearchInput = holder.select(".sja_genesearchinput").node();
  test.ok(geneSearchInput, "should display gene search input");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("Coordinate search", async (test) => {
  let term;
  const callback = (_term) => {
    term = _term;
  };
  const holder = getHolder();
  await initializeSearchHandler({ holder, callback });
  const geneSearchInput = holder.select(".sja_genesearchinput").node();
  const chr = "chr17";
  const start = 7661778;
  const stop = 7687537;
  const coord = `${chr}:${start}-${stop}`;
  geneSearchInput.value = coord;
  geneSearchInput.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", bubbles: true }));
  await sleep(100);
  test.equal(term.chr, chr, "term.chr should equal input chr");
  test.equal(term.start, start, "term.start should equal input start");
  test.equal(term.stop, stop, "term.stop should equal input stop");
  test.equal(term.type, TermTypes.DNA_METHYLATION, "term.type should be dnaMethylation");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("Single position search (chr:pos format)", async (test) => {
  let term;
  const callback = (_term) => {
    term = _term;
  };
  const holder = getHolder();
  await initializeSearchHandler({ holder, callback });
  const geneSearchInput = holder.select(".sja_genesearchinput").node();
  geneSearchInput.value = "chr17:7669073";
  geneSearchInput.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", bubbles: true }));
  await sleep(100);
  test.equal(term.chr, "chr17", "term.chr should equal input chr");
  test.equal(term.start, 7669073, "term.start should be exact position, not 400bp-expanded");
  test.equal(term.stop, 7669074, "term.stop should be start+1 for a single CpG site");
  test.equal(term.type, TermTypes.DNA_METHYLATION, "term.type should be dnaMethylation");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("Single position search (chr:pos-pos format)", async (test) => {
  let term;
  const callback = (_term) => {
    term = _term;
  };
  const holder = getHolder();
  await initializeSearchHandler({ holder, callback });
  const geneSearchInput = holder.select(".sja_genesearchinput").node();
  geneSearchInput.value = "chr17:7669073-7669073";
  geneSearchInput.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", bubbles: true }));
  await sleep(100);
  test.equal(term.chr, "chr17", "term.chr should equal input chr");
  test.equal(term.start, 7669073, "term.start should be exact position, not 400bp-expanded");
  test.equal(term.stop, 7669074, "term.stop should be start+1 for a single CpG site");
  test.equal(term.type, TermTypes.DNA_METHYLATION, "term.type should be dnaMethylation");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("Gene search", async (test) => {
  let term;
  const callback = (_term) => {
    term = _term;
  };
  const holder = getHolder();
  await initializeSearchHandler({ holder, callback });
  const geneSearchInput = holder.select(".sja_genesearchinput").node();
  const geneSymbol = "TP53";
  geneSearchInput.value = geneSymbol;
  geneSearchInput.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", bubbles: true }));
  await sleep(100);
  const blockSvg = holder.select('[data-testid="sjpp_block_svg"]').node();
  test.ok(blockSvg, "should render block svg");
  const submitBtn = holder.select('[data-testid="sjpp-dnaMethylation-submitDiv"]').select("button").node();
  submitBtn.click();
  await sleep(100);
  test.equal(term.chr, "chr17", "term.chr should be TP53 chr");
  test.equal(term.start, 7661778, "term.start should be TP53 start");
  test.equal(term.stop, 7687537, "term.stop should be TP53 stop");
  test.equal(term.type, TermTypes.DNA_METHYLATION, "term.type should be dnaMethylation");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("Gene search with navigation", async (test) => {
  let term;
  const callback = (_term) => {
    term = _term;
  };
  const holder = getHolder();
  await initializeSearchHandler({ holder, callback });
  const geneSearchInput = holder.select(".sja_genesearchinput").node();
  const geneSymbol = "TP53";
  geneSearchInput.value = geneSymbol;
  geneSearchInput.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", bubbles: true }));
  await sleep(1e3);
  const blockCoordInput = holder.select(".sja_Block_div").select("input").node();
  const chr = "chr17";
  const start = 7682350;
  const stop = 7684350;
  const coord = `${chr}:${start}-${stop}`;
  blockCoordInput.value = coord;
  blockCoordInput.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", code: "Enter", bubbles: true }));
  await sleep(1e3);
  const submitBtn = holder.select('[data-testid="sjpp-dnaMethylation-submitDiv"]').select("button").node();
  submitBtn.click();
  await sleep(100);
  test.equal(term.chr, chr, "term.chr should equal input chr");
  test.equal(term.start, 7682349, "term.start should equal input start");
  test.equal(term.stop, 7684349, "term.stop should equal input stop");
  test.equal(term.type, TermTypes.DNA_METHYLATION, "term.type should be dnaMethylation");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("embedRegionPicker() renders a block and submits the displayed region", async (test) => {
  let region;
  const holder = getHolder();
  await embedRegionPicker({
    holder,
    genomeObj: getGenome(),
    chr: "chr17",
    start: 7661778,
    stop: 7687537,
    onSubmit: (_region) => {
      region = _region;
    }
  });
  await sleep(100);
  test.ok(holder.text().includes("Navigate genome browser to desired region"), "should show the navigation note");
  test.ok(holder.select('[data-testid="sjpp_block_svg"]').node(), "should render block svg");
  const submitBtn = holder.select('[data-testid="sjpp-dnaMethylation-submitDiv"]').select("button").node();
  test.ok(submitBtn, "should render the Submit Region button");
  submitBtn.click();
  await sleep(100);
  test.deepEqual(region, { chr: "chr17", start: 7661778, stop: 7687537 }, "should submit the displayed region");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("embedRegionPicker() replaces a previous picker in the same holder", async (test) => {
  const holder = getHolder();
  for (let i = 0; i < 2; i++) {
    await embedRegionPicker({
      holder,
      genomeObj: getGenome(),
      chr: "chr17",
      start: 7661778,
      stop: 7687537,
      onSubmit() {
      }
    });
  }
  await sleep(100);
  test.equal(
    holder.selectAll('[data-testid="sjpp-dnaMethylation-submitDiv"]').size(),
    1,
    "should have one Submit button"
  );
  if (test["_ok"]) holder.remove();
  test.end();
});
function getGenome() {
  const hg38_copy = structuredClone(hg38);
  hg38_copy.hasSNP = false;
  return hg38_copy;
}
async function getVocabApi() {
  const vocabApi2 = vocabInit({ state: { vocab: { genome: "hg38-test", dslabel: "TermdbTest" } } });
  if (!vocabApi2) throw "vocabApi is missing";
  await vocabApi2.getTermdbConfig();
  return vocabApi2;
}
function getHolder() {
  const holder = select_default("body").append("div");
  return holder;
}
async function initializeSearchHandler(opts) {
  const callback = opts.callback || (() => {
  });
  await handler.init({
    holder: opts.holder,
    app: { vocabApi },
    genomeObj: getGenome(),
    callback
  });
}
//# sourceMappingURL=dnaMethylation.integration.spec-VIVREARI.js.map
