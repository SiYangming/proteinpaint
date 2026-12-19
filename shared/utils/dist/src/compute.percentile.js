function computePercentile(values, percentile, sorted = false) {
  if (!sorted) values.sort((a, b) => a - b);
  const index = Math.abs(percentile / 100 * values.length - 1);
  const value = Number.isInteger(index) ? (values[index] + values[index + 1]) / 2 : values[Math.ceil(index)];
  return value;
}
export {
  computePercentile as default
};
//# sourceMappingURL=compute.percentile.js.map
