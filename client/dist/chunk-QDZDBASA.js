import {
  __glob
} from "./chunk-HS5PO5ZQ.js";

// import("../plots/**/*.js") in plots/importPlot.js
var globImport_plots_js = __glob({
  "../plots/controls.btns.js": () => import("./controls.btns-VJMIUVJA.js"),
  "../plots/controls.config.js": () => import("./controls.config-SYAABAGB.js"),
  "../plots/controls.js": () => import("./controls-CPLSQIZB.js"),
  "../plots/dictionary.js": () => import("./dictionary-A74Z3IG2.js"),
  "../plots/gb/test/genomeBrowser.spec.js": () => import("./genomeBrowser.spec-74UCDQWP.js"),
  "../plots/geneExpression.js": () => import("./geneExpression-QISSVYBC.js"),
  "../plots/geneORA.js": () => import("./geneORA-XJCIUUPS.js"),
  "../plots/geneset.js": () => import("./geneset-AJ62UM5B.js"),
  "../plots/hierCluster.js": () => import("./hierCluster-OQ5QWPTB.js"),
  "../plots/importPlot.js": () => import("./importPlot-G4HOUZEC.js"),
  "../plots/matrix.js": () => import("./matrix-MUCDQKQQ.js"),
  "../plots/matrix/hierCluster.config.js": () => import("./hierCluster.config-SCHNCYA6.js"),
  "../plots/matrix/hierCluster.interactivity.js": () => import("./hierCluster.interactivity-Q44RMNRR.js"),
  "../plots/matrix/hierCluster.js": () => import("./hierCluster-C5H7ZLAU.js"),
  "../plots/matrix/hierCluster.renderers.js": () => import("./hierCluster.renderers-GIEMNA72.js"),
  "../plots/matrix/matrix.cells.js": () => import("./matrix.cells-3KZGHOCV.js"),
  "../plots/matrix/matrix.cluster.js": () => import("./matrix.cluster-RH4BOM5F.js"),
  "../plots/matrix/matrix.config.js": () => import("./matrix.config-D6D5DXDV.js"),
  "../plots/matrix/matrix.data.js": () => import("./matrix.data-GUIPWVZG.js"),
  "../plots/matrix/matrix.dom.js": () => import("./matrix.dom-XDJ4EOJ6.js"),
  "../plots/matrix/matrix.groups.js": () => import("./matrix.groups-U7A76IZN.js"),
  "../plots/matrix/matrix.interactivity.js": () => import("./matrix.interactivity-NY44433S.js"),
  "../plots/matrix/matrix.js": () => import("./matrix-WTAFVNJM.js"),
  "../plots/matrix/matrix.layout.js": () => import("./matrix.layout-IHEQLPBV.js"),
  "../plots/matrix/matrix.legend.js": () => import("./matrix.legend-LHTJ5OOJ.js"),
  "../plots/matrix/matrix.renderers.js": () => import("./matrix.renderers-OV4FJ2IY.js"),
  "../plots/matrix/matrix.serieses.js": () => import("./matrix.serieses-WNXFVL5T.js"),
  "../plots/matrix/matrix.sort.js": () => import("./matrix.sort-DWSRZ5CR.js"),
  "../plots/matrix/matrix.sorterUi.js": () => import("./matrix.sorterUi-4GY66ZWL.js"),
  "../plots/matrix/test/hierCluster.integration.spec.js": () => import("./hierCluster.integration.spec-2CNILPQM.js"),
  "../plots/matrix/test/matrix.integration.spec.js": () => import("./matrix.integration.spec-4UTIZKQ6.js"),
  "../plots/matrix/test/matrix.sampleMapping.unit.spec.js": () => import("./matrix.sampleMapping.unit.spec-SV33ZUTY.js"),
  "../plots/matrix/test/matrix.sort.unit.spec.js": () => import("./matrix.sort.unit.spec-6EX5CJU5.js"),
  "../plots/matrix/test/matrix.sorterUi.unit.spec.js": () => import("./matrix.sorterUi.unit.spec-XV3BBE55.js"),
  "../plots/matrix/test/matrix.unit.spec.js": () => import("./matrix.unit.spec-DWNNPO6O.js"),
  "../plots/matrix/test/oncomatrix.spec.js": () => import("./oncomatrix.spec-OHLVVIYB.js"),
  "../plots/plot.brainImaging.js": () => import("./plot.brainImaging-3OO44ZD4.js"),
  "../plots/plot.disco.js": () => import("./plot.disco-HY7APZAI.js"),
  "../plots/plot.ssgq.js": () => import("./plot.ssgq-KPYVS54F.js"),
  "../plots/singleCellPlot.js": () => import("./singleCellPlot-LXHJBJP6.js"),
  "../plots/stattable.js": () => import("./stattable-V42BJZGX.js"),
  "../plots/survival/test/survival.integration.spec.js": () => import("./survival.integration.spec-JXCUS7RZ.js"),
  "../plots/table.js": () => import("./table-K5OPA3TR.js"),
  "../plots/test/expclust.gdc.spec.js": () => import("./expclust.gdc.spec-6IQ7MGZ4.js"),
  "../plots/test/summary.integration.spec.js": () => import("./summary.integration.spec-XK4JJTDM.js"),
  "../plots/volcano/test/testData.js": () => import("./testData-DRM5HWQB.js")
});

