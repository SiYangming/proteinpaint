import {
  appInit
} from "./chunk-KQPFN6UJ.js";
import "./chunk-KVZKO364.js";
import "./chunk-DZGV4GNY.js";
import "./chunk-VPTERC74.js";
import "./chunk-V3JDB2LQ.js";
import "./chunk-YD5UQHAY.js";
import "./chunk-QAGPLMCW.js";
import "./chunk-VLKJ6IXY.js";
import "./chunk-GLZDZJFW.js";
import "./chunk-TYJ34BWG.js";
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
import "./chunk-HS5PO5ZQ.js";

// gdc/DM.ts
async function init(arg, holder, genomes) {
  const useGenome = arg.genome || "hg38";
  const useDslabel = arg.dslabel || "GDC";
  const genome = genomes[useGenome];
  const massApi = await appInit({
    genome,
    holder,
    state: {
      genome: useGenome,
      dslabel: useDslabel,
      termfilter: { filter0: arg.filter0 },
      nav: { activeTab: 1, header_mode: "hidden" },
      // an embedder may supply prebuilt groups, see config.groups[] in plots/DEinput.ts.
      // DEinput is the group-building submission ui, shared with DE and switched by termType;
      // it launches the 'differentialAnalysis' results chart once groups are submitted
      plots: arg.state?.plots || [{ chartType: "DEinput", termType: "dnaMethylation" }]
    },
    opts: Object.assign(
      {
        // todo additional customizations
        // dictionary:{header:'Select a variable to build Correlation Plot'}
        // some way to make gene exp violin/boxplot to use log scale by default, but numeric dict term should not
      },
      arg.opts || {}
    ),
    app: arg.opts?.app || {}
  });
  const api = {
    update: async (updateArg) => {
      if (!massApi) return;
      if ("filter0" in updateArg) {
        massApi.dispatch({
          type: "app_refresh",
          subactions: [
            {
              type: "filter_replace",
              filter0: updateArg.filter0
            }
          ]
        });
      }
    },
    triggerAbort: (reason = "") => massApi.triggerAbort(reason)
  };
  return api;
}
export {
  init
};
//# sourceMappingURL=DM-CIWGFPF4.js.map
