import {
  appInit
} from "./chunk-YN4KOXWQ.js";
import "./chunk-V3JDB2LQ.js";
import "./chunk-QAGPLMCW.js";
import "./chunk-VLKJ6IXY.js";
import {
  vocabInit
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
import {
  copyMerge
} from "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import {
  select_default
} from "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// gdc/grin2.ts
async function gdcGRIN2ui(arg, _holder, genomes) {
  const toolGenome = arg.genome || "hg38";
  const toolDslabel = arg.dslabel || "GDC";
  const genome = genomes[toolGenome];
  if (!genome) throw toolGenome + " missing";
  if (arg.filter0 && typeof arg.filter0 != "object") throw "arg.filter0 not object";
  const vocabApi = await vocabInit({
    state: { vocab: { genome: toolGenome, dslabel: toolDslabel } }
  });
  vocabApi.getTermdbConfig();
  const plotAppApi = await appInit({
    holder: select_default(arg.holder).select(".sja_root_holder"),
    genome,
    state: copyMerge(
      {
        genome: toolGenome,
        dslabel: toolDslabel,
        termfilter: { filter0: arg.filter0 },
        plots: [{ chartType: "grin2" }]
      },
      arg.state || {}
    ),
    app: arg.opts?.app || {}
  });
  return plotAppApi;
}
export {
  gdcGRIN2ui
};
//# sourceMappingURL=grin2-UPL4CNJW.js.map
