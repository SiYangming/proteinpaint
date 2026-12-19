const maxSampleCutoff = 4e3;
const maxDESampleCutoff = 1e3;
function sampleLimitAlert(total, noun = "samples", limit = maxSampleCutoff) {
  return total > limit ? `${total} ${noun} selected exceeds the limit of ${limit} per run. Please narrow the cohort.` : "";
}
export {
  maxDESampleCutoff,
  maxSampleCutoff,
  sampleLimitAlert
};
//# sourceMappingURL=daSampleLimits.js.map
