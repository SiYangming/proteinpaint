import {
  getPlotConfig
} from "./chunk-IQMEEWOD.js";
import {
  fillTermWrapper
} from "./chunk-WUBUTTA3.js";
import {
  dictionaryNumericTypes,
  numericTypes
} from "./chunk-X342RRJA.js";
import {
  copyMerge
} from "./chunk-ASEZQPPW.js";

// plots/matrix/hierCluster.config.js
async function getPlotConfig2(opts = {}, app) {
  opts.chartType = "hierCluster";
  if (dictionaryNumericTypes.has(opts.dataType) || opts.dataType == "numericDictTerm") {
    const grp = opts.termgroups?.find((g) => g.type == "hierCluster");
    for (const tw of grp?.lst || []) tw.q = { ...tw.q, mode: "continuous" };
  }
  const config = await getPlotConfig(opts, app);
  delete config.genes;
  if (config.dataType == "numericDictTerm") {
    const lst = config.termgroups?.find((g) => g.type == "hierCluster")?.lst;
    config.dataType = lst?.[0]?.term?.type || "float";
  }
  config.settings.hierCluster = {
    /* type of data used for clustering
    exciting todo: (to introduce new dt values)
    - gene dependency
    - numeric dic term
    - non-gene genomic stuff that resolves into numeric quantities (cpg meth)
    - metabolite
    */
    dataType: config.dataType,
    // adjust the default group name based on automatically detected term types
    // Done in matrix.cells.js: setHierClusterCellProps
    // termGroupName: 'Expression',
    clusterSamples: true,
    clusterRows: true,
    clusterMethod: "average",
    // complete
    distanceMethod: "euclidean",
    zScoreCap: 5,
    zScoreTransformation: true,
    xDendrogramHeight: 100,
    yDendrogramHeight: 200,
    colorScale: "blueWhiteRed"
  };
  const overrides = app.vocabApi.termdbConfig.hierCluster || {};
  const numericDictTermClusterOverrides = dictionaryNumericTypes.has(config.dataType) && app.vocabApi.termdbConfig.numericDictTermCluster ? app.vocabApi.termdbConfig.numericDictTermCluster : {};
  copyMerge(
    config.settings.hierCluster,
    overrides.settings,
    opts.settings?.hierCluster || {},
    numericDictTermClusterOverrides.settings
  );
  {
    const c = config.settings.hierCluster.colorScale;
    if (!c) throw "colorScale missing";
  }
  config.settings.matrix.collabelpos = "top";
  const termGroupName = config.settings.hierCluster.termGroupName;
  const hcTermGroup = config.termgroups.find((g) => g.type == "hierCluster" || g.name == termGroupName) || {
    name: termGroupName
  };
  hcTermGroup.type = "hierCluster";
  if (!hcTermGroup.lst?.length) {
    if (!Array.isArray(opts.terms)) throw "opts.terms[] not array (may show geneset edit ui)";
    const promises = [];
    for (const i of opts.terms) {
      const tw = i.term ? i : { term: i };
      if (!tw.term.type) {
        if (config.dataType && numericTypes.has(config.dataType)) {
          tw.term.type = config.dataType;
        } else {
          throw `term type missing and cannot be assigned by dataType '${config.dataType}'`;
        }
      } else if (!numericTypes.has(tw.term.type)) {
        throw "term type is not numeric";
      } else if (config.dataType && !canTermBeInHierGrp(config.dataType, tw.term.type)) {
        throw `cannot have term type ${tw.term.type} in ${config.dataType} term group`;
      }
      if (dictionaryNumericTypes.has(tw.term.type)) tw.q = { ...tw.q, mode: "continuous" };
      promises.push(fillTermWrapper(tw, app.vocabApi));
    }
    hcTermGroup.lst = await Promise.all(promises);
    if (config.termgroups.indexOf(hcTermGroup) == -1) config.termgroups.unshift(hcTermGroup);
  }
  config.settings.matrix.maxSample = 1e5;
  return config;
}
function canTermBeInHierGrp(grpType, twType) {
  if (dictionaryNumericTypes.has(grpType) && dictionaryNumericTypes.has(twType)) return true;
  return twType == grpType;
}

export {
  getPlotConfig2 as getPlotConfig
};
//# sourceMappingURL=chunk-3BDXZ7KU.js.map
