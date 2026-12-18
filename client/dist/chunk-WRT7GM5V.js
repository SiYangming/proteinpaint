import {
  __glob
} from "./chunk-HS5PO5ZQ.js";

// import("../plots/**/*.js") in plots/importPlot.js
var globImport_plots_js = __glob({
  "../plots/controls.btns.js": () => import("./controls.btns-VJMIUVJA.js"),
  "../plots/controls.config.js": () => import("./controls.config-QRSY5YXQ.js"),
  "../plots/controls.js": () => import("./controls-NV4UJSRW.js"),
  "../plots/dictionary.js": () => import("./dictionary-XT5BUPTQ.js"),
  "../plots/gb/test/genomeBrowser.spec.js": () => import("./genomeBrowser.spec-LWXJ3MSD.js"),
  "../plots/geneExpression.js": () => import("./geneExpression-25MC2SXV.js"),
  "../plots/geneORA.js": () => import("./geneORA-VDM6O32V.js"),
  "../plots/geneset.js": () => import("./geneset-KRWWXWWD.js"),
  "../plots/hierCluster.js": () => import("./hierCluster-2A4MQSPN.js"),
  "../plots/importPlot.js": () => import("./importPlot-F7QBNKOY.js"),
  "../plots/matrix.js": () => import("./matrix-GR3EQRLU.js"),
  "../plots/matrix/hierCluster.config.js": () => import("./hierCluster.config-PPIFOLFH.js"),
  "../plots/matrix/hierCluster.interactivity.js": () => import("./hierCluster.interactivity-N3RMB2N4.js"),
  "../plots/matrix/hierCluster.js": () => import("./hierCluster-MTBHDB35.js"),
  "../plots/matrix/hierCluster.renderers.js": () => import("./hierCluster.renderers-JNJWI7QE.js"),
  "../plots/matrix/matrix.cells.js": () => import("./matrix.cells-YYN4INRC.js"),
  "../plots/matrix/matrix.cluster.js": () => import("./matrix.cluster-YTJLIHMG.js"),
  "../plots/matrix/matrix.config.js": () => import("./matrix.config-Q47KECOJ.js"),
  "../plots/matrix/matrix.data.js": () => import("./matrix.data-QBXH6TBI.js"),
  "../plots/matrix/matrix.dom.js": () => import("./matrix.dom-KTI2ZBHI.js"),
  "../plots/matrix/matrix.groups.js": () => import("./matrix.groups-BD3OCVQQ.js"),
  "../plots/matrix/matrix.interactivity.js": () => import("./matrix.interactivity-HSHUHOQ6.js"),
  "../plots/matrix/matrix.js": () => import("./matrix-5KLSKIEV.js"),
  "../plots/matrix/matrix.layout.js": () => import("./matrix.layout-BPDSWFUN.js"),
  "../plots/matrix/matrix.legend.js": () => import("./matrix.legend-MRDFCF4G.js"),
  "../plots/matrix/matrix.renderers.js": () => import("./matrix.renderers-NYX2V37U.js"),
  "../plots/matrix/matrix.serieses.js": () => import("./matrix.serieses-WL2WJMHV.js"),
  "../plots/matrix/matrix.sort.js": () => import("./matrix.sort-4MDTVM62.js"),
  "../plots/matrix/matrix.sorterUi.js": () => import("./matrix.sorterUi-4KBKOCGD.js"),
  "../plots/matrix/test/hierCluster.integration.spec.js": () => import("./hierCluster.integration.spec-XBTZVAJO.js"),
  "../plots/matrix/test/matrix.integration.spec.js": () => import("./matrix.integration.spec-5QSDAKHJ.js"),
  "../plots/matrix/test/matrix.sampleMapping.unit.spec.js": () => import("./matrix.sampleMapping.unit.spec-K67T7SOY.js"),
  "../plots/matrix/test/matrix.sort.unit.spec.js": () => import("./matrix.sort.unit.spec-EJQCZ27W.js"),
  "../plots/matrix/test/matrix.sorterUi.unit.spec.js": () => import("./matrix.sorterUi.unit.spec-V6PY76TV.js"),
  "../plots/matrix/test/matrix.unit.spec.js": () => import("./matrix.unit.spec-LBIHFUXE.js"),
  "../plots/matrix/test/oncomatrix.spec.js": () => import("./oncomatrix.spec-R4JDIXG7.js"),
  "../plots/plot.brainImaging.js": () => import("./plot.brainImaging-4HVE55P4.js"),
  "../plots/plot.disco.js": () => import("./plot.disco-PJ6J4TCI.js"),
  "../plots/plot.ssgq.js": () => import("./plot.ssgq-L7PXTCWK.js"),
  "../plots/singleCellPlot.js": () => import("./singleCellPlot-PC2LMQLV.js"),
  "../plots/stattable.js": () => import("./stattable-TQIMFAHO.js"),
  "../plots/survival/test/survival.integration.spec.js": () => import("./survival.integration.spec-F7XUR7AW.js"),
  "../plots/table.js": () => import("./table-HUFAPWLV.js"),
  "../plots/test/expclust.gdc.spec.js": () => import("./expclust.gdc.spec-3Q3FT7LG.js"),
  "../plots/test/summary.integration.spec.js": () => import("./summary.integration.spec-N4H2S32X.js"),
  "../plots/volcano/test/testData.js": () => import("./testData-DRM5HWQB.js")
});

