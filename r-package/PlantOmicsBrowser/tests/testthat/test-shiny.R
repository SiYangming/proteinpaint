load_shiny_server <- function(mode) {
  Sys.setenv(POB_SHINY_MODE = mode)
  app_dir <- system.file("shiny", package = "PlantOmicsBrowser")
  shiny::shinyAppDir(app_dir)
}

test_that("Shiny opens the native RiceVarMap view", {
  skip_if_not_installed("shiny")
  app <- load_shiny_server("local")
  shiny::testServer(app, {
    expect_match(view_url(), "genome=OsIRGSP1058")
    expect_match(view_url(), "gene=RPS5")
    expect_match(view_url(), "mds3=RiceVarMap")
    session$setInputs(gene = "SPL", link = "", show = 1)
    expect_match(view_url(), "gene=SPL")
    expect_match(view_url(), "mds3=RiceVarMap")
    expect_null(error_text())
  })
})

test_that("Shiny load example uploads the bundled RPS5 table", {
  skip_if_not_installed("shiny")
  skip_if_not(PlantOmicsBrowser:::native_ready(), "native PlantOmicsBrowser is not running")
  app <- load_shiny_server("local")
  shiny::testServer(app, {
    session$setInputs(load_example = 1)
    expect_match(view_url(), "mds3bcffile=RPS5_example,pob-uploads/")
    expect_null(error_text())
  })
})

test_that("online Shiny rejects an oversized VCF upload", {
  skip_if_not_installed("shiny")
  app <- load_shiny_server("online")
  big <- tempfile(fileext = ".vcf")
  writeBin(raw(online_limits()$max_bytes + 10), big)
  shiny::testServer(app, {
    session$setInputs(
      gene = "RPS5",
      link = "",
      upload = data.frame(
        name = "big.vcf",
        size = file.info(big)$size,
        type = "text/plain",
        datapath = big,
        stringsAsFactors = FALSE
      ),
      show = 1
    )
    expect_match(error_text(), "online limit is 5 MB")
    expect_match(error_text(), "local desktop browser")
  })
})
