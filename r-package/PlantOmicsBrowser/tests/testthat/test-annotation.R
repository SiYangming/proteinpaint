test_that("RPS5 gene model loads from bundled annotation", {
  gm <- PlantOmicsBrowser:::lookup_gene("RPS5", genome = "OsIRGSP1058")
  expect_equal(gm$gene, "RPS5")
  expect_equal(gm$chr, "chr1")
  expect_equal(gm$start, 27142L)
  expect_equal(gm$stop, 28644L)
  expect_equal(gm$protein_length, 201L)

  by_id <- PlantOmicsBrowser:::lookup_gene("Os01g0100700", genome = "OsIRGSP1058")
  expect_equal(by_id$gene, "RPS5")
})

test_that("codon and genomic coordinates map onto RPS5", {
  gm <- PlantOmicsBrowser:::lookup_gene("RPS5", genome = "OsIRGSP1058")
  expect_equal(PlantOmicsBrowser:::genomic_to_protein_pos(28117, gm), 124L)
  expect_equal(PlantOmicsBrowser:::genomic_to_protein_pos(28223, gm), 160L)
})
