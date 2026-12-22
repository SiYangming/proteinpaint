test_that("codon mutation table maps RPS5 protein positions", {
  path <- system.file("extdata", "rps5_mutations.tsv", package = "PlantOmicsBrowser")
  mut <- PlantOmicsBrowser:::read_gene_mutations(path, gene = "RPS5", genome = "OsIRGSP1058", coord_type = "codon")
  expect_equal(nrow(mut), 4)
  expect_equal(mut$protein_pos, c(124L, 160L, 124L, 160L))
  expect_true(all(mut$class %in% c("M", "S")))
})

test_that("pasted mutation text is accepted", {
  txt <- "I124V\t124\tM\tsampleA\nR160K\t160\tM\tsampleB"
  mut <- PlantOmicsBrowser:::read_gene_mutations(txt, gene = "RPS5", genome = "OsIRGSP1058")
  expect_equal(nrow(mut), 2)
  expect_equal(mut$aachange, c("I124V", "R160K"))
})

test_that("chr/pos/ref/alt tables stay inside the gene", {
  txt <- "chr\tpos\tref\talt\tclass\tsample\nchr1\t28117\tC\tA\tS\tsampleC\nchr1\t28223\tA\tC\tS\tsampleD"
  mut <- PlantOmicsBrowser:::read_gene_mutations(txt, gene = "RPS5", genome = "OsIRGSP1058")
  expect_equal(nrow(mut), 2)
  expect_equal(mut$protein_pos, c(124L, 160L))
})
