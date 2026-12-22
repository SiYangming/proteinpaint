import {
  appInit
} from "./chunk-SP6FWYQI.js";
import "./chunk-NNAHVG3B.js";
import "./chunk-UWWG7FGE.js";
import "./chunk-TCAKMNPH.js";
import "./chunk-4UFPKNCF.js";
import "./chunk-X4XBYBXH.js";
import "./chunk-QAGPLMCW.js";
import "./chunk-LAXZ2FXM.js";
import "./chunk-XX4K6KUF.js";
import "./chunk-TYJ34BWG.js";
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
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
import "./chunk-HS5PO5ZQ.js";

// gdc/correlation.ts
async function init(arg, holder, genomes) {
  const useGenome = arg.genome || "hg38";
  const useDslabel = arg.dslabel || "GDC";
  if (!genomes[useGenome]) throw useGenome + " missing";
  const massApi = await appInit({
    //debug: arg.debugmode, // is debug accepted?
    genome: genomes[useGenome],
    holder,
    state: {
      genome: useGenome,
      dslabel: useDslabel,
      termfilter: { filter0: arg.filter0 },
      nav: arg.nav || {
        activeTab: 1,
        header_mode: window.location.pathname.includes("example.gdc") ? void 0 : "only_buttons"
      },
      plots: arg.state?.plots || [
        { chartType: "summaryInput" }
        // default shows summaryInput ui, can change
        //{ chartType: 'barchart', term: {id: 'case.demographic.gender'} }, // uncomment for quicker testing
      ]
    },
    opts: Object.assign(
      {
        // todo additional customizations
        // dictionary:{header:'Select a variable to build Correlation Plot'}
        // some way to make gene exp violin/boxplot to use log scale by default, but numeric dict term should not
      },
      arg.opts || {}
    ),
    barchart: arg.opts?.barchart || {},
    violin: arg.opts?.violin || {},
    boxplot: arg.opts?.boxplot || {},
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
//# sourceMappingURL=correlation-2HFJZR3F.js.map
