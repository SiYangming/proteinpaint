// src/routes/hicgenome.ts
var hicGenomePayloadExample = {
  examples: [
    {
      request: {
        body: {
          embedder: "localhost",
          url: "https://proteinpaint.stjude.org/ppdemo/hg19/hic/hic_demo.hic",
          matrixType: "observed",
          nmeth: "NONE",
          pos1: "3",
          pos2: "2",
          resolution: 1e6
        }
        // satisfies HicGenomeRequest // TODO: fix the type or example
      },
      response: {
        header: { status: 200 }
      }
    }
  ]
};

// src/routes/termdb.bubbleHeatmap.ts
var bubbleHeatmapPayload = {
  request: { typeId: "BubbleHeatmapRequest" },
  response: { typeId: "BubbleHeatmapResponse" }
};

// src/routes/termdb.categories.ts
var termdbCategoriesPayloadExamples = {
  request: {
    typeId: "CategoriesRequest"
  },
  response: {
    typeId: "CategoriesResponse"
  },
  examples: [
    {
      request: {
        body: {
          genome: "hg38-test",
          dslabel: "TermdbTest",
          embedder: "localhost",
          tw: { id: "diaggrp" },
          filter: {
            type: "tvslst",
            in: true,
            join: "",
            lst: [
              {
                //tag: 'cohortFilter',
                type: "tvs",
                tvs: {
                  term: {
                    name: "Cohort",
                    type: "categorical",
                    values: { ABC: { label: "ABC" }, XYZ: { label: "XYZ" } },
                    id: "subcohort",
                    isleaf: false,
                    groupsetting: { disabled: true }
                  },
                  values: [{ key: "ABC", label: "ABC" }]
                }
              }
            ]
          }
        }
        // satisfies CategoriesRequest // TODO: use the type definition
      },
      response: {
        header: { status: 200 }
      }
    },
    {
      // geneVariant term without groupsetting, returns per-dt entries
      // with classes and mnames (amino acid changes), see GvCategoryEntry
      request: {
        body: {
          genome: "hg38-test",
          dslabel: "TermdbTest",
          embedder: "localhost",
          tw: {
            term: { type: "geneVariant", name: "TP53", genes: [{ kind: "gene", gene: "TP53" }] },
            q: { type: "values" }
          }
        }
      },
      response: {
        header: { status: 200 }
      }
    }
  ]
};

// src/routes/termdb.chat.ts
var createAmbiguousPoints = () => [];

// src/routes/termdb.descrstats.ts
var descrStatsPayloadExamples = {
  request: {
    typeId: "DescrStatsRequest"
  },
  response: {
    typeId: "DescrStatsResponse"
  },
  examples: [
    {
      request: {
        body: {
          genome: "hg38-test",
          dslabel: "TermdbTest",
          embedder: "localhost",
          tw: { term: { id: "hrtavg" }, q: { mode: "continuous" } },
          filter: {
            type: "tvslst",
            in: true,
            join: "",
            lst: [
              {
                tag: "cohortFilter",
                type: "tvs",
                tvs: {
                  term: {
                    name: "Cohort",
                    type: "categorical",
                    values: { ABC: { label: "ABC" }, XYZ: { label: "XYZ" } },
                    id: "subcohort",
                    isleaf: false,
                    groupsetting: { disabled: true }
                  },
                  values: [{ key: "ABC", label: "ABC" }]
                }
              }
            ]
          }
        }
        // satisfies DescrStatsRequest // TODO: enable type check
      },
      response: {
        header: { status: 200 }
      }
    }
  ]
};

// src/routes/termdb.diffMeth.ts
var DMR_SCAN_Y_AXES = ["min_smoothed_fdr", "HMFDR", "Stouffer", "Fisher"];
var DMR_SCAN_ELEMENT_TYPE = "dmr_scan";
var DEFAULT_MIN_CPGS = 5;
function clearsMinDeltaBeta(deltaBeta, minDeltaBeta) {
  return deltaBeta != null && Math.abs(deltaBeta) > (minDeltaBeta || 0);
}

