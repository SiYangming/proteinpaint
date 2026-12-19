// plots/gb/trackLst.ts
function sanitizeTrackLstConfig(config) {
  if (!config.trackLst?.facets) return;
  for (const facet of config.trackLst.facets) delete facet.tracks;
}
async function fetchFacetData(vocabApi, facets, opts = {}) {
  const headers = await vocabApi.mayGetAuthHeaders("termdb");
  return await Promise.all(
    facets.map(async (facet) => {
      const body = {
        genome: vocabApi.vocab.genome,
        dslabel: vocabApi.vocab.dslabel,
        facetname: facet.name,
        twLst: opts.twLst
      };
      if (opts.filter?.lst?.length) body.filter = opts.filter;
      if (opts.sampleTypes) body.sampleTypes = opts.sampleTypes;
      const data = await vocabApi.dofetch3("termdb/facet", { headers, body }, vocabApi.opts.fetchOpts);
      if (data.error) throw data.error;
      return {
        ...facet,
        tracks: data.tracks || [],
        samples: data.samples
      };
    })
  );
}

export {
  sanitizeTrackLstConfig,
  fetchFacetData
};
//# sourceMappingURL=chunk-YXOKT4PA.js.map
