const xAxisOffSet = 80;
const yAxisOffSet = 30;
function getCoordinate(val, min, max) {
  if (min != null && val < min) return min;
  if (max != null && val > max) return max;
  return val;
}
function isAnalyzedSample(sample) {
  return !sample.isRef && !sample.hidden?.category && !sample.hidden?.shape;
}
function calculatePadding(minScale, maxScale, min, max) {
  return minScale != null || maxScale != null ? 0 : (max - min) * 0.01;
}
export {
  calculatePadding,
  getCoordinate,
  isAnalyzedSample,
  xAxisOffSet,
  yAxisOffSet
};
//# sourceMappingURL=scatter.js.map
