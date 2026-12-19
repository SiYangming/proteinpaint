import {
  appInit
} from "./chunk-GPU4CFFC.js";
import "./chunk-KJXMWHYE.js";
import "./chunk-QAGPLMCW.js";
import "./chunk-LAXZ2FXM.js";
import {
  vocabInit
} from "./chunk-ACEQJICQ.js";
import "./chunk-WRT7GM5V.js";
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
import {
  select
} from "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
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
    holder: select(arg.holder).select(".sja_root_holder"),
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
//# sourceMappingURL=grin2-IUI6D4ZT.js.map
