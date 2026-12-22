read_vcf_positions <- function(file) {
  con <- if (grepl("\\.gz$", file, ignore.case = TRUE)) gzfile(file, "rt") else file(file, "rt")
  on.exit(close(con), add = TRUE)
  lines <- readLines(con, warn = FALSE)
  body <- lines[!grepl("^#", lines) & nzchar(lines)]
  if (!length(body)) {
    return(data.frame(chr = character(), pos = integer(), stringsAsFactors = FALSE))
  }
  rows <- lapply(body, function(line) strsplit(line, "\t", fixed = TRUE)[[1]])
  data.frame(
    chr = vapply(rows, function(x) x[[1]], character(1)),
    pos = as.integer(vapply(rows, function(x) x[[2]], character(1))),
    stringsAsFactors = FALSE
  )
}

infer_gene_from_vcf <- function(file, genome) {
  vcf <- read_vcf_positions(file)
  if (!nrow(vcf)) stop("VCF has no records; specify a gene", call. = FALSE)
  chrs <- unique(chr_key(vcf$chr))
  if (length(chrs) != 1) {
    stop("VCF covers multiple chromosomes; specify one gene. Use run_app(mode = \"local\") or the desktop browser.", call. = FALSE)
  }
  genes <- genes_overlapping_range(vcf$chr[[1]], min(vcf$pos) - 1L, max(vcf$pos), genome)
  if (length(genes) == 1) return(genes[[1]])
  if (!length(genes)) stop("could not infer a gene from the VCF; specify gene", call. = FALSE)
  stop("VCF overlaps multiple genes; specify one gene", call. = FALSE)
}

count_vcf_records <- function(file) {
  con <- if (grepl("\\.gz$", file, ignore.case = TRUE)) gzfile(file, "rt") else file(file, "rt")
  on.exit(close(con), add = TRUE)
  n <- 0L
  repeat {
    lines <- readLines(con, n = 10000, warn = FALSE)
    if (!length(lines)) break
    n <- n + sum(!grepl("^#", lines) & nzchar(lines))
  }
  n
}
