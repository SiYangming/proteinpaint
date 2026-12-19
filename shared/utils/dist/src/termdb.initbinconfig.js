function initBinConfig(data, opts = {}) {
  if (!data.length)
    return { mode: "discrete", type: "regular-bin", startinclusive: true, bin_size: null, first_bin: { stop: null } };
  if (data.find((d) => !Number.isFinite(d))) throw new Error("non-numeric values found");
  let binConfig;
  const s = new Set(data);
  if (s.size === 1) {
    const value = [...s][0];
    binConfig = {
      type: "custom-bin",
      lst: [
        { stop: value, stopinclusive: false, startunbounded: true, label: "<" + value },
        { start: value, stop: value, startinclusive: true, stopinclusive: true, label: "=" + value },
        { start: value, startinclusive: false, stopunbounded: true, label: ">" + value }
      ]
    };
  } else {
    data.sort((a, b) => a - b);
    const l = data.length;
    const min = data[0];
    const max = data[l - 1];
    const p5idx = Math.ceil(l * 0.05) - 1;
    const p98idx = Math.ceil(l * 0.98) - 1;
    const p5 = data[p5idx];
    const p98 = data[p98idx];
    const binSize = p98 != p5 ? (p98 - p5) / 8 : (max - min) / 8;
    const firstBinStop = Math.max(min + binSize, p5);
    const [binSize_rnd, firstBinStop_rnd, lastBinStart_rnd, rounding] = roundBinVals(binSize, firstBinStop, max, min);
    binConfig = {
      type: "regular-bin",
      startinclusive: true,
      bin_size: binSize_rnd,
      first_bin: { stop: firstBinStop_rnd }
    };
    if (lastBinStart_rnd) binConfig.last_bin = { start: lastBinStart_rnd };
    if (rounding) binConfig.rounding = rounding;
  }
  if ("format" in opts) {
    if (opts.format === "string") {
      return JSON.stringify(binConfig);
    } else {
      throw "options are not in the correct format";
    }
  } else {
    return binConfig;
  }
}
function roundBinVals(binSize, firstBinStop, max, min) {
  let binSize_rnd, firstBinStop_rnd, lastBinStart_rnd, rounding;
  const log = Math.floor(Math.log10(binSize));
  if (binSize >= 0.1 && binSize <= 2) {
    binSize_rnd = Math.round(binSize / (1 * 10 ** log)) * (1 * 10 ** log);
    firstBinStop_rnd = Math.round(firstBinStop / (1 * 10 ** log)) * (1 * 10 ** log);
  } else {
    binSize_rnd = Math.round(binSize / (5 * 10 ** log)) * (5 * 10 ** log);
    firstBinStop_rnd = Math.round(firstBinStop / (5 * 10 ** log)) * (5 * 10 ** log);
    if (binSize_rnd === 0) binSize_rnd = 1 * 10 ** log;
    if (firstBinStop_rnd === 0) firstBinStop_rnd = 1 * 10 ** log;
    if (binSize_rnd === 5 * 10 ** log && firstBinStop_rnd === 1 * 10 ** log) firstBinStop_rnd = 5 * 10 ** log;
  }
  if (firstBinStop_rnd < min) firstBinStop_rnd = firstBinStop_rnd * 2;
  const eighthBinStop_rnd = firstBinStop_rnd + binSize_rnd * 7;
  if (max > eighthBinStop_rnd) {
    lastBinStart_rnd = firstBinStop_rnd + binSize_rnd * 6;
  }
  if (binSize < 1) {
    const digits = Math.abs(log);
    binSize_rnd = Number(binSize_rnd.toFixed(digits));
    firstBinStop_rnd = Number(firstBinStop_rnd.toFixed(digits));
    if (lastBinStart_rnd) lastBinStart_rnd = Number(lastBinStart_rnd.toFixed(digits));
    rounding = "." + digits + "f";
  }
  if (Object.is(firstBinStop_rnd, -0)) firstBinStop_rnd = 0;
  return [binSize_rnd, firstBinStop_rnd, lastBinStart_rnd, rounding];
}
export {
  initBinConfig as default
};
//# sourceMappingURL=termdb.initbinconfig.js.map
