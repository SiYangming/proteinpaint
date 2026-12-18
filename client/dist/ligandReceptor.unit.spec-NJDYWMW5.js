import {
  SearchHandler,
  canPair,
  featureMatches,
  makeLigandReceptorTerm
} from "./chunk-RUF3TMAU.js";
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
import {
  LIGAND_RECEPTOR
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

// termdb/handlers/test/ligandReceptor.unit.spec.ts
var import_tape = __toESM(require_tape(), 1);
var groups = [
  { name: "T", label: "T cells" },
  { name: "B", label: "B cells" },
  { name: "M" },
  { name: "Treg", parent: "T", label: "Regulatory T cells" },
  { name: "Th", parent: "T" }
];
function getTermdbConfig(LR = {}) {
  return {
    queries: {
      singleCell: {
        LR: {
          valueLabel: "Communication probability",
          groups,
          featureTypes: ["interaction", "pathway", "aggregate"],
          ...LR
        }
      }
    }
  };
}
var pathways = [
  { feature: "MIF", samples: 20, detected: 15 },
  { feature: "BAFF", samples: 20, detected: 4 }
];
var interactions = Array.from({ length: 12 }, (_, i) => ({
  feature: `L${i}_R${i}`,
  name: `L${i} - R${i}`,
  pathway: i < 3 ? "MIF" : "BAFF",
  samples: 20,
  detected: 12 - i
}));
async function setup(test, termdbConfig = getTermdbConfig(), respond = (body) => ({ features: body.featureType == "interaction" ? interactions : pathways })) {
  const holder = select_default("body").append("div");
  test.teardown(() => {
    if (test._ok) holder.remove();
  });
  const handler = new SearchHandler();
  const requests = [];
  const selected = [];
  handler.fetchFeatures = async (body) => {
    requests.push(body);
    return respond(body);
  };
  await handler.init({
    holder,
    app: { vocabApi: { termdbConfig, vocab: { genome: "hg38-test", dslabel: "TermdbTest" } } },
    callback: (term) => selected.push(term)
  });
  return {
    handler,
    holder,
    requests,
    selected,
    sender: holder.select('[data-testid="sjpp-lr-sender"]'),
    receiver: holder.select('[data-testid="sjpp-lr-receiver"]')
  };
}
var shown = () => new Promise((resolve) => setTimeout(resolve, 0));
async function choose(dropdown, group) {
  dropdown.property("value", group);
  dropdown.node().dispatchEvent(new Event("change"));
  await shown();
}
var getFeatures = (holder) => holder.select('[data-testid="sjpp-lr-features"]');
var getRows = (holder) => getFeatures(holder).selectAll(".sjpp-lr-feature").nodes();
var isShown = (row) => row.style.display != "none";
var optionValues = (dropdown) => dropdown.selectAll("option").nodes().map((o) => o.value);
var disabledGroups = (dropdown) => dropdown.selectAll("option").nodes().filter((o) => o.disabled).map((o) => o.value);
(0, import_tape.default)("\n", function(test) {
  test.comment("-***- termdb/handlers/ligandReceptor -***-");
  test.end();
});
(0, import_tape.default)("canPair(): a lineage that has subtypes does not pair with a subtype", (test) => {
  test.ok(canPair("T", "B", groups), "should pair two lineages, one with subtypes");
  test.ok(canPair("T", "T", groups), "should pair a lineage that has subtypes with itself");
  test.ok(canPair("Treg", "Th", groups), "should pair two subtypes");
  test.ok(canPair("Treg", "B", groups), "should pair a subtype with a lineage that has none");
  test.ok(canPair("B", "Treg", groups), "should pair them in the other direction too");
  test.notOk(canPair("T", "Treg", groups), "should not pair a lineage that has subtypes with its subtype");
  test.notOk(canPair("Treg", "T", groups), "should not pair them in the other direction either");
  test.end();
});
(0, import_tape.default)("featureMatches(): by label, id or pathway", (test) => {
  const f = { feature: "MIF_CD74_CD44", name: "MIF - (CD74+CD44)", pathway: "Macrophage MIF", samples: 5, detected: 2 };
  test.ok(featureMatches(f, "", {}), "should match every feature without a text");
  test.ok(featureMatches(f, "(cd74", {}), "should match the label");
  test.ok(featureMatches(f, "cd74_cd44", {}), "should match the id");
  test.ok(featureMatches(f, "macrophage", {}), "should match the pathway");
  test.notOk(featureMatches(f, "baff", {}), "should not match another text");
  test.ok(
    featureMatches({ feature: "count", samples: 5, detected: 2 }, "number", {}),
    "should match a total by its label"
  );
  test.end();
});
(0, import_tape.default)("makeLigandReceptorTerm(): the id and name of a term", (test) => {
  const LR = getTermdbConfig().queries.singleCell.LR;
  const pathway = makeLigandReceptorTerm({ source: "T", target: "M", featureType: "pathway", feature: "MIF" }, LR);
  test.deepEqual(
    pathway,
    {
      type: LIGAND_RECEPTOR,
      source: "T",
      target: "M",
      featureType: "pathway",
      feature: "MIF",
      name: "T cells \u2192 M, MIF pathway",
      id: "pathway|T|M|MIF"
    },
    "should make the term of a pathway"
  );
  const interaction = makeLigandReceptorTerm(
    { source: "T", target: "M", featureType: "interaction", feature: "MIF_CD74_CD44" },
    LR,
    "MIF - (CD74+CD44)"
  );
  test.equal(interaction.name, "T cells \u2192 M, MIF - (CD74+CD44)", "should name an interaction by its label");
  test.equal(interaction.id, "interaction|T|M|MIF_CD74_CD44", "should keep the id of the interaction in the term id");
  const subset = makeLigandReceptorTerm(
    { source: "T", target: "M", featureType: "aggregate", feature: "count" },
    LR,
    void 0,
    { sampleTypes: [2], sampleTypeLabel: "Relapse" }
  );
  test.deepEqual(subset.sampleTypes, [2], "should set the chosen sample types");
  test.equal(subset.name, "T cells \u2192 M, number of interactions (Relapse)", "should name the chosen sample types");
  test.throws(
    () => makeLigandReceptorTerm({ source: "T", target: "M", featureType: "aggregate", feature: "MIF" }, LR),
    /must be 'count' or 'weight'/,
    "should not make a term that is not valid"
  );
  test.end();
});
(0, import_tape.default)("init() tells when the dataset has no matrix", async (test) => {
  const { holder, requests } = await setup(test, getTermdbConfig({ featureTypes: [] }));
  test.ok(holder.text().includes("no cell-cell communication data"), "should tell that there is nothing to choose");
  test.equal(holder.selectAll("select").size(), 0, "should not show the dropdowns");
  test.equal(requests.length, 0, "should not request features");
  test.end();
});
(0, import_tape.default)("init() lists each lineage followed by its subtypes, and waits for a sender and a receiver", async (test) => {
  const { holder, requests, sender, receiver } = await setup(test);
  for (const dropdown of [sender, receiver]) {
    test.deepEqual(
      optionValues(dropdown),
      ["", "T", "Treg", "Th", "B", "M"],
      `should list the groups in the ${dropdown.attr("aria-label")} dropdown, with none chosen`
    );
    test.equal(dropdown.property("value"), "", "should start with no group chosen");
  }
  const labels = sender.selectAll("option").nodes().map((o) => o.text);
  test.deepEqual(
    labels.slice(1),
    ["T cells", "\xA0\xA0\xA0Regulatory T cells", "\xA0\xA0\xA0Th", "B cells", "M"],
    "should show a group by its label or else its name, a subtype indented"
  );
  const radios = holder.selectAll('input[type="radio"]').nodes();
  test.deepEqual(
    radios.map((r) => [r.value, r.checked]),
    [
      ["pathway", true],
      ["interaction", false],
      ["aggregate", false]
    ],
    "should offer the feature types of the dataset, pathways chosen"
  );
  test.ok(getFeatures(holder).text().includes("Select a sender and a receiver"), "should ask for the two groups");
  test.equal(requests.length, 0, "should not request features before both are chosen");
  await choose(sender, "T");
  test.equal(requests.length, 0, "should not request features with only a sender");
  test.end();
});
(0, import_tape.default)("init() shows no choice of feature type for a dataset with one", async (test) => {
  const { holder, requests, sender, receiver } = await setup(test, getTermdbConfig({ featureTypes: ["aggregate"] }));
  test.equal(holder.selectAll('input[type="radio"]').size(), 0, "should not show radio buttons");
  await choose(sender, "B");
  await choose(receiver, "M");
  test.equal(requests[0].featureType, "aggregate", "should request the feature type of the dataset");
  test.end();
});
(0, import_tape.default)("a cell group that cannot pair with the one chosen in the other dropdown is disabled", async (test) => {
  const { sender, receiver } = await setup(test);
  test.deepEqual(disabledGroups(receiver), [], "should disable no group before one is chosen");
  await choose(sender, "T");
  test.deepEqual(disabledGroups(receiver), ["Treg", "Th"], "should disable the subtypes for a lineage that has them");
  test.deepEqual(disabledGroups(sender), [], "should disable no sender while no receiver is chosen");
  await choose(sender, "Treg");
  test.deepEqual(disabledGroups(receiver), ["T"], "should disable the lineage that has subtypes for a subtype");
  await choose(receiver, "Th");
  test.deepEqual(disabledGroups(sender), ["T"], "should disable the senders that cannot pair with the receiver");
  await choose(sender, "B");
  await choose(receiver, "M");
  test.deepEqual(
    [disabledGroups(sender), disabledGroups(receiver)],
    [[], []],
    "should disable no group for a lineage without subtypes"
  );
  test.end();
});
(0, import_tape.default)("choosing a sender and a receiver lists the features, each as a button", async (test) => {
  const { holder, requests, sender, receiver } = await setup(test);
  await choose(sender, "T");
  await choose(receiver, "M");
  test.deepEqual(
    requests,
    [{ genome: "hg38-test", dslabel: "TermdbTest", featureType: "pathway", source: "T", target: "M" }],
    "should request the features of the pair once"
  );
  const rows = getRows(holder);
  test.deepEqual(
    rows.map((r) => [...r.querySelectorAll("td")].map((td) => td.textContent)),
    [
      ["MIF", "15 of 20"],
      ["BAFF", "4 of 20"]
    ],
    "should list each feature with its number of samples, in the order of the response"
  );
  test.deepEqual(
    [...getFeatures(holder).node().querySelectorAll("th")].map((th) => th.textContent),
    ["Pathway", "Samples detected"],
    "should head the columns"
  );
  const buttons = rows.map((r) => r.querySelector("td").firstElementChild);
  test.ok(
    buttons.every((b) => b instanceof HTMLButtonElement && b.type == "button"),
    "should make each feature a button"
  );
  buttons[1].focus();
  test.equal(document.activeElement, buttons[1], "should let a feature take the keyboard focus");
  test.equal(getFeatures(holder).select('input[type="search"]').size(), 0, "should show no search box for a short list");
  test.end();
});
(0, import_tape.default)("the feature type is requested as chosen, and interactions are listed with their pathway", async (test) => {
  const { holder, requests, sender, receiver } = await setup(test);
  await choose(sender, "B");
  await choose(receiver, "M");
  const radio = holder.select('[data-testid="sjpp-lr-featuretype-interaction"]').node();
  radio.checked = true;
  radio.dispatchEvent(new Event("input"));
  await shown();
  test.deepEqual(
    requests.map((r) => r.featureType),
    ["pathway", "interaction"],
    "should request the features of the chosen type"
  );
  const rows = getRows(holder);
  test.equal(rows.length, interactions.length, "should list the interactions");
  test.deepEqual(
    [...rows[0].querySelectorAll("td")].map((td) => td.textContent),
    ["L0 - R0", "MIF", "12 of 20"],
    "should show an interaction by its label, with its pathway"
  );
  test.deepEqual(
    [...getFeatures(holder).node().querySelectorAll("th")].map((th) => th.textContent),
    ["Interaction", "Pathway", "Samples detected"],
    "should head the columns"
  );
  test.end();
});
(0, import_tape.default)("the search box hides the features that do not match", async (test) => {
  const { holder, sender, receiver } = await setup(test, getTermdbConfig({ featureTypes: ["interaction"] }));
  await choose(sender, "B");
  await choose(receiver, "M");
  const search = getFeatures(holder).select('input[type="search"]');
  test.equal(search.size(), 1, "should show a search box for a long list");
  const type = (text) => {
    search.property("value", text);
    search.node().dispatchEvent(new Event("input"));
    return getRows(holder).filter(isShown).map((r) => r.querySelector("td").textContent);
  };
  test.deepEqual(type("L11"), ["L11 - R11"], "should show the feature whose label matches");
  test.deepEqual(type(" mif "), ["L0 - R0", "L1 - R1", "L2 - R2"], "should show the features of a pathway that matches");
  test.deepEqual(type("nothing"), [], "should show none when none matches");
  test.equal(type("").length, interactions.length, "should show every feature again without a text");
  test.end();
});
(0, import_tape.default)("clicking a feature gives its term to the callback", async (test) => {
  const { holder, selected, sender, receiver } = await setup(test, getTermdbConfig({ featureTypes: ["interaction"] }));
  await choose(sender, "Treg");
  await choose(receiver, "B");
  const buttons = getRows(holder).map((r) => r.querySelector("button"));
  buttons[3].click();
  test.equal(selected.length, 1, "should call the callback once");
  const { type, source, target, featureType, feature, id, name } = selected[0];
  test.deepEqual(
    { type, source, target, featureType, feature, id, name },
    {
      type: LIGAND_RECEPTOR,
      source: "Treg",
      target: "B",
      featureType: "interaction",
      feature: "L3_R3",
      id: "interaction|Treg|B|L3_R3",
      name: "Regulatory T cells \u2192 B cells, L3 - R3"
    },
    "should give the term of the feature between the chosen groups"
  );
  test.notOk(selected[0].sampleTypes, "should set no sample types for a dataset that has no choice of them");
  buttons[0].click();
  test.deepEqual(
    selected.map((t) => t.feature),
    ["L3_R3", "L0_R0"],
    "should give a term for each click, so that several can be chosen"
  );
  test.end();
});
(0, import_tape.default)("a term is of the chosen sample types", async (test) => {
  const termdbConfig = {
    ...getTermdbConfig({ sampleTypes: [1, 2] }),
    hasSampleAncestry: true,
    sampleTypes: {
      1: { name: "Baseline", plural_name: "Baselines" },
      2: { name: "Relapse", plural_name: "Relapses" }
    }
  };
  const { holder, selected, sender, receiver } = await setup(test, termdbConfig);
  await choose(sender, "B");
  await choose(receiver, "M");
  const click = () => getRows(holder)[0].querySelector("button").click();
  click();
  test.deepEqual(selected[0].sampleTypes, [1, 2], "should set every sample type when all are checked");
  test.equal(selected[0].name, "B cells \u2192 M, MIF pathway", "should not name the sample types when all are chosen");
  const checkboxes = holder.selectAll('input[type="checkbox"]').nodes();
  test.equal(checkboxes.length, 2, "should show a checkbox for each sample type");
  checkboxes[0].click();
  click();
  test.deepEqual(selected[1].sampleTypes, [2], "should set the checked sample type");
  test.equal(selected[1].name, "B cells \u2192 M, MIF pathway (Relapses)", "should name the chosen sample types");
  test.end();
});
(0, import_tape.default)("a pair without features, a failed request and a late response", async (test) => {
  const responses = {
    "B>B": { features: [] },
    "B>M": { status: 400, error: "no ligand-receptor matrix on this dataset" }
  };
  let release = () => {
  };
  const late = new Promise((resolve) => release = resolve);
  const { holder, sender, receiver } = await setup(test, getTermdbConfig(), (body) => {
    const pair = `${body.source}>${body.target}`;
    if (pair == "T>M") return late;
    return responses[pair] || { features: pathways };
  });
  const consoleError = console.error;
  const logged = [];
  console.error = (...args) => logged.push(args);
  try {
    await choose(sender, "B");
    await choose(receiver, "B");
    test.equal(getRows(holder).length, 0, "should list nothing for a pair without features");
    test.equal(
      getFeatures(holder).text(),
      "No pathways from B cells to B cells in this dataset.",
      "should tell that the pair has no features"
    );
    await choose(receiver, "M");
    test.ok(
      getFeatures(holder).text().includes("Error: no ligand-receptor matrix on this dataset"),
      "should show the error of a failed request"
    );
    test.notOk(getFeatures(holder).text().includes("Loading"), "should not stay on loading after a failed request");
    test.equal(logged.length, 1, "should log the error");
    await choose(sender, "T");
    test.ok(getFeatures(holder).text().includes("Loading"), "should show loading while waiting for the response");
    responses["B>M"] = { features: [pathways[1]] };
    await choose(sender, "B");
    release({ features: pathways });
    await shown();
    test.deepEqual(
      getRows(holder).map((r) => r.querySelector("td").textContent),
      ["BAFF"],
      "should keep the features of the latest choice when an earlier response arrives late"
    );
  } finally {
    console.error = consoleError;
  }
  test.end();
});
//# sourceMappingURL=ligandReceptor.unit.spec-NJDYWMW5.js.map
