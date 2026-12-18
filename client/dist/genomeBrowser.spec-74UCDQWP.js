import {
  getRunPp
} from "./chunk-BSVUHZ7Q.js";
import {
  detectGt,
  detectOne
} from "./chunk-WAVFCHC4.js";
import {
  require_tape
} from "./chunk-O4SX7LVO.js";
import "./chunk-GCZLJEKO.js";
import "./chunk-CF2FPF7N.js";
import "./chunk-YZBGH56P.js";
import "./chunk-CJH43GO4.js";
import "./chunk-TYJ34BWG.js";
import "./chunk-JTH2EKXZ.js";
import "./chunk-MKAF2BHB.js";
import "./chunk-EPWJHYEV.js";
import "./chunk-RMY53PYD.js";
import "./chunk-CHZW26V2.js";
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

// plots/gb/test/genomeBrowser.spec.js
var import_tape = __toESM(require_tape(), 1);
(0, import_tape.default)("\n", function(test) {
  test.comment("-***- plots/genomeBrowser -***-");
  test.end();
});
(0, import_tape.default)("sjlife default setting", (test) => {
  const holder = getHolder();
  runpp({
    holder,
    genomeBrowser: { callbacks: { "postRender.test": runTests(test, holder) } }
  });
});
(0, import_tape.default)("Sjlife default, with global mass filter", (test) => {
  const holder = getHolder();
  runpp({
    holder,
    state: {
      termfilter: {
        filter: {
          type: "tvslst",
          join: "and",
          in: true,
          lst: [
            {
              type: "tvs",
              tvs: {
                term: { id: "diaggrp_s" },
                values: [{ key: "Acute lymphoblastic leukemia", label: "Acute lymphoblastic leukemia" }]
              }
            },
            {
              type: "tvs",
              tvs: {
                term: { id: "agedx_s", name: "agedx", type: "float" },
                ranges: [{ startunbounded: true, stop: 10, stopinclusive: true }]
              }
            }
          ]
        }
      }
    },
    genomeBrowser: { callbacks: { "postRender.test": runTests(test, holder) } }
  });
});
(0, import_tape.default)("Two groups: filter + population", (test) => {
  const holder = getHolder();
  const p = getPlot([groupFilterAML, groupPopulation1]);
  runpp({
    holder,
    state: { plots: [p] },
    genomeBrowser: { callbacks: { "postRender.test": runTests(test, holder) } }
  });
});
(0, import_tape.default)("Two groups: filter + info", (test) => {
  const holder = getHolder();
  const p = getPlot([groupFilterAML, groupInfo1]);
  runpp({
    holder,
    state: { plots: [p] },
    genomeBrowser: { callbacks: { "postRender.test": runTests(test, holder) } }
  });
});
(0, import_tape.default)("Two groups: filter + filter", (test) => {
  const holder = getHolder();
  const p = getPlot([groupFilterAML, groupFilterALLmale]);
  runpp({
    holder,
    state: { plots: [p] },
    genomeBrowser: { callbacks: { "postRender.test": runTests(test, holder) } }
  });
});
(0, import_tape.default)("Two groups: info + info", (test) => {
  const holder = getHolder();
  const p = getPlot([groupInfo1, groupInfo2]);
  runpp({
    holder,
    state: { plots: [p] },
    genomeBrowser: { callbacks: { "postRender.test": runTests(test, holder) } }
  });
});
(0, import_tape.default)("Two groups: info + poulation", (test) => {
  const holder = getHolder();
  const p = getPlot([groupInfo1, groupPopulation1]);
  runpp({
    holder,
    state: { plots: [p] },
    genomeBrowser: { callbacks: { "postRender.test": runTests(test, holder) } }
  });
});
(0, import_tape.default)("Two groups: population + poulation", (test) => {
  const holder = getHolder();
  const p = getPlot([groupPopulation1, groupPopulation2]);
  runpp({
    holder,
    state: { plots: [p] },
    genomeBrowser: { callbacks: { "postRender.test": runTests(test, holder) } }
  });
});
(0, import_tape.default)("Single group: population", (test) => {
  const holder = getHolder();
  const p = getPlot([groupPopulation1]);
  runpp({
    holder,
    state: { plots: [p] },
    genomeBrowser: { callbacks: { "postRender.test": runTests(test, holder) } }
  });
});
(0, import_tape.default)("Single group: filter", (test) => {
  const holder = getHolder();
  const p = getPlot([groupFilterALLmale]);
  runpp({
    holder,
    state: { plots: [p] },
    genomeBrowser: { callbacks: { "postRender.test": runTests(test, holder) } }
  });
});
(0, import_tape.default)("Single group: info", (test) => {
  const holder = getHolder();
  const p = getPlot([groupInfo1]);
  runpp({
    holder,
    state: { plots: [p] },
    genomeBrowser: { callbacks: { "postRender.test": runTests(test, holder) } }
  });
});
function getHolder() {
  return select_default("body").append("div").style("border", "1px solid #aaa").style("padding", "5px").style("margin", "5px");
}
function getPlot(groups) {
  const p = {
    chartType: "genomeBrowser",
    geneSearchResult: { chr: "chr10", start: 61901683, stop: 62096944 }
  };
  if (groups) {
    p.snvindel = {
      details: {
        groups,
        groupTestMethods: [
          { name: "Allele frequency difference" },
          { name: "Fisher's exact test", axisLabel: "-log10(pvalue)" }
        ],
        groupTestMethodsIdx: 1
      }
    };
  }
  return p;
}
var runpp = getRunPp("mass", {
  state: {
    nav: { activeTab: 1 },
    vocab: { dslabel: "SJLife", genome: "hg38" },
    plots: [getPlot()]
  },
  debug: 1
});
function runTests(test, holder) {
  return async (gb) => {
    const div = gb.Inner.dom.holder;
    const blockDiv = await detectOne({ elem: div.node(), selector: ".sja_Block_div" });
    test.ok(blockDiv, "Block div is rendered");
    const tklst = blockDiv.querySelectorAll('[data-testid="sja_sample_menu_opener"]');
    test.equal(tklst.length, 2, "Block has 2 tracks");
    const variantTk = tklst[0];
    const variants = await detectGt({ elem: variantTk, selector: ".sja_aa_discg" });
    test.ok(variants.length > 0, "Should render variants in variants track");
    if (test._ok) holder.remove();
    test.end();
  };
}
var groupFilterAML = {
  type: "filter",
  filter: {
    type: "tvslst",
    in: true,
    join: "",
    lst: [
      {
        type: "tvs",
        tvs: {
          term: { id: "diaggrp_s", name: "Diagnosis Group", type: "categorical" },
          values: [{ key: "Acute myeloid leukemia", label: "Acute myeloid leukemia" }]
        }
      }
    ]
  }
};
var groupFilterALLmale = {
  type: "filter",
  filter: {
    type: "tvslst",
    in: true,
    join: "and",
    lst: [
      {
        type: "tvs",
        tvs: {
          term: { id: "diaggrp_s", name: "Diagnosis Group", type: "categorical" },
          values: [{ key: "Acute lymphoblastic leukemia", label: "Acute lymphoblastic leukemia" }]
        }
      },
      {
        type: "tvs",
        tvs: { term: { id: "sex_s", name: "Sex", type: "categorical" }, values: [{ key: "1", label: "Male" }] }
      }
    ]
  }
};
var groupPopulation1 = {
  type: "population",
  key: "gnomAD",
  label: "gnomAD",
  allowto_adjust_race: true,
  adjust_race: true
};
var groupPopulation2 = {
  type: "population",
  key: "TOPMed",
  label: "TOPMed",
  allowto_adjust_race: true,
  adjust_race: true
};
var groupInfo1 = { type: "info", infoKey: "AF_sjlife" };
var groupInfo2 = { type: "info", infoKey: "gnomAD_AF" };
//# sourceMappingURL=genomeBrowser.spec-74UCDQWP.js.map
