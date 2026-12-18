import {
  getRunPp
} from "./chunk-BSVUHZ7Q.js";
import {
  detectOne,
  detectStyle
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
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import {
  __toESM
} from "./chunk-HS5PO5ZQ.js";

// plots/test/summary.integration.spec.js
var import_tape = __toESM(require_tape(), 1);
var runpp = getRunPp("mass", {
  state: {
    nav: {
      header_mode: "hide_search",
      activeTab: 1
    },
    vocab: {
      dslabel: "TermdbTest",
      genome: "hg38-test"
    }
  },
  debug: 1
});
var tabLabels2Find = ["Barchart", "Violin", "Boxplot"];
(0, import_tape.default)("\n", function(test) {
  test.comment("-***- plots/summary -***-");
  test.end();
});
(0, import_tape.default)('Render summary plot, term: "agedx"', (test) => {
  test.timeoutAfter(6e3);
  runpp({
    state: {
      plots: [
        {
          chartType: "summary",
          childType: "barchart",
          term: {
            id: "agedx"
          }
        }
      ]
    },
    summary: {
      callbacks: {
        "postRender.test": runTests
      }
    }
  });
  async function runTests(summary) {
    summary.on("postRender.test", null);
    testHeader(summary, summary.Inner.dom);
    await testToggleButtons(summary, summary.Inner.dom);
    await testOrientation(summary);
    if (test._ok) summary.Inner.app.destroy();
    test.end();
  }
  function testHeader(summary, dom) {
    const headerText = dom.paneTitleDiv.select("div.sjpp-term-header").node();
    const configTerm = summary.Inner.config.term.term.name;
    test.equal(
      headerText.innerHTML,
      configTerm,
      `Header text = ${headerText.innerHTML} should match term name = ${configTerm}`
    );
  }
  async function testToggleButtons(summary, dom) {
    const toggles = dom.chartToggles.selectAll("div > div> button").nodes().filter((d) => d.__data__.isVisible() == true);
    let foundLabels = 0;
    const notFoundLabels = [];
    for (const toggle of toggles) {
      if (tabLabels2Find.some((d) => d == toggle.__data__.label)) ++foundLabels;
      else notFoundLabels.push(toggle.__data__.label);
    }
    if (notFoundLabels.length) test.fail(`Should not render tab(s) = ${notFoundLabels}`);
    test.equal(tabLabels2Find.length, foundLabels, `Should render tabs: ${tabLabels2Find}`);
    const foundTestPlot = await detectOne({
      elem: summary.Inner.dom.holder.body.node(),
      selector: ".sjpp-violin-plot",
      trigger() {
        toggles.find((d) => d.__data__.childType == "violin").click();
      }
    });
    test.ok(foundTestPlot, `Should render violin after toggle`);
    test.equal(summary.Inner.state.config.childType, "violin", `Should toggle to childType = violin`);
    await detectStyle({
      elem: summary.Inner.dom.plotDivs.barchart.node(),
      matcher(mutations) {
        for (const m of mutations) {
          if (m.attributeName == "style" && m.target.style.display === "") return m;
        }
      },
      trigger() {
        toggles.find((d) => d.__data__.childType == "barchart").click();
      }
    });
    test.equal(summary.Inner.state.config.childType, "barchart", `Should toggle back to childType = 'barchart'`);
  }
  async function testOrientation(summary) {
    await summary.Inner.app.dispatch({
      type: "plot_edit",
      id: summary.Inner.id,
      config: {
        settings: { barchart: { orientation: "vertical" } }
      }
    });
    test.notEqual(
      summary.Inner.config.settings.barchart.orientation,
      summary.Inner.config.settings.violin.orientation,
      `Orientation change for barchart should not affect violin`
    );
  }
});
(0, import_tape.default)('Barchart tab only, term: "diaggrp"', (test) => {
  test.timeoutAfter(3e3);
  const message = `Should only show barchart tab in header`;
  runpp({
    state: {
      plots: [
        {
          chartType: "summary",
          childType: "barchart",
          term: {
            id: "diaggrp"
          }
        }
      ]
    },
    summary: {
      callbacks: {
        "postRender.test": runTest
      }
    }
  });
  async function runTest(summary) {
    const toggles = summary.Inner.dom.chartToggles.selectAll("div > div> button").nodes().filter((d) => d.__data__.isVisible() == true);
    test.ok(toggles.length == 1, `Should only render one tab`);
    if (toggles[0].__data__.childType == "barchart") test.pass(message);
    else test.fail(message);
    if (test._ok) summary.Inner.app.destroy();
    test.end();
  }
});
(0, import_tape.default)('Barchart & violin toggles, term: "diaggrp", term2: "agedx"', (test) => {
  test.timeoutAfter(3e3);
  runpp({
    state: {
      plots: [
        {
          chartType: "summary",
          childType: "barchart",
          term: {
            id: "diaggrp"
          },
          term2: {
            id: "agedx"
          }
        }
      ]
    },
    summary: {
      callbacks: {
        "postRender.test": runTests
      }
    }
  });
  async function runTests(summary) {
    summary.on("postRender.test", null);
    await detectOne({ elem: summary.Inner.dom.holder.body.node(), selector: ".pp-bars-svg" });
    await testToggleButtons(summary, summary.Inner.dom);
    if (test._ok) summary.Inner.app.destroy();
    test.end();
  }
  async function testToggleButtons(summary, dom) {
    const toggles = dom.chartToggles.selectAll("div > div> button").nodes().filter((d) => d.__data__.isVisible() == true);
    toggles.find((d) => d.__data__.childType == "violin").click();
    const foundTestPlot = await detectOne({
      elem: dom.holder.body.node(),
      selector: ".sjpp-violin-plot"
    });
    test.ok(foundTestPlot, `Should render violin after toggle`);
    test.equal(summary.Inner.state.config.childType, "violin", `Should toggle to childType = violin`);
    await detectStyle({
      elem: dom.plotDivs.barchart.node(),
      matcher(mutations) {
        for (const m of mutations) {
          if (m.attributeName == "style" && m.target.style.display === "") return m;
        }
      },
      trigger() {
        toggles.find((d) => d.__data__.childType == "barchart").click();
      }
    });
    test.equal(summary.Inner.state.config.childType, "barchart", `Should toggle back to childType = 'barchart'`);
  }
});
(0, import_tape.default)('Barchart & violin toggles, term: "agedx", term2: "diaggrp"', (test) => {
  test.timeoutAfter(3e3);
  runpp({
    state: {
      plots: [
        {
          chartType: "summary",
          childType: "barchart",
          term: {
            id: "agedx"
          },
          term2: {
            id: "diaggrp"
          }
        }
      ]
    },
    summary: {
      callbacks: {
        "postRender.test": runTests
      }
    }
  });
  async function runTests(summary) {
    summary.on("postRender.test", null);
    const toggles = summary.Inner.dom.chartToggles.selectAll("div > div> button").nodes().filter((d) => d.__data__.isVisible() == true);
    testToggleButtonRendering(toggles);
    await testToggleButtons(summary, toggles);
    if (test._ok) summary.Inner.app.destroy();
    test.end();
  }
  function testToggleButtonRendering(toggles) {
    let foundLabels = 0;
    for (const toggle of toggles) {
      if (tabLabels2Find.some((d) => d == toggle.__data__.label)) ++foundLabels;
    }
    test.equal(
      tabLabels2Find.length,
      toggles.length,
      `Should render ${tabLabels2Find.length} tabs: ${tabLabels2Find} for <2 numeric terms`
    );
  }
  async function testToggleButtons(summary, toggles) {
    toggles.find((d) => d.__data__.childType == "violin").click();
    const foundTestPlot = await detectOne({
      elem: summary.Inner.dom.holder.body.node(),
      selector: ".sjpp-violin-plot"
    });
    test.ok(foundTestPlot, `Should render violin after toggle`);
    test.equal(summary.Inner.state.config.childType, "violin", `Should toggle to childType = violin`);
    await detectStyle({
      elem: summary.Inner.dom.plotDivs.barchart.node(),
      matcher(mutations) {
        for (const m of mutations) {
          if (m.attributeName == "style" && m.target.style.display === "") return m;
        }
      },
      trigger() {
        toggles.find((d) => d.__data__.childType == "barchart").click();
      }
    });
    test.equal(summary.Inner.state.config.childType, "barchart", `Should toggle back to childType = 'barchart'`);
  }
});
(0, import_tape.default)('Barchart, violin, and scatter toggles, term: "agedx", term2: "hrtavg"', (test) => {
  test.timeoutAfter(3e3);
  runpp({
    state: {
      plots: [
        {
          chartType: "summary",
          childType: "barchart",
          term: {
            id: "agedx"
          },
          term2: {
            id: "hrtavg"
          }
        }
      ]
    },
    summary: {
      callbacks: {
        "postRender.test": runTests
      }
    }
  });
  async function runTests(summary) {
    summary.on("postRender.test", null);
    const sandboxDom = summary.Inner.dom;
    const toggles = sandboxDom.chartToggles.selectAll("div > div> button").nodes().filter((d) => d.__data__.isVisible() == true);
    testToggleButtonRendering(toggles);
    await testToggling(summary, toggles);
    if (test._ok) summary.Inner.app.destroy();
    test.end();
  }
  function testToggleButtonRendering(toggles) {
    const tabLabels2Find2 = [...tabLabels2Find];
    tabLabels2Find2.push("Scatter");
    let foundLabels = 0;
    for (const toggle of toggles) {
      if (tabLabels2Find2.some((d) => d == toggle.__data__.label)) ++foundLabels;
    }
    test.equal(
      tabLabels2Find2.length,
      toggles.length,
      `Should render ${tabLabels2Find2.length} tabs: ${tabLabels2Find2} for 2 numeric terms`
    );
  }
  async function testToggling(summary, toggles) {
    toggles.find((d) => d.__data__.childType == "violin").click();
    const foundTestPlot = await detectOne({
      elem: summary.Inner.dom.holder.body.node(),
      selector: ".sjpp-violin-plot"
    });
    test.ok(foundTestPlot, `Should render violin after toggle`);
    test.equal(summary.Inner.state.config.childType, "violin", `Should toggle to childType = violin`);
    await detectStyle({
      elem: summary.Inner.dom.plotDivs.barchart.node(),
      matcher(mutations) {
        for (const m of mutations) {
          if (m.attributeName == "style" && m.target.style.display === "") return m;
        }
      },
      trigger() {
        toggles.find((d) => d.__data__.childType == "barchart").click();
      }
    });
    test.equal(summary.Inner.state.config.childType, "barchart", `Should toggle back to childType = 'barchart'`);
  }
});
(0, import_tape.default)('Overlay continuity, term: "aaclassic_5", term2: "sex"', (test) => {
  test.timeoutAfter(3e3);
  const testTerm = "sex";
  runpp({
    state: {
      plots: [
        {
          chartType: "summary",
          childType: "barchart",
          term: {
            id: "aaclassic_5"
          },
          term2: {
            id: testTerm
          }
        }
      ]
    },
    summary: {
      callbacks: {
        "postRender.test": runTests
      }
    }
  });
  async function runTests(summary) {
    summary.on("postRender.test", null);
    await testOverlay(summary);
    if (test._ok) summary.Inner.app.destroy();
    test.end();
  }
  async function testOverlay(summary) {
    const plots = summary.Inner.components.plots;
    summary.Inner.dom.chartToggles.selectAll("div > div> button").nodes().find((d) => d.__data__.childType == "violin").click();
    await detectOne({ elem: summary.Inner.dom.holder.body.node(), selector: ".sjpp-violin-plot" });
    test.equal(
      plots.violin.Inner.config.term2.term.id,
      testTerm,
      `Overlay term = ${testTerm} carried over to violin plot`
    );
  }
});
//# sourceMappingURL=summary.integration.spec-XK4JJTDM.js.map