// src/routes/termdb.dmrBatch.ts
var DMRCATE_PARAM_RANGES = {
  lambda: { min: 50, max: 1e5 },
  C: { min: 0.2, max: 50 },
  fdr_cutoff: { min: 1e-4, max: 0.5 }
};

// src/routes/termdb.percentile.ts
var percentilePayloadExamples = {
  request: {
    typeId: "PercentileRequest"
  },
  response: {
    typeId: "PercentileResponse"
  },
  examples: [
    {
      request: {
        body: {
          genome: "hg38-test",
          dslabel: "TermdbTest",
          embedder: "localhost",
          getpercentile: [50],
          term: { id: "agedx" },
          filter: {
            type: "tvslst",
            in: true,
            join: "",
            lst: [
              {
                tag: "cohortFilter",
                type: "tvs",
                tvs: {
                  term: {
                    name: "Cohort",
                    type: "categorical",
                    values: { ABC: { label: "ABC" }, XYZ: { label: "XYZ" } },
                    id: "subcohort",
                    isleaf: false,
                    groupsetting: { disabled: true }
                  },
                  values: [{ key: "ABC", label: "ABC" }]
                }
              }
            ]
          }
        }
        // satisfies PercentileRequest // TODO: enable type check
      },
      response: {
        header: { status: 200 }
      }
    }
  ]
};

// src/routes/termdb.runChart.ts
function isRunChartSuccess(r) {
  return "status" in r && r.status === "ok";
}

// src/routes/termdb.sampleScatter.ts
var scatterCorrelationMethods = ["pearson", "spearman"];

// src/routes/termdb.singleCell.diffLR.ts
var DiffLRLevels = ["lineage", "subtype"];

// src/routes/termdb.singleCell.LR.ts
var SINGLECELL_LR_PLOT_NAME = "ligandReceptor";

// src/routes/termdb.singleCell.plots.ts
var scTestSample = "2646";
var TermdbSingleCellPlotsRequestExample = {
  genome: "hg38-test",
  dslabel: "TermdbTest",
  singleCellPlot: {
    name: "umap",
    sample: { sID: scTestSample }
  },
  filter: {
    type: "tvslst",
    in: true,
    join: "",
    lst: [
      {
        tag: "cohortFilter",
        type: "tvs",
        tvs: {
          term: { id: "subcohort", type: "multivalue" },
          values: [{ key: "ABC", label: "ABC" }]
        }
      }
    ]
  },
  filter0: void 0,
  canvasSettings: {
    cutoff: 1e4,
    width: 800,
    height: 600,
    radius: 3,
    minXScale: null,
    maxXScale: null,
    minYScale: null,
    maxYScale: null,
    opacity: 0.8,
    startColor: "#0000ff",
    stopColor: "#ff0000",
    devicePixelRatio: 2
  },
  colorTW: {
    term: {
      name: "Cell Type",
      plot: "UMAP",
      type: "singleCellCellType",
      sample: { sID: scTestSample },
      groupsetting: { disabled: false },
      values: {}
    },
    q: { mode: "discrete", type: "values", hiddenValues: {} }
  }
};
var TermdbSingleCellPlotsResponseExample = {
  range: {
    xMin: -2.45230826499861,
    xMax: 2.02116419939392,
    yMin: -2.670907125487,
    yMax: 2.97596441655721,
    geMin: null,
    geMax: null
  },
  result: {
    Default: {
      colorLegend: [
        [
          "T_NK",
          {
            sampleCount: 20,
            color: "#1b9e77",
            key: "T_NK"
          }
        ],
        [
          "Blast",
          {
            sampleCount: 54,
            color: "#030303",
            key: "Blast"
          }
        ],
        [
          "Monocyte",
          {
            sampleCount: 26,
            color: "#7570b3",
            key: "Monocyte"
          }
        ]
      ],
      shapeLegend: [
        [
          "Ref",
          {
            sampleCount: 100,
            shape: 0,
            key: "Ref"
          }
        ]
      ],
      samples: [
        {
          sampleId: "cell1",
          x: 0.958429213345285,
          y: 1.94008987552318,
          z: 0,
          category: "T_NK",
          shape: "Ref",
          hidden: {
            category: false
          }
        },
        {
          sampleId: "cell2",
          x: 0.678836078621254,
          y: -1.13854914348622,
          z: 0,
          category: "T_NK",
          shape: "Ref",
          hidden: {
            category: false
          }
        },
        {
          sampleId: "cell3",
          x: -2.11135267144421,
          y: -2.33519450621652,
          z: 0,
          category: "T_NK",
          shape: "Ref",
          hidden: {
            category: false
          }
        },
        {
          sampleId: "cell4",
          x: 0.551783876521269,
          y: -1.24685552943596,
          z: 0,
          category: "T_NK",
          shape: "Ref",
          hidden: {
            category: false
          }
        },
        {
          sampleId: "cell5",
          x: 1.84959385901015,
          y: 2.68311790617899,
          z: 0,
          category: "T_NK",
          shape: "Ref",
          hidden: {
            category: false
          }
        }
      ]
    }
  }
};
var TermdbSingleCellPlotsExample = {
  request: {
    body: TermdbSingleCellPlotsRequestExample
  },
  response: {
    body: TermdbSingleCellPlotsResponseExample
  }
};

