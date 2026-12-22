#' Online Shiny input limits
#'
#' @return A list with `max_bytes` and `max_records`.
#' @export
online_limits <- function() {
  list(max_bytes = ONLINE_MAX_BYTES, max_records = ONLINE_MAX_RECORDS)
}

#' Check whether an uploaded file is allowed in online mode
#'
#' @param file Uploaded file path.
#' @param gene Gene name supplied by the user.
#' @param genome Genome name.
#' @param kind `"vcf"` or `"table"`.
#' @return Invisibly `TRUE`, or an error with guidance to local tools.
#' @export
assert_online_input <- function(file, gene = NULL, genome = "OsIRGSP1058", kind = c("vcf", "table")) {
  kind <- match.arg(kind)
  if (kind == "vcf") assert_online_vcf(file, gene = gene, genome = genome) else assert_online_table(file, gene = gene)
  invisible(TRUE)
}

#' @rdname assert_online_input
#' @export
assert_online_table <- function(file, gene = NULL) {
  if (is.null(gene) || !nzchar(trimws(as.character(gene)))) {
    stop(online_reject_message("online Shiny requires a gene name"), call. = FALSE)
  }
  if (!is.null(file) && file.exists(file)) {
    assert_online_size(file)
  }
  invisible(TRUE)
}

assert_online_vcf <- function(file, gene = NULL, genome = "OsIRGSP1058") {
  if (!file.exists(file)) stop("VCF not found: ", file, call. = FALSE)
  assert_online_size(file)
  n <- count_vcf_records(file)
  if (n > ONLINE_MAX_RECORDS) {
    stop(online_reject_message(sprintf("VCF has %s records; online limit is %s", n, ONLINE_MAX_RECORDS)), call. = FALSE)
  }
  gene_ok <- !is.null(gene) && nzchar(trimws(as.character(gene)))
  if (!gene_ok) {
    inferred <- tryCatch(infer_gene_from_vcf(file, genome = genome), error = function(e) e)
    if (inherits(inferred, "error")) {
      stop(online_reject_message(conditionMessage(inferred)), call. = FALSE)
    }
  }
  invisible(TRUE)
}

assert_online_size <- function(file) {
  bytes <- file.info(file)$size
  if (is.na(bytes) || bytes > ONLINE_MAX_BYTES) {
    stop(online_reject_message(sprintf("file is %.2f MB; online limit is 5 MB", bytes / 1024^2)), call. = FALSE)
  }
  invisible(TRUE)
}

online_reject_message <- function(reason) {
  paste0(
    reason,
    ". Online Shiny only accepts a single-gene mutation table or a small VCF. ",
    "Use the local desktop browser or run_app(mode = \"local\") for larger files."
  )
}
