import {
  getTvsByOrigin,
  getTvsOrigins,
  handler2 as handler,
  renderCnvConfig
} from "./chunk-DG5GNQSU.js";
import "./chunk-FTRQE7MV.js";
import "./chunk-AHPCXZV3.js";
import "./chunk-BJT3DRV6.js";
import {
  escapeHtml
} from "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-QCLZ5DUA.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-O3WSBXEW.js";
import {
  getOriginLabel
} from "./chunk-PTSFZXIV.js";
import "./chunk-2DGBNLMN.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
import "./chunk-HS5PO5ZQ.js";

// filter/tvs.dtcnv.continuous.js
var handler2 = Object.assign({}, handler, { type: "dtcnv", fillMenu, get_pill_label });
function fillMenu(self, div, tvs) {
  const dscnv = self.opts.vocabApi.termdbConfig.queries?.cnv;
  if (!dscnv) throw "cnv query is missing";
  const cnvDefault = dscnv.cnvCutoffsByGene?.[tvs.term.parentTerm.name] || {
    cnvMaxLength: dscnv.cnvMaxLength,
    cnvGainCutoff: dscnv.cnvGainCutoff,
    cnvLossCutoff: dscnv.cnvLossCutoff
  };
  const cnv = Object.assign({}, cnvDefault, tvs);
  const arg = {
    holder: div,
    cnvGainCutoff: cnv.cnvGainCutoff,
    cnvLossCutoff: cnv.cnvLossCutoff,
    cnvMaxLength: cnv.cnvMaxLength,
    cnvWT: cnv.cnvWT,
    genotypeToggle: true,
    fractionOverlap: cnv.fractionOverlap,
    showOverlap: true,
    byOrigin: getTvsByOrigin(self, tvs),
    selectedOrigins: getTvsOrigins(self, tvs),
    callback: (config) => {
      const new_tvs = structuredClone(tvs);
      Object.assign(new_tvs, config);
      new_tvs.continuousCnv = true;
      self.dom.tip.hide();
      self.opts.callback(new_tvs);
    }
  };
  renderCnvConfig(arg);
}
function get_pill_label(tvs, self) {
  const txt = tvs.cnvWT ? "Wildtype" : "Altered";
  const originLabel = getOriginLabel(tvs.origins, self && getTvsByOrigin(self, tvs));
  return { txt: originLabel ? escapeHtml(`${txt} (${originLabel})`) : txt };
}
export {
  handler2 as handler
};
//# sourceMappingURL=tvs.dtcnv.continuous-K7U3PT45.js.map
