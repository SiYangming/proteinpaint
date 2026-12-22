import "./chunk-HS5PO5ZQ.js";

// plots/plot.brainImaging.js
async function plot_brainImaging_default(termdbConfig, dslabel, queryKey, sample, holder, genomeObj, _overrides = {}) {
  const overrides = computeOverrides(_overrides);
  const loadingDiv = holder.append("div").style("margin", "20px").text("Loading...");
  try {
    if (typeof termdbConfig?.queries?.NIdata != "object") throw "termdbConfig.queries.NIdata{} not object";
    const q = termdbConfig.queries.NIdata.references[queryKey];
    if (!q) throw "invalid queryKey";
    if (typeof sample != "object") throw "sample{} not object";
    if (typeof genomeObj != "object") throw "genomeObj{} not object";
    const brainImaging_arg = {
      sampleName: sample.sample_id,
      genome: genomeObj,
      queryKey
    };
    const opts = {
      holder,
      state: {
        genome: genomeObj.name,
        dslabel,
        plots: [
          {
            chartType: "brainImaging",
            selectedSampleFileNames: [sample.sample_id + ".nii"],
            queryKey,
            overrides
          }
        ]
      }
    };
    const plot = await import("./plot.app-UZ4WRRCK.js");
    const plotAppApi = await plot.appInit(opts);
    loadingDiv.remove();
  } catch (e) {
    loadingDiv.text("Error: " + (e.message || e));
  }
}
function computeOverrides(o) {
  const overrides = structuredClone(o);
  if (!overrides.brainImaging) overrides.brainImaging = {};
  if (!overrides.downloadImgName) {
    overrides.downloadImgName = "brainImaging";
  }
  return overrides;
}
export {
  plot_brainImaging_default as default
};
//# sourceMappingURL=plot.brainImaging-K23POC7Y.js.map