// src/routes/termdb.termchildren.ts
var termChildrenPayloadExamples = {
  request: {
    typeId: "TermChildrenRequest"
  },
  response: {
    typeId: "TermChildrenResponse"
  },
  examples: [
    {
      request: {
        body: {
          genome: "hg38-test",
          dslabel: "TermdbTest",
          embedder: "localhost",
          cohortValues: "ABC",
          tid: "GO:0000001"
        }
      },
      response: {
        header: { status: 200 }
      }
    },
    {
      // root terms
      request: {
        body: {
          genome: "hg38-test",
          dslabel: "TermdbTest",
          embedder: "localhost",
          cohortValues: "ABC"
        }
      },
      response: {
        header: { status: 200 }
      }
    }
  ]
};

// src/routes/termdb.violinBox.ts
function isErrorResponse(response) {
  return "error" in response && "status" in response;
}
function isBoxPlotResponse(response) {
  return !isErrorResponse(response) && "charts" in response && "descrStats" in response;
}
function isViolinResponse(response) {
  return !isErrorResponse(response) && "min" in response && "max" in response;
}
var violinBoxPayload = {
  request: {
    typeId: "ViolinBoxRequest"
  },
  response: {
    typeId: "ViolinBoxResponse"
  },
  examples: [
    {
      request: {
        body: {
          plotType: "violin",
          genome: "hg38-test",
          dslabel: "TermdbTest",
          tw: {
            term: { id: "aaclassic_5", type: "float" },
            q: { mode: "continuous" }
          },
          devicePixelRatio: 2,
          svgw: 200,
          orientation: "horizontal",
          datasymbol: "rug",
          radius: 5,
          isLogScale: false
        }
        // satisfies ViolinBoxRequest // TODO: enable type check
      },
      response: {
        header: { status: 200 }
      }
    },
    {
      request: {
        body: {
          plotType: "box",
          genome: "hg38-test",
          dslabel: "TermdbTest",
          tw: {
            term: { id: "agedx", type: "float" },
            q: { mode: "continuous" }
          },
          overlayTw: {
            term: { id: "sex", type: "categorical" }
          },
          orderByMedian: true
        }
        // satisfies ViolinBoxRequest // TODO: enable type check
      },
      response: {
        header: { status: 200 }
      }
    }
  ]
};

