test_that("RiceVarMap URL points at the native protein view", {
  url <- ricevarmap_url("RPS5", base_url = "http://127.0.0.1:3456")
  expect_equal(url, "http://127.0.0.1:3456/?genome=OsIRGSP1058&gene=RPS5&mds3=RiceVarMap")
})

test_that("codon bases follow the gene model", {
  rps5 <- PlantOmicsBrowser:::lookup_gene("RPS5", "OsIRGSP1058")
  expect_equal(PlantOmicsBrowser:::codon_genomic_bases(124, rps5), c(28115L, 28116L, 28117L))
})

test_that("upload_view returns a native link for the RPS5 example", {
  skip_if_not(PlantOmicsBrowser:::native_ready(), "native PlantOmicsBrowser is not running")
  example <- system.file("extdata", "rps5_mutations.tsv", package = "PlantOmicsBrowser")
  uploaded <- upload_view(example, gene = "RPS5", genome = "OsIRGSP1058", name = "RPS5 example")
  expect_match(uploaded$url, "mds3bcffile=RPS5_example,pob-uploads/")
  expect_true(file.exists(uploaded$file))
  expect_true(file.exists(paste0(uploaded$file, ".csi")))
  text <- system2("bcftools", c("view", "-H", uploaded$file), stdout = TRUE)
  expect_true(any(grepl("I124V", text)))
  expect_true(any(grepl("R160K", text)))
})
