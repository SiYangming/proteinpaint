import {
  appInit
} from "./chunk-YN4KOXWQ.js";
import "./chunk-V3JDB2LQ.js";
import "./chunk-QAGPLMCW.js";
import "./chunk-VLKJ6IXY.js";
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
import {
  copyMerge
} from "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// gdc/singlecell.ts
var gdcGenome = "hg38";
var gdcDslabel = "GDC";
async function init(arg, holder, genomes) {
  const plotAppApi = await appInit({
    holder,
    state: {
      genome: gdcGenome,
      dslabel: gdcDslabel,
      termfilter: { filter0: arg.filter0 },
      plots: arg.state?.plots || [{ chartType: "singleCellPlot" }]
    },
    genome: genomes[gdcGenome],
    app: copyMerge({}, arg.opts?.app || {}),
    opts: {
      singleCellPlot: arg.opts?.singleCellPlot || {}
    }
  });
  const api = {
    update: async (updateArg) => {
      if (!plotAppApi) return;
      if ("filter0" in updateArg) {
        plotAppApi.dispatch({
          type: "app_refresh",
          subactions: [
            {
              type: "filter_replace",
              filter0: updateArg.filter0
            }
          ]
        });
      } else {
        plotAppApi.dispatch({
          type: "plot_edit",
          id: plotAppApi.getState().plots[0].id,
          config: updateArg
        });
      }
    }
  };
  return api;
}
export {
  init
};
//# sourceMappingURL=singlecell-BMUWZAU5.js.map
