import {
  LR_ROLE_OPTIONS,
  digestMessage,
  fillTermWrapper,
  findLRPathwayTerm,
  getLRPathwayNote,
  getLRPathwayTerms,
  getLRPathways,
  makeLRPathwayTerm,
  make_radios
} from "./chunk-WUBUTTA3.js";

// plots/scatter/view/lrPathwayControls.ts
async function makeLRPathwayTW(term, sample, plotName) {
  return {
    $id: await digestMessage(`${plotName}-${sample.sID}-${term.name}`),
    term: makeLRPathwayTerm(term, sample),
    q: { mode: "continuous" }
  };
}
function getLRPathwayInputs(scatter) {
  const config = scatter.config;
  const plotName = config?.singleCellPlot?.name;
  const termdbConfig = scatter.state?.termdbConfig;
  const current = () => scatter.config.colorTW?.term?.lrPathway;
  if (!plotName || !current()) return [];
  const terms = getLRPathwayTerms(termdbConfig, plotName);
  if (!terms.length || config.term || config.term2) return [];
  const LR = termdbConfig.queries?.singleCell?.LR;
  const sample = config.singleCellPlot.sample;
  const setPathway = async (pathway, role) => {
    const term = findLRPathwayTerm(terms, pathway, role);
    if (!term) return;
    const tw = await makeLRPathwayTW(term, sample, plotName);
    await fillTermWrapper(tw, scatter.app.vocabApi);
    await scatter.app.dispatch({ type: "plot_edit", id: scatter.id, config: { colorTW: tw } });
  };
  return [
    {
      type: "custom",
      label: "Pathway",
      title: "The pathway to color the cells by",
      // registry key only, as of the inputs below; the state is in config.colorTW, not in settings
      settingsKey: "lrPathway",
      init: (input) => {
        const select = input.dom.inputTd.append("select").attr("aria-label", "Pathway").attr("data-testid", "sjpp-scatter-lrpathway-select").on("change", () => setPathway(select.property("value"), current()?.role || "both"));
        for (const p of getLRPathways(terms)) select.append("option").attr("value", p).text(p);
        return {
          main: (plot) => {
            const pathway = plot.colorTW?.term?.lrPathway?.pathway;
            if (pathway) select.property("value", pathway);
          }
        };
      }
    },
    {
      type: "custom",
      label: "Signaling",
      title: "Whether the value of a cell group is of the signaling that it sends, receives, or both",
      settingsKey: "lrPathwayRole",
      init: (input) => {
        const radios = make_radios({
          holder: input.dom.inputTd,
          styles: { display: "inline-block" },
          options: LR_ROLE_OPTIONS.map((o) => ({
            label: o.label,
            value: o.value,
            checked: o.value == current()?.role,
            testid: `sjpp-scatter-lrpathway-role-${o.value}`
          })),
          callback: (role) => {
            const pathway = current()?.pathway;
            if (pathway) setPathway(pathway, role);
          }
        });
        return { main: (plot) => radios.main(plot.colorTW?.term?.lrPathway?.role) };
      }
    },
    {
      type: "custom",
      settingsKey: "lrPathwayNote",
      init: (input) => {
        input.dom.labelTd.remove();
        const note = input.dom.inputTd.attr("colspan", 2).append("div").attr("data-testid", "sjpp-scatter-lrpathway-note").style("font-size", ".8em").style("color", "#666").style("white-space", "normal").style("max-width", "340px");
        return {
          main: (plot) => {
            const c = plot.colorTW?.term?.lrPathway;
            if (c) note.text(getLRPathwayNote(LR, c.role, c.pathway));
          }
        };
      }
    }
  ];
}

export {
  makeLRPathwayTW,
  getLRPathwayInputs
};
//# sourceMappingURL=chunk-E6JK772B.js.map
