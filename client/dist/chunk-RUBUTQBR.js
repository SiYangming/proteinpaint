import {
  findVolcanoHandler,
  getSampleNum
} from "./chunk-DG5GNQSU.js";
import {
  sampleLimitAlert
} from "./chunk-QCLZ5DUA.js";
import {
  roundValue
} from "./chunk-TLT4YIG3.js";

// plots/volcano/settings/defaults.ts
function getDefaultVolcanoSettings(overrides = {}, opts) {
  const defaults = {
    defaultSignColor: "red",
    defaultNonSignColor: "black",
    defaultHighlightColor: "#ffa200",
    // orange-yellow
    foldChangeCutoff: 0.3,
    height: 400,
    pValue: roundValue(-Math.log10(0.05), 2),
    pValueType: "adjusted",
    showPValueTable: false,
    width: 400,
    maxInteractiveDots: 5e3,
    maxTooltipGenes: 5
  };
  findVolcanoHandler(opts.termType)?.addDefaultSettings?.(defaults, opts);
  return Object.assign(defaults, overrides);
}
function validateVolcanoSettings(config, opts) {
  const handler = findVolcanoHandler(config.termType);
  if (!handler?.comparesGroups) return;
  if (!config.settings.volcano) return;
  const settings = config.settings.volcano;
  const sampleNum = getSampleNum(opts);
  const limitAlert = sampleLimitAlert(sampleNum);
  if (limitAlert) throw new Error(limitAlert);
  handler.validateSettings?.(settings, opts);
}

export {
  getDefaultVolcanoSettings,
  validateVolcanoSettings
};
//# sourceMappingURL=chunk-RUBUTQBR.js.map
