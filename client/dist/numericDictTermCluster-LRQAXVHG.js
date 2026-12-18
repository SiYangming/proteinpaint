import {
  NumericModes
} from "./chunk-X342RRJA.js";
import "./chunk-IOMSXWGE.js";
import "./chunk-HYACCC2S.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/numericDictTermCluster.ts
function makeChartBtnMenu(holder, chartsInstance) {
  chartsInstance.dom.tip.clear();
  const menuDiv = holder.append("div");
  const numericDictTermCluster = chartsInstance.state.termdbConfig.numericDictTermCluster;
  if (numericDictTermCluster?.plots) {
    for (const plot of numericDictTermCluster.plots) {
      menuDiv.append("button").style("margin", "10px").style("padding", "10px 15px").style("border-radius", "20px").style("border-color", "#ededed").style("display", "inline-block").text(plot.name).on("click", async () => {
        chartsInstance.dom.tip.hide();
        const config = await chartsInstance.app.vocabApi.getNumericDictTermClusterByName(plot.name);
        config.preBuiltPlotTitle = plot.name;
        chartsInstance.app.dispatch({
          type: "plot_create",
          config
        });
      });
    }
  }
  const chart = {
    //use the app name defined in dataset file
    label: numericDictTermCluster?.appName || "Numeric Dictionary Term cluster",
    chartType: "numericDictTermCluster",
    clickTo: chartsInstance.showTree_selectlst,
    minTermsToSubmit: 3,
    usecase: {
      target: "numericDictTermCluster",
      detail: { exclude: numericDictTermCluster?.exclude }
    },
    updateActionBySelectedTerms: (action, termlst) => {
      if (!termlst?.length) throw "cannot launch clustering: no terms selected";
      const twlst = termlst.map((term) => ({
        term: structuredClone(term),
        q: { mode: NumericModes.continuous }
      }));
      action.config.chartType = "hierCluster";
      action.config.dataType = twlst[0].term.type || "float";
      if (numericDictTermCluster?.appName) action.config.appName = numericDictTermCluster.appName;
      action.config.termgroups = [
        {
          name: numericDictTermCluster?.settings?.termGroupName || "Numeric Dictionary Term Cluster",
          lst: twlst,
          type: "hierCluster"
        }
      ];
    }
  };
  chartsInstance.showTree_selectlst(chart);
}
export {
  makeChartBtnMenu
};
//# sourceMappingURL=numericDictTermCluster-LRQAXVHG.js.map