// src/terms/constants.ts
var CATEGORICAL = "categorical";
var CONDITION = "condition";
var DATE = "date";
var DNA_METHYLATION = "dnaMethylation";
var DTCNV = "dtcnv";
var DTFUSION = "dtfusion";
var DTITD = "dtitd";
var DTSNVINDEL = "dtsnvindel";
var DTSV = "dtsv";
var FLOAT = "float";
var GENE_VARIANT = "geneVariant";
var GENE_EXPRESSION = "geneExpression";
var ISOFORM_EXPRESSION = "isoformExpression";
var INTEGER = "integer";
var JUNCTION = "junction";
var LIGAND_RECEPTOR = "ligandReceptor";
var METABOLITE_INTENSITY = "metaboliteIntensity";
var MULTIVALUE = "multivalue";
var PROTEOME_ABUNDANCE = "proteomeAbundance";
var PROTEOME_DAP = "proteomeDAP";
var PSEUDOBULK = "pseudobulk";
var SAMPLELST = "samplelst";
var SINGLECELL_CELLTYPE = "singleCellCellType";
var SINGLECELL_GENE_EXPRESSION = "singleCellGeneExpression";
var SINGLECELL_NUMERIC_VALUE = "singleCellNumericValue";
var SNP = "snp";
var SNP_LIST = "snplst";
var SNP_LOCUS = "snplocus";
var SSGSEA = "ssGSEA";
var SURVIVAL = "survival";
var TERM_COLLECTION = "termCollection";
var COHORT = "cohort";
var TermTypes = {
  GENE_VARIANT,
  GENE_EXPRESSION,
  ISOFORM_EXPRESSION,
  SSGSEA,
  DNA_METHYLATION,
  CATEGORICAL,
  INTEGER,
  JUNCTION,
  LIGAND_RECEPTOR,
  FLOAT,
  SNP,
  SNP_LIST,
  SNP_LOCUS,
  CONDITION,
  SURVIVAL,
  SAMPLELST,
  METABOLITE_INTENSITY,
  PROTEOME_ABUNDANCE,
  PSEUDOBULK,
  SINGLECELL_CELLTYPE,
  SINGLECELL_GENE_EXPRESSION,
  SINGLECELL_NUMERIC_VALUE,
  MULTIVALUE,
  DATE,
  TERM_COLLECTION,
  COHORT,
  DTCNV,
  DTFUSION,
  DTITD,
  DTSNVINDEL,
  DTSV
};

// src/terms/ligandReceptor.ts
var LRFeatureTypes = ["interaction", "pathway", "aggregate"];
var LRAggregateFeatures = ["count", "weight"];

// src/terms/pseudobulk.ts
var PseudobulkAssay = ["geneExpression"];
export {
  CATEGORICAL,
  COHORT,
  CONDITION,
  DATE,
  DEFAULT_MIN_CPGS,
  DMRCATE_PARAM_RANGES,
  DMR_SCAN_ELEMENT_TYPE,
  DMR_SCAN_Y_AXES,
  DNA_METHYLATION,
  DTCNV,
  DTFUSION,
  DTITD,
  DTSNVINDEL,
  DTSV,
  DiffLRLevels,
  FLOAT,
  GENE_EXPRESSION,
  GENE_VARIANT,
  INTEGER,
  ISOFORM_EXPRESSION,
  JUNCTION,
  LIGAND_RECEPTOR,
  LRAggregateFeatures,
  LRFeatureTypes,
  METABOLITE_INTENSITY,
  MULTIVALUE,
  PROTEOME_ABUNDANCE,
  PROTEOME_DAP,
  PSEUDOBULK,
  PseudobulkAssay,
  SAMPLELST,
  SINGLECELL_CELLTYPE,
  SINGLECELL_GENE_EXPRESSION,
  SINGLECELL_LR_PLOT_NAME,
  SINGLECELL_NUMERIC_VALUE,
  SNP,
  SNP_LIST,
  SNP_LOCUS,
  SSGSEA,
  SURVIVAL,
  TERM_COLLECTION,
  TermTypes,
  TermdbSingleCellPlotsExample,
  bubbleHeatmapPayload,
  clearsMinDeltaBeta,
  createAmbiguousPoints,
  descrStatsPayloadExamples,
  hicGenomePayloadExample,
  isBoxPlotResponse,
  isErrorResponse,
  isRunChartSuccess,
  isViolinResponse,
  percentilePayloadExamples,
  scatterCorrelationMethods,
  termChildrenPayloadExamples,
  termdbCategoriesPayloadExamples,
  violinBoxPayload
};
//# sourceMappingURL=index.js.map