// plots/importPlot.js
async function importPlot(chartType, notFoundMessage = "") {
  switch (chartType) {
    case "aggMatrixInput":
      return await import("./AggMatrixInput-UEOWT3EY.js");
    case "aggregateMatrix":
      return await import("./AggregateMatrix-DFXHNA33.js");
    case "animatedBubbleChart":
      return await import("./animatedBubbleChart-DQQGZBUY.js");
    case "brainImaging":
      return await import("./brainImaging-CRWYP55T.js");
    case "brainRegions":
      return await import("./brainRegions-EV62KD2V.js");
    case "barchart":
      return await import("./barchart-YOTYH7VF.js");
    case "boxplot":
      return await import("./BoxPlot-B6VY7BCY.js");
    case "bubbleHeatmap":
      return await import("./bubbleHeatmap-KPIP425J.js");
    case "cellTypeBubbleHeatmap":
      return await import("./cellTypeBubbleHeatmap-DHZ7NNN4.js");
    case "correlationVolcano":
      return await import("./CorrelationVolcano-3UMKGQ2J.js");
    case "cuminc":
      return await import("./Cuminc-N7DPWFVQ.js");
    case "dataDownload":
      return await import("./dataDownload-NYWHLH2W.js");
    case "DEinput":
      return await import("./DEinput-2LFMFVFG.js");
    case "dictionary":
      return await import("./dictionary-XT5BUPTQ.js");
    case "differentialAnalysis":
      return await import("./DifferentialAnalysis-GG32KZNN.js");
    case "Disco":
      return await import("./Disco-F3L7XYXQ.js");
    case "methylationLinks":
      return await import("./MethylationLinks-NA4IXFUL.js");
    case "methylationStarburst":
      return await import("./MethylationStarburst-YRWF7O2R.js");
    case "dmr":
      return await import("./DmrPlot-OAJKAO4V.js");
    case "facet":
      return await import("./facet-O67HHAGR.js");
    case "GeneExpInput":
      return await import("./GeneExpInput-URC3VHZ4.js");
    case "geneRanking":
      return await import("./geneRanking-YRZP7R2Y.js");
    case "genomeBrowser":
      return await import("./GB-TXFITQUV.js");
    case "geomap":
      return await import("./Geomap-4D67BDAS.js");
    case "grin2":
      return await import("./grin2-TD4FBEVN.js");
    case "gsea":
      return await import("./GSEA-EA24ESVI.js");
    case "imagePlot":
      return await import("./imagePlot-KICQF6WM.js");
    case "lrChord":
      return await import("./LRChord-JUHQV6VQ.js");
    case "numericDictTermCluster":
      return await import("./numericDictTermCluster-EBDOORJV.js");
    case "profileBarchart2":
      return await import("./barchart2-HCMRHMZQ.js");
    case "profileForms":
      return await import("./profileForms-FFPET3LE.js");
    case "profileForms3":
      return await import("./form3-52E4UD3B.js");
    case "profilePlot":
      return await import("./profilePlot-4QKCG5JL.js");
    case "profilePolar2":
      return await import("./polar2-USMDGUY2.js");
    case "profileRadar2":
      return await import("./radar2-3SZDJFDN.js");
    case "profileRadarFacility2":
      return await import("./radarFacility2-7K72RZ7J.js");
    case "proteinView":
      return await import("./proteinView-ZSIENUGL.js");
    case "proteomeAbundance":
      return await import("./proteomeAbundance-NH3Y4YC7.js");
    case "proteomeCohortCompare":
      return await import("./proteomeCohortCompare-7DMBOREO.js");
    case "ProteomeInput":
      return await import("./ProteomeInput-CNVYB6TT.js");
    case "regression":
      return await import("./Regression-FZ2NNRIE.js");
    case "report":
      return await import("./report-AU3MMK52.js");
    case "runChart2":
    //See frequencyChart
    case "frequencyChart":
      return await import("./RunChart2-SGMHZC3J.js");
    case "sampleView":
      return await import("./sampleView-LXZAVDF3.js");
    case "sampleScatter":
      return await import("./scatter-TA3JIAPB.js");
    case "sc":
      return await import("./SC-BDUKQ3KU.js");
    case "studyCatalog":
      return await import("./studyCatalog-DMEBSNAQ.js");
    case "cohortSunburst":
      return await import("./cohortSunburst-RXXCMF7Z.js");
    case "summarizeCnvGeneexp":
      return await import("./summarizeCnvGeneexp-DY7TE4Y3.js");
    case "summarizeGeneexpSurvival":
      return await import("./summarizeGeneexpSurvival-7MGA7TAO.js");
    case "summarizeMutationDiagnosis":
      return await import("./summarizeMutationDiagnosis-AIEMC4T6.js");
    case "summarizeMutationSurvival":
      return await import("./summarizeMutationSurvival-U6CBBWQ4.js");
    case "summarizeMutationCnv":
      return await import("./summarizeMutationCnv-RB76EMTI.js");
    case "summaryInput":
      return await import("./summaryInput-5EKREPLE.js");
    case "summary":
      return await import("./summary-ESZYU7XV.js");
    case "sunburst":
      return await import("./sunburst-GH5UIDGH.js");
    case "swimmer":
      return await import("./swimmer-SEEJYK6R.js");
    case "chemicalSensitivity":
      return await import("./chemicalSensitivity-YB76UAMR.js");
    case "survival":
      return await import("./survival-DEXFXJ5O.js");
    case "table":
      return await import("./table-HUFAPWLV.js");
    case "violin":
      return await import("./Violin-SCNKG5DE.js");
    case "volcano":
      return await import("./Volcano-G7ZNVCEL.js");
    case "wsi":
      return await import("./Wsi-BYK7YEF5.js");
    default:
      if (notFoundMessage) throw notFoundMessage;
      return await globImport_plots_js(`../plots/${chartType}.js`);
  }
}

export {
  importPlot
};
//# sourceMappingURL=chunk-WRT7GM5V.js.map
