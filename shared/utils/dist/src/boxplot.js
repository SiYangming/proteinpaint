function boxplot_getvalue(lst, removeOutliers = false) {
  const l = lst.length;
  if (l < 5) return { out: lst };
  const isN = typeof lst[0] === "number";
  const valueOf = isN ? (item) => item : (item) => item.value;
  const p50 = valueOf(lst[Math.floor(l / 2)]);
  const p25 = valueOf(lst[Math.floor(l / 4)]);
  const p75 = valueOf(lst[Math.floor(l * 3 / 4)]);
  const p05 = valueOf(lst[Math.floor(l * 0.05)]);
  const p95 = valueOf(lst[Math.floor(l * 0.95)]);
  const iqr = p75 - p25;
  let w1, w2;
  if (iqr === 0) {
    w1 = p25;
    w2 = p25;
  } else {
    const i = lst.findIndex((item) => valueOf(item) > p25 - iqr * 1.5);
    w1 = valueOf(lst[i === -1 ? 0 : i]);
    const j = lst.findIndex((item) => valueOf(item) > p75 + iqr * 1.5);
    w2 = valueOf(lst[j === -1 ? l - 1 : j - 1]);
  }
  const out = removeOutliers ? [] : lst.filter((item) => valueOf(item) < p25 - iqr * 1.5 || valueOf(item) > p75 + iqr * 1.5);
  return { w1, w2, p05, p25, p50, p75, p95, iqr, out };
}
export {
  boxplot_getvalue
};
//# sourceMappingURL=boxplot.js.map
