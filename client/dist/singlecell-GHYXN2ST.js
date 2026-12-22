import {
  appInit
} from "./chunk-OA6NWD77.js";
import "./chunk-4UFPKNCF.js";
import "./chunk-QAGPLMCW.js";
import "./chunk-LAXZ2FXM.js";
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
import {
  copyMerge
} from "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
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
//# sourceMappingURL=singlecell-GHYXN2ST.js.map
