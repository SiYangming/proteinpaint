import {
  __glob
} from "./chunk-HS5PO5ZQ.js";

// import("../plots/**/*.js") in plots/importPlot.js
var globImport_plots_js = __glob({
  "../plots/controls.btns.js": () => import("./controls.btns-VJMIUVJA.js"),
  "../plots/controls.config.js": () => import("./controls.config-OL3UE5ED.js"),
  "../plots/controls.js": () => import("./controls-QMS2I6CW.js"),
  "../plots/dictionary.js": () => import("./dictionary-RAYYBCED.js"),
  "../plots/gb/test/genomeBrowser.spec.js": () => import("./genomeBrowser.spec-36GMHH5J.js"),
  "../plots/geneExpression.js": () => import("./geneExpression-25MC2SXV.js"),
  "../plots/geneORA.js": () => import("./geneORA-JOT6CAYM.js"),
  "../plots/geneset.js": () => import("./geneset-ZKMAPCBY.js"),
  "../plots/hierCluster.js": () => import("./hierCluster-7NFESUDI.js"),
  "../plots/importPlot.js": () => import("./importPlot-3SQBFPQJ.js"),
  "../plots/matrix.js": () => import("./matrix-5M2KDBIE.js"),
  "../plots/matrix/hierCluster.config.js": () => import("./hierCluster.config-C2BZOKXE.js"),
  "../plots/matrix/hierCluster.interactivity.js": () => import("./hierCluster.interactivity-SSX6AETA.js"),
  "../plots/matrix/hierCluster.js": () => import("./hierCluster-F3DDAFY6.js"),
  "../plots/matrix/hierCluster.renderers.js": () => import("./hierCluster.renderers-JNJWI7QE.js"),
  "../plots/matrix/matrix.cells.js": () => import("./matrix.cells-YYN4INRC.js"),
  "../plots/matrix/matrix.cluster.js": () => import("./matrix.cluster-YTJLIHMG.js"),
  "../plots/matrix/matrix.config.js": () => import("./matrix.config-XZF7K6MT.js"),
  "../plots/matrix/matrix.data.js": () => import("./matrix.data-QBXH6TBI.js"),
  "../plots/matrix/matrix.dom.js": () => import("./matrix.dom-KTI2ZBHI.js"),
  "../plots/matrix/matrix.groups.js": () => import("./matrix.groups-BD3OCVQQ.js"),
  "../plots/matrix/matrix.interactivity.js": () => import("./matrix.interactivity-UNEC27XE.js"),
  "../plots/matrix/matrix.js": () => import("./matrix-JXQD7B57.js"),
  "../plots/matrix/matrix.layout.js": () => import("./matrix.layout-I3L3SPCN.js"),
  "../plots/matrix/matrix.legend.js": () => import("./matrix.legend-MRDFCF4G.js"),
  "../plots/matrix/matrix.renderers.js": () => import("./matrix.renderers-VRJ5JL72.js"),
  "../plots/matrix/matrix.serieses.js": () => import("./matrix.serieses-WL2WJMHV.js"),
  "../plots/matrix/matrix.sort.js": () => import("./matrix.sort-4MDTVM62.js"),
  "../plots/matrix/matrix.sorterUi.js": () => import("./matrix.sorterUi-4KBKOCGD.js"),
  "../plots/matrix/test/hierCluster.integration.spec.js": () => import("./hierCluster.integration.spec-5WAA7SOC.js"),
  "../plots/matrix/test/matrix.integration.spec.js": () => import("./matrix.integration.spec-D4OPAO76.js"),
  "../plots/matrix/test/matrix.sampleMapping.unit.spec.js": () => import("./matrix.sampleMapping.unit.spec-TWJYTFBQ.js"),
  "../plots/matrix/test/matrix.sort.unit.spec.js": () => import("./matrix.sort.unit.spec-35ENMZJR.js"),
  "../plots/matrix/test/matrix.sorterUi.unit.spec.js": () => import("./matrix.sorterUi.unit.spec-ELHPXNVL.js"),
  "../plots/matrix/test/matrix.unit.spec.js": () => import("./matrix.unit.spec-6RTEWD6F.js"),
  "../plots/matrix/test/oncomatrix.spec.js": () => import("./oncomatrix.spec-X7VO6GDS.js"),
  "../plots/plot.brainImaging.js": () => import("./plot.brainImaging-K23POC7Y.js"),
  "../plots/plot.disco.js": () => import("./plot.disco-GS2YZUJ7.js"),
  "../plots/plot.ssgq.js": () => import("./plot.ssgq-22WT4OR5.js"),
  "../plots/singleCellPlot.js": () => import("./singleCellPlot-VDTP7CO7.js"),
  "../plots/stattable.js": () => import("./stattable-3B2KD3Z5.js"),
  "../plots/survival/test/survival.integration.spec.js": () => import("./survival.integration.spec-A4PCIRRY.js"),
  "../plots/table.js": () => import("./table-IVQJ4YTF.js"),
  "../plots/test/expclust.gdc.spec.js": () => import("./expclust.gdc.spec-2ZVX3FGY.js"),
  "../plots/test/summary.integration.spec.js": () => import("./summary.integration.spec-6I4RBM7J.js"),
  "../plots/volcano/test/testData.js": () => import("./testData-DRM5HWQB.js")
});

