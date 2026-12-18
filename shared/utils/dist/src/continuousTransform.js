function getContinuousValueTransform(q) {
  if (q?.mode != "continuous") return;
  if (q.transform == "log10p1") return { forward: (v) => Math.log10(v + 1), inverse: (v) => 10 ** v - 1 };
  if (q.transform) throw `unknown tw.q.transform='${q.transform}'`;
  const scale = Number(q.scale);
  if (q.scale && scale != 1) {
    if (!Number.isFinite(scale)) throw `invalid tw.q.scale='${q.scale}'`;
    return { forward: (v) => v / scale, inverse: (v) => v * scale };
  }
}
function getTransformedName(q, name) {
  if (q?.mode == "continuous" && q.transform == "log10p1") return `log10(${name}+1)`;
  return name;
}
function getStoredValueRange(q, start, stop) {
  const transform = getContinuousValueTransform(q);
  if (!transform) return { start, stop };
  const a = transform.inverse(start), b = transform.inverse(stop);
  const lo = Math.min(a, b), hi = Math.max(a, b);
  return { start: lo - getMargin(lo), stop: hi + getMargin(hi) };
}
function getMargin(v) {
  return Math.max(1, Math.abs(v)) * 1e-9;
}
export {
  getContinuousValueTransform,
  getStoredValueRange,
  getTransformedName
};
//# sourceMappingURL=continuousTransform.js.map
