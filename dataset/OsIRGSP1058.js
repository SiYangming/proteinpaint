var OsIRGSP1058_default = {
  species: "rice",
  genomefile: "genomes/OsIRGSP1058.gz",
  genedb: {
    dbfile: "anno/genes.OsIRGSP1058.db",
    //hasIdeogram: false
  },
  proteindomain: {
    dbfile: "anno/db/proteindomain.OsIRGSP1058.db",
    statement: "select data from domain where isoform=? collate nocase"
  },
  tracks: [],
  tracks: [
    {
      __isgene: true,
      translatecoding: true,
      file: "anno/refGene.OsIRGSP1058.gz",
      type: "bedj",
      name: "RefGene",
      stackheight: 16,
      stackspace: 1,
      vpad: 4,
      color: "#1D591D"
    }
  ],
  defaultcoord: {
    chr: "chr1",
    start: 1,
    stop: 100000
  },
  hicenzymefragment: [],
  hicdomain: { groups: {} },
  majorchr: `
chr1	43270923
chr2	35937250
chr3	36413819
chr4	35502694
chr5	29958434
chr6	31248787
chr7	29697621
chr8	28443022
chr9	23012720
chr10	23207287
chr11	29021106
chr12	27531856
chrM	490520`,
  minorchr: `
chrUn_Pt	134525
chrUn_AP008246	206004
chrUn_AP008247	157458
chrUn_AC160949	128256
chrUn_AC156495	88500
chrUn_AC155918	32941
chrUn_Syng_TIGR_028	31094
chrUn_Syng_TIGR_023	24772
chrUn_Syng_TIGR_045	22545
chrUn_Syng_TIGR_005	21787
chrUn_Syng_TIGR_014	21421
chrUn_Syng_TIGR_047	20829
chrUn_Syng_TIGR_026	19971
chrUn_Syng_TIGR_004	19457
chrUn_Syng_TIGR_021	17477
chrUn_Syng_TIGR_008	16676
chrUn_Syng_TIGR_012	16417
chrUn_Syng_TIGR_010	15493
chrUn_AC174930	15426
chrUn_Syng_TIGR_002	14476
chrUn_Syng_TIGR_037	13061
chrUn_Syng_TIGR_029	12884
chrUn_Syng_TIGR_016	12792
chrUn_Syng_TIGR_027	11522
chrUn_Syng_TIGR_046	11447
chrUn_Syng_TIGR_033	11093
chrUn_Syng_TIGR_011	10901
chrUn_Syng_TIGR_030	10794
chrUn_Syng_TIGR_020	10699
chrUn_Syng_TIGR_035	10686
chrUn_Syng_TIGR_015	10595
chrUn_Syng_TIGR_013	10512
chrUn_Syng_TIGR_036	10434
chrUn_Syng_TIGR_019	10422
chrUn_Syng_TIGR_034	10311
chrUn_Syng_TIGR_009	10296
chrUn_Syng_TIGR_041	10210
chrUn_Syng_TIGR_024	10060
chrUn_Syng_TIGR_022	9889
chrUn_Syng_TIGR_032	9603
chrUn_Syng_TIGR_031	9548
chrUn_Syng_TIGR_050	8529
chrUn_Syng_TIGR_038	8197
chrUn_Syng_TIGR_007	7820
chrUn_Syng_TIGR_048	7140
chrUn_Syng_TIGR_039	6269
chrUn_Syng_TIGR_049	6261
chrUn_Syng_TIGR_044	6000
chrUn_Syng_TIGR_042	5510
chrUn_Syng_TIGR_043	4236`
};
export {
  OsIRGSP1058_default as default
};