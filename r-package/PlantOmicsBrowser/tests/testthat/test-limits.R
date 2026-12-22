write_small_vcf <- function(path, n = 2L) {
  header <- c("##fileformat=VCFv4.1", "#CHROM\tPOS\tID\tREF\tALT\tQUAL\tFILTER\tINFO")
  body <- sprintf("chr1\t%d\t.\tA\tT\t.\t.\t.", 28114 + seq_len(n))
  writeLines(c(header, body), path)
  path
}

test_that("online mode accepts a small single-gene VCF", {
  path <- write_small_vcf(tempfile(fileext = ".vcf"))
  expect_silent(assert_online_input(path, gene = "RPS5", genome = "OsIRGSP1058", kind = "vcf"))
})

test_that("online mode rejects oversized files and missing genes", {
  big <- tempfile(fileext = ".vcf")
  writeBin(raw(online_limits()$max_bytes + 1), big)
  expect_error(
    assert_online_input(big, gene = "RPS5", kind = "vcf"),
    "online limit is 5 MB"
  )

  many <- tempfile(fileext = ".vcf")
  header <- c("##fileformat=VCFv4.1", "#CHROM\tPOS\tID\tREF\tALT\tQUAL\tFILTER\tINFO")
  body <- sprintf("chr1\t%d\t.\tA\tT\t.\t.\t.", 28000 + seq_len(online_limits()$max_records + 1L))
  writeLines(c(header, body), many)
  expect_error(
    assert_online_input(many, gene = "RPS5", kind = "vcf"),
    "online limit is 5000"
  )

  path <- write_small_vcf(tempfile(fileext = ".vcf"))
  expect_error(
    assert_online_input(path, gene = "", kind = "table"),
    "requires a gene name"
  )
})

test_that("online mode can infer RPS5 from a single-gene VCF", {
  path <- write_small_vcf(tempfile(fileext = ".vcf"))
  expect_silent(assert_online_input(path, gene = NULL, genome = "OsIRGSP1058", kind = "vcf"))
  expect_equal(PlantOmicsBrowser:::infer_gene_from_vcf(path, "OsIRGSP1058"), "RPS5")
})
