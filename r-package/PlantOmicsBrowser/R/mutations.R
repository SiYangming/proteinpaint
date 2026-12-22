#' Read single-gene mutation information
#'
#' Accepts a file path, data frame, or pasted text. Supported layouts:
#' * `aachange, pos, class, sample` with codon, RNA, or 1-based genomic positions
#' * `chr, pos, ref, alt`
#'
#' @param x File path, data frame, or character text.
#' @param gene Gene symbol or id. Required.
#' @param genome Genome name.
#' @param isoform Optional isoform.
#' @param coord_type Position type for `aachange/pos/class` tables: `"codon"`,
#'   `"rna"`, or `"genomic"`.
#' @return A mutation data frame.
read_gene_mutations <- function(x, gene, genome = "OsIRGSP1058", isoform = NULL,
                                coord_type = c("codon", "rna", "genomic")) {
  coord_type <- match.arg(coord_type)
  gm <- lookup_gene(gene, genome = genome, isoform = isoform)
  raw <- load_mutation_input(x)
  if (!nrow(raw)) stop("no mutation records found", call. = FALSE)

  names(raw) <- tolower(gsub("[^A-Za-z0-9]+", "_", names(raw)))
  if (all(c("chr", "pos", "ref", "alt") %in% names(raw))) {
    return(mutations_from_chr_table(raw, gm))
  }
  mutations_from_aachange_table(raw, gm, coord_type)
}

load_mutation_input <- function(x) {
  if (is.data.frame(x)) return(x)
  if (is.character(x) && length(x) == 1 && file.exists(x)) {
    return(utils::read.table(x, header = TRUE, sep = detect_sep(x), stringsAsFactors = FALSE, quote = "", comment.char = ""))
  }
  if (is.character(x)) {
    text <- paste(x, collapse = "\n")
    if (!grepl("\n", text) && file.exists(text)) {
      return(load_mutation_input(text))
    }
    con <- textConnection(text)
    on.exit(close(con), add = TRUE)
    first <- strsplit(text, "\n", fixed = TRUE)[[1]][1]
    sep <- if (grepl("\t", first)) "\t" else if (grepl(",", first)) "," else ""
    header <- looks_like_header(first)
    return(utils::read.table(con, header = header, sep = sep, stringsAsFactors = FALSE, quote = "", comment.char = "", fill = TRUE))
  }
  stop("unsupported mutation input", call. = FALSE)
}

detect_sep <- function(path) {
  first <- readLines(path, n = 1, warn = FALSE)
  if (grepl("\t", first)) "\t" else if (grepl(",", first)) "," else ""
}

looks_like_header <- function(line) {
  fields <- tolower(trimws(unlist(strsplit(line, "[\t, ]+"))))
  any(fields %in% c("aachange", "chr", "pos", "class", "sample", "ref", "alt", "aa", "mutation"))
}

mutations_from_aachange_table <- function(raw, gm, coord_type) {
  if (ncol(raw) < 3) stop("mutation table needs aachange, pos, class", call. = FALSE)
  if (!all(c("aachange", "pos", "class") %in% names(raw))) {
    names(raw)[1:3] <- c("aachange", "pos", "class")
    if (ncol(raw) >= 4 && !("sample" %in% names(raw))) names(raw)[4] <- "sample"
  }
  n <- nrow(raw)
  protein_pos <- rep(NA_integer_, n)
  genomic_pos <- rep(NA_integer_, n)
  for (i in seq_len(n)) {
    pos_i <- parse_position_token(raw$pos[[i]], gm$chr)
    if (coord_type == "codon") {
      protein_pos[[i]] <- pos_i
      genomic_pos[[i]] <- aa_to_genomic_pos(pos_i, gm)
    } else if (coord_type == "rna") {
      genomic_pos[[i]] <- rna_to_genomic_pos(pos_i, gm)
      protein_pos[[i]] <- genomic_to_protein_pos(genomic_pos[[i]], gm)
    } else {
      genomic_pos[[i]] <- pos_i
      protein_pos[[i]] <- genomic_to_protein_pos(pos_i, gm)
    }
  }
  out <- empty_mutations()[rep(1, n), ]
  out$gene <- gm$gene
  out$genome <- gm$genome
  out$isoform <- gm$isoform
  out$chr <- gm$chr
  out$pos <- genomic_pos
  out$aachange <- as.character(raw$aachange)
  out$protein_pos <- protein_pos
  out$class <- toupper(as.character(raw$class))
  out$sample <- if ("sample" %in% names(raw)) as.character(raw$sample) else NA_character_
  out$impact <- ifelse(out$class %in% c("N", "F"), "HIGH", ifelse(out$class %in% c("M", "I"), "MODERATE", ifelse(out$class == "S", "LOW", "MODIFIER")))
  as_mutation_df(out)
}

mutations_from_chr_table <- function(raw, gm) {
  n <- nrow(raw)
  out <- empty_mutations()[rep(1, n), ]
  out$gene <- gm$gene
  out$genome <- gm$genome
  out$isoform <- gm$isoform
  out$chr <- normalize_chr(raw$chr)
  out$pos <- as.integer(raw$pos)
  out$ref <- as.character(raw$ref)
  out$alt <- as.character(raw$alt)
  out$protein_pos <- vapply(out$pos, genomic_to_protein_pos, integer(1), gm = gm)
  out$aachange <- if ("aachange" %in% names(raw)) as.character(raw$aachange) else paste0("p.X", out$protein_pos)
  out$class <- if ("class" %in% names(raw)) toupper(as.character(raw$class)) else ifelse(is.na(out$protein_pos), "X", "M")
  out$sample <- if ("sample" %in% names(raw)) as.character(raw$sample) else NA_character_
  keep <- chr_key(out$chr) == chr_key(gm$chr) & out$pos >= (gm$start + 1L) & out$pos <= gm$stop
  as_mutation_df(out[keep, , drop = FALSE])
}

parse_position_token <- function(x, chr) {
  x <- trimws(as.character(x))
  if (grepl(":", x, fixed = TRUE)) {
    parts <- strsplit(x, ":", fixed = TRUE)[[1]]
    if (chr_key(parts[[1]]) != chr_key(chr)) {
      stop("chromosome ", parts[[1]], " does not match gene chromosome ", chr, call. = FALSE)
    }
    x <- parts[[2]]
  }
  pos <- suppressWarnings(as.integer(x))
  if (is.na(pos)) stop("position is not integer: ", x, call. = FALSE)
  pos
}
