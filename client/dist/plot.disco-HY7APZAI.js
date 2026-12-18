import {
  dofetch3
} from "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import {
  dt2label
} from "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/plot.disco.js
async function plot_disco_default(termdbConfig, dslabel, sample, holder, genomeObj, _overrides = {}, showError = true) {
  const loadingDiv = holder.append("div").style("margin", "20px").text("Loading...");
  try {
    const data = await getSingleSampleMutation(termdbConfig, dslabel, sample, genomeObj);
    await renderDisco(termdbConfig, dslabel, sample, data, holder, genomeObj, _overrides);
    loadingDiv.remove();
    return true;
  } catch (e) {
    if (showError) loadingDiv.text("Error: " + (e.message || e));
    else loadingDiv.remove();
    return false;
  }
}
async function getSingleSampleMutation(termdbConfig, dslabel, sample, genomeObj) {
  if (typeof termdbConfig?.queries?.singleSampleMutation != "object")
    throw "termdbConfig.queries.singleSampleMutation{} not object";
  if (typeof sample != "object") throw "sample{} not object";
  if (typeof genomeObj != "object") throw "genomeObj{} not object";
  const body = {
    genome: genomeObj.name,
    dslabel,
    sample: sample[termdbConfig.queries.singleSampleMutation.sample_id_key]
  };
  const data = await dofetch3("termdb/singleSampleMutation", { body });
  if (data.error) throw data.error;
  if (!Array.isArray(data.mlst)) throw "data.mlst is not array";
  return data;
}
async function renderDisco(termdbConfig, dslabel, sample, _data, holder, genomeObj, _overrides = {}) {
  const data = structuredClone(_data);
  if (data.dt2total?.length) {
    for (const o of data.dt2total) {
      holder.append("div").attr("data-testid", "sjpp-disco-maxReached-" + dt2label[o.dt]).style("margin", "20px 20px 0px 40px").text(`(Displaying ${data.mlst.filter((i) => i.dt == o.dt).length} out of total ${o.total} ${dt2label[o.dt]})`);
    }
  }
  const mlst = data.mlst;
  for (const i of mlst) i.position = i.pos;
  const disco_arg = {
    sampleName: sample[termdbConfig.queries.singleSampleMutation.sample_id_key],
    data: mlst,
    genome: genomeObj
  };
  const eventImages = termdbConfig.queries.svfusion?.eventImages;
  if (eventImages) disco_arg.eventImages = { label: eventImages.label };
  if (data.alternativeDataByDt) {
    disco_arg.alternativeDataByDt = data.alternativeDataByDt;
  }
  if (termdbConfig.queries.singleSampleMutation.sampleTrack) disco_arg.sampleTrack = true;
  if (termdbConfig.queries.singleSampleMutation.discoPlot?.skipChrM) {
    disco_arg.chromosomes = {};
    for (const k in genomeObj.majorchr) {
      if (k.toLowerCase() == "chrm") continue;
      disco_arg.chromosomes[k] = genomeObj.majorchr[k];
    }
  }
  const opts = {
    holder,
    state: {
      genome: genomeObj.name,
      dslabel,
      args: disco_arg,
      plots: [
        {
          chartType: "Disco",
          subfolder: "disco",
          extension: "ts",
          overrides: computeOverrides(_overrides, termdbConfig, genomeObj, sample)
        }
      ]
    }
  };
  const plot = await import("./plot.app-NG3GNTQY.js");
  return await plot.appInit(opts);
}
function computeOverrides(o, termdbConfig, genomeObj, sample) {
  const overrides = structuredClone(o);
  if (!overrides.Disco) overrides.Disco = {};
  if (genomeObj.geneset) {
    overrides.Disco.showPrioritizeGeneLabelsByGeneSets = true;
    overrides.Disco.prioritizeGeneLabelsByGeneSets = termdbConfig.queries.singleSampleMutation.discoPlot?.prioritizeGeneLabelsByGeneSets;
  }
  if (!overrides.downloadImgName) {
    overrides.downloadImgName = sample[termdbConfig.queries.singleSampleMutation.sample_id_key] + " Disco";
  }
  return overrides;
}
export {
  plot_disco_default as default,
  getSingleSampleMutation,
  renderDisco
};
//# sourceMappingURL=plot.disco-HY7APZAI.js.map
