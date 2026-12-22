`%||%` <- function(x, y) if (is.null(x) || length(x) == 0 || (length(x) == 1 && is.na(x))) y else x

normalize_genome <- function(genome) {
  genome <- as.character(genome %||% "")
  if (!nzchar(genome)) stop("genome is required", call. = FALSE)
  key <- tolower(genome)
  if (key %in% c("osirgs1058", "osirgsp1058", "rice", "irgsp-1.0", "irgsp1.0")) {
    return("OsIRGSP1058")
  }
  if (key %in% c("hg38", "grch38", "human")) return("hg38")
  if (key %in% c("hg19", "grch37")) return("hg19")
  genome
}

normalize_chr <- function(chr) {
  chr <- as.character(chr)
  chr <- sub("^chr", "", chr, ignore.case = TRUE)
  paste0("chr", chr)
}

chr_key <- function(chr) {
  tolower(sub("^chr", "", as.character(chr), ignore.case = TRUE))
}

empty_mutations <- function() {
  data.frame(
    gene = character(),
    genome = character(),
    isoform = character(),
    chr = character(),
    pos = integer(),
    ref = character(),
    alt = character(),
    aachange = character(),
    protein_pos = integer(),
    class = character(),
    sample = character(),
    impact = character(),
    af = numeric(),
    af_class = character(),
    consequence = character(),
    stringsAsFactors = FALSE
  )
}

as_mutation_df <- function(x) {
  x <- as.data.frame(x, stringsAsFactors = FALSE)
  needed <- names(empty_mutations())
  for (nm in needed) {
    if (!nm %in% names(x)) x[[nm]] <- NA
  }
  x <- x[, needed, drop = FALSE]
  rownames(x) <- NULL
  x
}

tp_masterdir <- function() {
  cand <- c(
    Sys.getenv("POB_TPMASTERDIR", unset = ""),
    Sys.getenv("PP_TPMASTERDIR", unset = "")
  )
  cand <- cand[nzchar(cand) & dir.exists(cand)]
  if (length(cand)) cand[[1]] else NULL
}

annotation_db_path <- function(genome) {
  genome <- normalize_genome(genome)
  bundled <- system.file("annotation", paste0(genome, ".sqlite"), package = "PlantOmicsBrowser")
  tp <- tp_masterdir()
  if (!is.null(tp)) {
    gene_db <- switch(genome,
      OsIRGSP1058 = file.path(tp, "anno", "genes.OsIRGSP1058.db"),
      hg38 = file.path(tp, "anno", "genes.hg38.db"),
      hg19 = file.path(tp, "anno", "genes.hg19.db"),
      NULL
    )
    if (!is.null(gene_db) && file.exists(gene_db)) {
      return(list(genes = gene_db, source = "tp"))
    }
  }
  if (nzchar(bundled) && file.exists(bundled)) {
    return(list(genes = bundled, source = "bundled"))
  }
  stop(
    "No annotation database for genome ", genome,
    ". Use a bundled example gene or set POB_TPMASTERDIR to a local tp directory.",
    call. = FALSE
  )
}

db_connect <- function(path) {
  if (is.null(path) || !file.exists(path)) stop("annotation database missing: ", path, call. = FALSE)
  RSQLite::dbConnect(RSQLite::SQLite(), path)
}

with_db <- function(path, fun) {
  con <- db_connect(path)
  on.exit(RSQLite::dbDisconnect(con), add = TRUE)
  fun(con)
}
