import {
  dofetch3
} from "./chunk-QCLZ5DUA.js";

// dnameth/launch.ts
async function launchMethylationBrowser(app, at, groupTw, dmrFile, filter) {
  let gene, region;
  if (!("chr" in at)) {
    gene = at.gene;
    const data = await dofetch3("genelookup", { body: { deep: 1, input: gene, genome: app.vocabApi.vocab.genome } });
    if (data.error) throw new Error(data.error);
    const gm = data.gmlst?.find((g) => g.isdefault) || data.gmlst?.[0];
    if (!gm) throw new Error(`Unknown gene: ${gene}`);
    region = { chr: gm.chr, start: Math.max(0, gm.start - 5e3), stop: gm.stop + 5e3 };
  } else {
    gene = at.gene;
    const pad = Math.max(5e3, at.stop - at.start);
    region = { chr: at.chr, start: Math.max(0, at.start - pad), stop: at.stop + pad };
  }
  const queries = app.vocabApi.termdbConfig?.queries || {};
  const off = {};
  for (const k of ["snvindel", "junction"]) if (queries[k]) off[k] = { ...structuredClone(queries[k]), shown: false };
  app.dispatch({
    type: "plot_create",
    config: {
      chartType: "genomeBrowser",
      // genomic mode: the CpGs of interest are mostly outside the exons
      blockIsProteinMode: false,
      geneSearchResult: region,
      filter,
      ...off,
      tracks: [{ type: "dnameth", name: "Methylation", gene, groupTw, dmrFile }]
    }
  });
}

export {
  launchMethylationBrowser
};
//# sourceMappingURL=chunk-ULMZLC3H.js.map