// plots/importPlot.js
async function importPlot(chartType, notFoundMessage = "") {
  switch (chartType) {
    case "aggMatrixInput":
      return await import("./AggMatrixInput-OK57T5VQ.js");
    case "aggregateMatrix":
      return await import("./AggregateMatrix-ZB4ZCOWB.js");
    case "animatedBubbleChart":
      return await import("./animatedBubbleChart-FP4ULHO3.js");
    case "brainImaging":
      return await import("./brainImaging-LM4STL7G.js");
    case "brainRegions":
      return await import("./brainRegions-TM2LVBUU.js");
    case "barchart":
      return await import("./barchart-IAIR3WPT.js");
    case "boxplot":
      return await import("./BoxPlot-WLDT54QK.js");
    case "bubbleHeatmap":
      return await import("./bubbleHeatmap-PEJXQX6Y.js");
    case "cellTypeBubbleHeatmap":
      return await import("./cellTypeBubbleHeatmap-MWFFDX35.js");
    case "correlationVolcano":
      return await import("./CorrelationVolcano-AS45S2T4.js");
    case "cuminc":
      return await import("./Cuminc-OPNVHC67.js");
    case "dataDownload":
      return await import("./dataDownload-MFRSGN3I.js");
    case "DEinput":
      return await import("./DEinput-A2HASIGS.js");
    case "dictionary":
      return await import("./dictionary-RAYYBCED.js");
    case "differentialAnalysis":
      return await import("./DifferentialAnalysis-H3QOQFPV.js");
    case "Disco":
      return await import("./Disco-NAFAFJCU.js");
    case "methylationLinks":
      return await import("./MethylationLinks-FOUMAQPK.js");
    case "methylationStarburst":
      return await import("./MethylationStarburst-MWA6XE4S.js");
    case "dmr":
      return await import("./DmrPlot-GIVYLBUJ.js");
    case "facet":
      return await import("./facet-D4MUIEZQ.js");
    case "GeneExpInput":
      return await import("./GeneExpInput-MYMH346R.js");
    case "geneRanking":
      return await import("./geneRanking-QSOMABHL.js");
    case "genomeBrowser":
      return await import("./GB-KWJRM47C.js");
    case "geomap":
      return await import("./Geomap-VLDMMPK6.js");
    case "grin2":
      return await import("./grin2-IEEWHOI2.js");
    case "gsea":
      return await import("./GSEA-2POHMHI7.js");
    case "imagePlot":
      return await import("./imagePlot-Q3ZZL3NN.js");
    case "lrChord":
      return await import("./LRChord-2UQOCWFI.js");
    case "numericDictTermCluster":
      return await import("./numericDictTermCluster-EBDOORJV.js");
    case "profileBarchart2":
      return await import("./barchart2-SCMOYOQM.js");
    case "profileForms":
      return await import("./profileForms-URJJS2TC.js");
    case "profileForms3":
      return await import("./form3-WCTQDLJR.js");
    case "profilePlot":
      return await import("./profilePlot-YQYPQALX.js");
    case "profilePolar2":
      return await import("./polar2-XVTMDEQL.js");
    case "profileRadar2":
      return await import("./radar2-JMIKJMNS.js");
    case "profileRadarFacility2":
      return await import("./radarFacility2-DZPGPDGF.js");
    case "proteinView":
      return await import("./proteinView-6STNI7MS.js");
    case "proteomeAbundance":
      return await import("./proteomeAbundance-NH3Y4YC7.js");
    case "proteomeCohortCompare":
      return await import("./proteomeCohortCompare-YNWGT3US.js");
    case "ProteomeInput":
      return await import("./ProteomeInput-TI2Y6ZQD.js");
    case "regression":
      return await import("./Regression-ZIX2HGPM.js");
    case "report":
      return await import("./report-73ZGJ7OX.js");
    case "runChart2":
    //See frequencyChart
    case "frequencyChart":
      return await import("./RunChart2-JQUNLI4K.js");
    case "sampleView":
      return await import("./sampleView-A2TFMOZL.js");
    case "sampleScatter":
      return await import("./scatter-J3Q2PTYG.js");
    case "sc":
      return await import("./SC-XWKVKDAL.js");
    case "studyCatalog":
      return await import("./studyCatalog-EBC24T5C.js");
    case "cohortSunburst":
      return await import("./cohortSunburst-UUK7OWDR.js");
    case "summarizeCnvGeneexp":
      return await import("./summarizeCnvGeneexp-MAWS7456.js");
    case "summarizeGeneexpSurvival":
      return await import("./summarizeGeneexpSurvival-IAIJUWF4.js");
    case "summarizeMutationDiagnosis":
      return await import("./summarizeMutationDiagnosis-KEGIH3GS.js");
    case "summarizeMutationSurvival":
      return await import("./summarizeMutationSurvival-M2XBYITC.js");
    case "summarizeMutationCnv":
      return await import("./summarizeMutationCnv-B3DM65GM.js");
    case "summaryInput":
      return await import("./summaryInput-PBK7Z6PW.js");
    case "summary":
      return await import("./summary-55RGVOM4.js");
    case "sunburst":
      return await import("./sunburst-M5GJQVJM.js");
    case "swimmer":
      return await import("./swimmer-SUI3DSNP.js");
    case "chemicalSensitivity":
      return await import("./chemicalSensitivity-EHKABK7T.js");
    case "survival":
      return await import("./survival-WXX55HT6.js");
    case "table":
      return await import("./table-IVQJ4YTF.js");
    case "violin":
      return await import("./Violin-5CFTR2HZ.js");
    case "volcano":
      return await import("./Volcano-B3MN23TF.js");
    case "wsi":
      return await import("./Wsi-MJEQDSDO.js");
    default:
      if (notFoundMessage) throw notFoundMessage;
      return await globImport_plots_js(`../plots/${chartType}.js`);
  }
}

export {
  importPlot
};
//# sourceMappingURL=chunk-FTRQE7MV.js.map