// plots/importPlot.js
async function importPlot(chartType, notFoundMessage = "") {
  switch (chartType) {
    case "aggMatrixInput":
      return await import("./AggMatrixInput-MZKCQUBE.js");
    case "aggregateMatrix":
      return await import("./AggregateMatrix-TTOB7AIJ.js");
    case "animatedBubbleChart":
      return await import("./animatedBubbleChart-5TTACFOZ.js");
    case "brainImaging":
      return await import("./brainImaging-ORWD2NDO.js");
    case "brainRegions":
      return await import("./brainRegions-JCR254YT.js");
    case "barchart":
      return await import("./barchart-SYC5ORGJ.js");
    case "boxplot":
      return await import("./BoxPlot-S3W2JWGN.js");
    case "bubbleHeatmap":
      return await import("./bubbleHeatmap-TEDST6XI.js");
    case "cellTypeBubbleHeatmap":
      return await import("./cellTypeBubbleHeatmap-M2CMK2VI.js");
    case "correlationVolcano":
      return await import("./CorrelationVolcano-LU5KIWB5.js");
    case "cuminc":
      return await import("./Cuminc-MSC3NNGC.js");
    case "dataDownload":
      return await import("./dataDownload-7HGKEIOD.js");
    case "DEinput":
      return await import("./DEinput-BYIOFMYK.js");
    case "dictionary":
      return await import("./dictionary-A74Z3IG2.js");
    case "differentialAnalysis":
      return await import("./DifferentialAnalysis-ZL2O3F2M.js");
    case "Disco":
      return await import("./Disco-Y7LPV3TM.js");
    case "methylationLinks":
      return await import("./MethylationLinks-JMCR655X.js");
    case "methylationStarburst":
      return await import("./MethylationStarburst-IW3ZR435.js");
    case "dmr":
      return await import("./DmrPlot-6QFVYE5D.js");
    case "facet":
      return await import("./facet-AWHM7LXR.js");
    case "GeneExpInput":
      return await import("./GeneExpInput-IMJHIO4W.js");
    case "geneRanking":
      return await import("./geneRanking-OZNAJDOL.js");
    case "genomeBrowser":
      return await import("./GB-JJZF2M4G.js");
    case "geomap":
      return await import("./Geomap-6YQZED4T.js");
    case "grin2":
      return await import("./grin2-J2DG7AVO.js");
    case "gsea":
      return await import("./GSEA-JR5BFHVZ.js");
    case "imagePlot":
      return await import("./imagePlot-FBR25CTT.js");
    case "lrChord":
      return await import("./LRChord-VE4DX27O.js");
    case "numericDictTermCluster":
      return await import("./numericDictTermCluster-LRQAXVHG.js");
    case "profileBarchart2":
      return await import("./barchart2-3LIEAYWV.js");
    case "profileForms":
      return await import("./profileForms-T3QJHODP.js");
    case "profileForms3":
      return await import("./form3-TC6WFPI2.js");
    case "profilePlot":
      return await import("./profilePlot-RZ5GCAJS.js");
    case "profilePolar2":
      return await import("./polar2-KVN63ERH.js");
    case "profileRadar2":
      return await import("./radar2-KWGVWK4J.js");
    case "profileRadarFacility2":
      return await import("./radarFacility2-RTRNUGKM.js");
    case "proteinView":
      return await import("./proteinView-ZZK4DZ4F.js");
    case "proteomeAbundance":
      return await import("./proteomeAbundance-NH3Y4YC7.js");
    case "proteomeCohortCompare":
      return await import("./proteomeCohortCompare-YILZLCGQ.js");
    case "ProteomeInput":
      return await import("./ProteomeInput-23TEUXDA.js");
    case "regression":
      return await import("./Regression-FBXPA256.js");
    case "report":
      return await import("./report-76X34NFV.js");
    case "runChart2":
    //See frequencyChart
    case "frequencyChart":
      return await import("./RunChart2-U4DQJMP3.js");
    case "sampleView":
      return await import("./sampleView-NILDNEXC.js");
    case "sampleScatter":
      return await import("./scatter-4YL4OGLU.js");
    case "sc":
      return await import("./SC-MG6H62KG.js");
    case "studyCatalog":
      return await import("./studyCatalog-ZNHEKZ2D.js");
    case "cohortSunburst":
      return await import("./cohortSunburst-ZUWJ43VN.js");
    case "summarizeCnvGeneexp":
      return await import("./summarizeCnvGeneexp-EXSXLAZA.js");
    case "summarizeGeneexpSurvival":
      return await import("./summarizeGeneexpSurvival-H2O7WJV6.js");
    case "summarizeMutationDiagnosis":
      return await import("./summarizeMutationDiagnosis-7OTBU7SR.js");
    case "summarizeMutationSurvival":
      return await import("./summarizeMutationSurvival-P7EAVJ5Z.js");
    case "summarizeMutationCnv":
      return await import("./summarizeMutationCnv-TKEV2QX7.js");
    case "summaryInput":
      return await import("./summaryInput-56N6VIXE.js");
    case "summary":
      return await import("./summary-ZXZJ2PPY.js");
    case "sunburst":
      return await import("./sunburst-PEURR24I.js");
    case "swimmer":
      return await import("./swimmer-YNHBCY2V.js");
    case "chemicalSensitivity":
      return await import("./chemicalSensitivity-22TRJSYO.js");
    case "survival":
      return await import("./survival-LX3CQDAB.js");
    case "table":
      return await import("./table-K5OPA3TR.js");
    case "violin":
      return await import("./Violin-4RSNHJCK.js");
    case "volcano":
      return await import("./Volcano-OVOURK4O.js");
    case "wsi":
      return await import("./Wsi-5MUTFAW4.js");
    default:
      if (notFoundMessage) throw notFoundMessage;
      return await globImport_plots_js(`../plots/${chartType}.js`);
  }
}

export {
  importPlot
};
//# sourceMappingURL=chunk-QDZDBASA.js.map
