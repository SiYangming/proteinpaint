import {
  SearchHandler,
  getGenomeBrowserConfig
} from "./chunk-H6WXLINV.js";
import {
  makeJunctionCustomTerm
} from "./chunk-FZEW76JF.js";
import {
  require_tape
} from "./chunk-O4SX7LVO.js";
import {
  mayRenderSampleTypeRow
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

// termdb/handlers/test/junction.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
function makeJunction(id) {
  return {
    type: "junction",
    id,
    name: `Name ${id}`,
    chr: "chr1",
    start: 100,
    stop: 200,
    strand: "+",
    info: {}
  };
}
function getOpts(holder, dslabel, customTerms = [], callback = (_term) => {
}, termCollectionSelectionMode) {
  const state = { customTerms };
  return {
    holder,
    callback,
    termCollectionSelectionMode,
    genomeObj: { name: "hg38" },
    app: {
      vocabApi: {
        vocab: { dslabel },
        state,
        async deleteCustomTermById(id) {
          const index = state.customTerms.findIndex((term) => term.id === id);
          if (index !== -1) state.customTerms.splice(index, 1);
        }
      }
    }
  };
}
(0, import_tape.default)("\n", (test) => {
  test.comment("-***- termdb/handlers/junction -***-");
  test.end();
});
(0, import_tape.default)("init() shows the empty-state message", async (test) => {
  const holder = select_default("body").append("div");
  const handler = new SearchHandler();
  await handler.init(getOpts(holder, "junction-handler-empty"));
  test.ok(holder.text().includes("Junctions selected from genome browser"), "shows the empty-state instructions");
  test.equal(holder.selectAll("input").size(), 0, "should offer no genome browser search without a mass app");
  holder.remove();
  test.end();
});
(0, import_tape.default)("init() offers a genome browser search when there is no junction", async (test) => {
  const holder = select_default("body").append("div");
  const opts = getOpts(holder, "junction-handler-empty-search");
  opts.app.vocabApi.app = { dispatch: () => {
  }, getState: () => ({}) };
  opts.app.vocabApi.termdbConfig = { queries: { junction: { cluster: true } } };
  await new SearchHandler().init(opts);
  test.equal(holder.selectAll(".sja_genesearchinput").size(), 0, "should offer no search in a standalone termdb app");
  holder.selectAll("*").remove();
  opts.app.vocabApi.app.getState = () => ({ plots: [] });
  await new SearchHandler().init(opts);
  test.equal(holder.selectAll(".sja_genesearchinput").size(), 1, "should show a search that opens a genome browser");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("the empty picker offers sample types for the genome browser it opens", async (test) => {
  const termdbConfig = {
    hasSampleAncestry: true,
    queries: { junction: { sampleTypes: [2, 3] } },
    sampleTypes: {
      1: { name: "patient", plural_name: "patients", parent_id: null },
      2: { name: "diagnosis sample", plural_name: "diagnosis samples", parent_id: 1 },
      3: { name: "relapse sample", plural_name: "relapse samples", parent_id: 1 }
    }
  };
  const holder = select_default("body").append("div");
  const opts = getOpts(holder, "junction-handler-empty-sampletypes");
  opts.app.vocabApi.termdbConfig = termdbConfig;
  opts.app.vocabApi.app = { dispatch: () => {
  }, getState: () => ({}) };
  await new SearchHandler().init(opts);
  test.equal(holder.selectAll("input[type=checkbox]").size(), 0, "should draw no row in a standalone termdb app");
  opts.app.vocabApi.app.getState = () => ({ plots: [] });
  await new SearchHandler().init(opts);
  test.equal(
    holder.selectAll("input[type=checkbox]").size(),
    2,
    "should draw a checkbox for each sample type of the junction file above the search"
  );
  const flatConfig = {
    hasSampleAncestry: true,
    queries: { junction: { sampleTypes: [1, 2] } },
    sampleTypes: {
      1: { name: "tumor", plural_name: "tumors", parent_id: null },
      2: { name: "normal", plural_name: "normals", parent_id: null }
    }
  };
  opts.app.vocabApi.termdbConfig = flatConfig;
  await new SearchHandler().init(opts);
  test.equal(holder.selectAll("input[type=checkbox]").size(), 2, "should offer sample types without a parent too");
  opts.app.vocabApi.termdbConfig = termdbConfig;
  const query = { sampleTypes: [2, 3] };
  const rowHolder = select_default("body").append("div");
  const select = mayRenderSampleTypeRow(rowHolder, query, termdbConfig);
  const region = { chr: "chr1", start: 100, stop: 200 };
  const all = getGenomeBrowserConfig(region, select, query, termdbConfig);
  test.equal(all.chartType, "genomeBrowser", "should open a genome browser");
  test.equal(all.activeTab, "Splice Junction", "should open it on the splice junction tab");
  test.notOk("sampleTypes" in all, "should read every sample when every sample type is checked");
  rowHolder.selectAll("input[type=checkbox]").nodes()[1].click();
  test.deepEqual(
    getGenomeBrowserConfig(region, select, query, termdbConfig)?.sampleTypes,
    [2],
    "should open it with the checked sample types"
  );
  if (test["_ok"]) for (const d of [holder, rowHolder]) d.remove();
  test.end();
});
(0, import_tape.default)("ungrouped junctions render as selectable pills and can be deleted", async (test) => {
  const holder = select_default("body").append("div");
  const handler = new SearchHandler();
  let selected;
  const dslabel = "junction-handler-ungrouped";
  const customTerms = [makeJunctionCustomTerm([makeJunction("junction-1")])];
  await handler.init(
    getOpts(holder, dslabel, customTerms, (term) => {
      selected = term;
    })
  );
  const pill = holder.select(".ts_pill");
  test.equal(pill.text(), "Name junction-1", "renders the junction name in a pill");
  pill.node().click();
  test.equal(selected?.id, "junction-1", "selects the individual junction");
  holder.select('[data-testid="sjpp-junction-delete"]').node().click();
  await new Promise((resolve) => setTimeout(resolve, 0));
  test.equal(holder.selectAll(".ts_pill").size(), 0, "removes the deleted junction pill");
  test.ok(holder.text().includes("Junctions selected from genome browser"), "restores the empty state");
  holder.remove();
  test.end();
});
(0, import_tape.default)("event junctions render as one pill that selects and deletes the term collection", async (test) => {
  const holder = select_default("body").append("div");
  const handler = new SearchHandler();
  let selected;
  const dslabel = "junction-handler-event";
  const customTerms = [makeJunctionCustomTerm([makeJunction("junction-1"), makeJunction("junction-2")], "Event A")];
  await handler.init(
    getOpts(holder, dslabel, customTerms, (term) => {
      selected = term;
    })
  );
  const pills = holder.selectAll(".ts_pill");
  test.equal(pills.size(), 1, "renders one pill for the event and no member junction pills");
  test.equal(pills.text(), "Event A", "uses the event label as the pill text");
  test.ok(holder.text().includes("junction-1"), "lists the first junction ID");
  test.ok(holder.text().includes("junction-2"), "lists the second junction ID");
  pills.node().click();
  test.equal(selected?.type, "termCollection", "selects a term collection");
  test.equal(selected?.memberType, "numeric", "creates a numeric collection");
  test.equal(selected?.name, "Event A", "uses the event label as the collection name");
  test.deepEqual(selected?.termIds, ["junction-1", "junction-2"], "includes all event junction IDs");
  test.ok(selected?.propsByTermId["junction-1"].color, "assigns the first junction a color");
  test.ok(selected?.propsByTermId["junction-2"].color, "assigns the second junction a color");
  test.notEqual(
    selected?.propsByTermId["junction-1"].color,
    selected?.propsByTermId["junction-2"].color,
    "assigns distinct member colors"
  );
  holder.select('[data-testid="sjpp-junction-delete"]').node().click();
  await new Promise((resolve) => setTimeout(resolve, 0));
  test.equal(holder.selectAll(".ts_pill").size(), 0, "removes the complete event choice");
  holder.remove();
  test.end();
});
(0, import_tape.default)("init() only shows state-backed junction custom terms", async (test) => {
  const holder = select_default("body").append("div");
  const handler = new SearchHandler();
  const customTerms = [
    makeJunctionCustomTerm([makeJunction("active-junction")]),
    { id: "other-custom-term", name: "Other", tw: { term: { type: "float", id: "other", name: "Other" } } }
  ];
  await handler.init(getOpts(holder, "active", customTerms));
  test.equal(holder.selectAll(".ts_pill").size(), 1, "renders only one matching junction term");
  test.equal(holder.select(".ts_pill").text(), "Name active-junction", "renders the state-backed junction");
  holder.remove();
  test.end();
});
(0, import_tape.default)("event junction renders fraction choices when requested", async (test) => {
  const holder = select_default("body").append("div");
  const handler = new SearchHandler();
  let selected;
  const customTerms = [makeJunctionCustomTerm([makeJunction("junction-1"), makeJunction("junction-2")], "Event A")];
  await handler.init(
    getOpts(
      holder,
      "junction-handler-fraction",
      customTerms,
      (term) => {
        selected = term;
      },
      "fraction"
    )
  );
  holder.select(".ts_pill").node().click();
  test.ok(holder.text().includes("Denominator"), "renders denominator choices for the event collection");
  holder.select('[data-testid="sjpp-term-collection-fraction-select"]').node().click();
  test.equal(selected?.type, "TermCollectionTWFraction", "returns a fraction wrapper");
  test.deepEqual(selected?.q.denominators, ["junction-1", "junction-2"], "defaults both junctions as denominators");
  test.deepEqual(selected?.q.numerators, ["junction-1"], "defaults only the first junction as numerator");
  test.equal(selected?.term.termlst.length, 2, "retains both junction members");
  holder.remove();
  test.end();
});
(0, import_tape.default)("the sample type row sets the chosen sample types on the picked junction and event", async (test) => {
  const holder = select_default("body").append("div");
  const handler = new SearchHandler();
  let selected;
  const customTerms = [
    makeJunctionCustomTerm([makeJunction("junction-1")]),
    makeJunctionCustomTerm([makeJunction("junction-2"), makeJunction("junction-3")], "Event A")
  ];
  const opts = getOpts(holder, "junction-handler-sampletypes", customTerms, (term) => {
    selected = term;
  });
  opts.app.vocabApi.termdbConfig = {
    hasSampleAncestry: true,
    queries: { junction: { sampleTypes: [2, 3] } },
    sampleTypes: {
      1: { name: "patient", plural_name: "patients", parent_id: null },
      2: { name: "diagnosis sample", plural_name: "diagnosis samples", parent_id: 1 },
      3: { name: "relapse sample", plural_name: "relapse samples", parent_id: 1 }
    }
  };
  await handler.init(opts);
  const pills = () => holder.selectAll(".ts_pill").nodes();
  const boxes = () => holder.selectAll("input[type=checkbox]").nodes();
  test.equal(boxes().length, 2, "renders a checkbox for each sample type of the junction file");
  pills()[0].click();
  test.equal(selected.name, "Name junction-1", "keeps the name when every sample type is checked");
  test.notOk("sampleTypes" in selected, "reads every sample, as before the selector, when every type is checked");
  boxes()[1].click();
  pills()[0].click();
  test.deepEqual(selected.sampleTypes, [2], "sets the checked sample types on the junction term");
  test.equal(selected.name, "Name junction-1 (diagnosis samples)", "names the sample types");
  test.equal(selected.id, "junction-1", "keeps the junction id");
  test.notOk(customTerms[0].tw.term.sampleTypes, "leaves the stored custom term unchanged");
  pills()[1].click();
  test.deepEqual(selected.sampleTypes, [2], "sets the sample types on the event collection");
  test.ok(
    selected.termlst.every((m) => m.sampleTypes?.[0] == 2),
    "sets them on each member junction, which the server reads on its own"
  );
  holder.select('[data-testid="sjpp-junction-delete"]').node().click();
  await new Promise((resolve) => setTimeout(resolve, 0));
  test.equal(boxes()[1].checked, false, "keeps the sample type choice after a delete");
  pills()[0].click();
  test.equal(selected.name, "Event A (diagnosis samples)", "names the sample types once after the list is redrawn");
  if (test["_ok"]) holder.remove();
  test.end();
});
(0, import_tape.default)("a junction selected from a track of some sample types keeps them", async (test) => {
  const trackSampleTypes = { sampleTypes: [2], sampleTypeLabel: "diagnosis samples" };
  const single = makeJunctionCustomTerm([makeJunction("junction-1")], void 0, trackSampleTypes);
  const event = makeJunctionCustomTerm(
    [makeJunction("junction-2"), makeJunction("junction-3")],
    "Event A",
    trackSampleTypes
  );
  test.equal(single.id, "junction:junction-1:2", "should keep it apart from the same junction for other sample types");
  test.equal(single.name, "Name junction-1 (diagnosis samples)", "should name the sample types");
  test.deepEqual(single.tw.term.sampleTypes, [2], "should read the sample types of the track");
  test.ok(
    event.tw.term.termlst.every((m) => m.sampleTypes?.[0] == 2),
    "should set them on each member junction"
  );
  test.notOk(
    "sampleTypes" in makeJunctionCustomTerm([makeJunction("junction-1")], void 0, {}).tw.term,
    "should read every sample for a track of every sample type"
  );
  const holder = select_default("body").append("div");
  let selected;
  const opts = getOpts(holder, "junction-handler-track-sampletypes", [single, event], (term) => {
    selected = term;
  });
  opts.app.vocabApi.termdbConfig = {
    hasSampleAncestry: true,
    queries: { junction: { sampleTypes: [2, 3] } },
    sampleTypes: {
      1: { name: "patient", plural_name: "patients", parent_id: null },
      2: { name: "diagnosis sample", plural_name: "diagnosis samples", parent_id: 1 },
      3: { name: "relapse sample", plural_name: "relapse samples", parent_id: 1 }
    }
  };
  await new SearchHandler().init(opts);
  const pills = () => holder.selectAll(".ts_pill").nodes();
  test.equal(pills()[1].textContent, "Event A (diagnosis samples)", "should name the sample types on the event pill");
  pills()[0].click();
  test.deepEqual(selected.sampleTypes, [2], "should keep them when every sample type is checked");
  holder.selectAll("input[type=checkbox]").nodes()[0].click();
  pills()[0].click();
  test.deepEqual(selected.sampleTypes, [3], "should read the sample types checked here instead");
  test.equal(selected.name, "Name junction-1 (relapse samples)", "should name only the sample types read");
  if (test["_ok"]) holder.remove();
  test.end();
});
//# sourceMappingURL=junction.unit.spec-RPHFKVDX.js.map
