#' Look up a gene model
#'
#' @param gene Gene symbol, RAP/MSU id, or isoform.
#' @param genome Genome name. Rice uses `OsIRGSP1058`.
#' @param isoform Optional isoform. Defaults to the canonical/default isoform.
#' @return A list with gene metadata and parsed gene model.
lookup_gene <- function(gene, genome = "OsIRGSP1058", isoform = NULL) {
  gene <- trimws(as.character(gene %||% ""))
  if (!nzchar(gene)) stop("gene is required", call. = FALSE)
  genome <- normalize_genome(genome)
  paths <- annotation_db_path(genome)

  resolved <- resolve_gene_name(gene, genome, paths$genes)
  rows <- with_db(paths$genes, function(con) {
    RSQLite::dbGetQuery(
      con,
      "SELECT name, isoform, isdefault, genemodel FROM genes WHERE name = ? COLLATE NOCASE",
      params = list(resolved)
    )
  })
  if (!nrow(rows)) {
    rows <- with_db(paths$genes, function(con) {
      RSQLite::dbGetQuery(
        con,
        "SELECT name, isoform, isdefault, genemodel FROM genes WHERE isoform = ? COLLATE NOCASE",
        params = list(gene)
      )
    })
  }
  if (!nrow(rows)) stop("gene not found: ", gene, " in ", genome, call. = FALSE)

  if (!is.null(isoform) && nzchar(isoform)) {
    hit <- rows[tolower(rows$isoform) == tolower(isoform) |
      tolower(sub("^transcript:", "", rows$isoform)) == tolower(sub("^transcript:", "", isoform)), , drop = FALSE]
    if (!nrow(hit)) stop("isoform not found: ", isoform, call. = FALSE)
    row <- hit[1, , drop = FALSE]
  } else {
    def <- rows[rows$isdefault %in% 1, , drop = FALSE]
    row <- if (nrow(def)) def[1, , drop = FALSE] else rows[1, , drop = FALSE]
  }

  gm <- jsonlite::fromJSON(row$genemodel, simplifyVector = FALSE)
  gm$coding <- normalize_intervals(gm$coding)
  gm$exon <- normalize_intervals(gm$exon)
  coord <- with_db(paths$genes, function(con) {
    RSQLite::dbGetQuery(
      con,
      "SELECT chr, start, stop FROM gene2coord WHERE name = ? COLLATE NOCASE",
      params = list(row$name)
    )
  })
  list(
    gene = row$name,
    genome = genome,
    isoform = row$isoform,
    chr = normalize_chr(gm$chr %||% coord$chr[[1]]),
    start = as.integer(gm$start %||% coord$start[[1]]),
    stop = as.integer(gm$stop %||% coord$stop[[1]]),
    strand = gm$strand %||% "+",
    cdslen = as.integer(gm$cdslen %||% NA_integer_),
    protein_length = if (!is.null(gm$cdslen)) as.integer(gm$cdslen) %/% 3L else NA_integer_,
    genemodel = gm,
    source = paths$source
  )
}

resolve_gene_name <- function(gene, genome, gene_db) {
  hit <- with_db(gene_db, function(con) {
    RSQLite::dbGetQuery(con, "SELECT name FROM genes WHERE name = ? COLLATE NOCASE LIMIT 1", params = list(gene))
  })
  if (nrow(hit)) return(hit$name[[1]])

  alias <- tryCatch(
    with_db(gene_db, function(con) {
      RSQLite::dbGetQuery(con, "SELECT name FROM genealias WHERE alias = ? COLLATE NOCASE LIMIT 1", params = list(gene))
    }),
    error = function(e) data.frame()
  )
  if (nrow(alias)) return(alias$name[[1]])

  iso <- with_db(gene_db, function(con) {
    RSQLite::dbGetQuery(con, "SELECT name FROM genes WHERE isoform = ? COLLATE NOCASE LIMIT 1", params = list(gene))
  })
  if (nrow(iso)) return(iso$name[[1]])

  gene
}

normalize_intervals <- function(x) {
  if (is.null(x) || !length(x)) return(list())
  lapply(x, function(iv) as.integer(unlist(iv)))
}

#' Convert a genomic position to a protein coordinate
#'
#' @param pos 1-based genomic position.
#' @param gm Result of [lookup_gene()] or a gene-model list.
#' @return 1-based protein position, or `NA` when the site is outside CDS.
genomic_to_protein_pos <- function(pos, gm) {
  if (!is.null(gm$genemodel)) gm <- gm$genemodel
  pos0 <- as.integer(pos) - 1L
  coding <- gm$coding
  if (is.null(coding) || !length(coding)) return(NA_integer_)
  cds <- 0L
  for (iv in coding) {
    start <- iv[[1]]
    stop <- iv[[2]]
    if (pos0 >= start && pos0 < stop) {
      offset <- if (identical(gm$strand, "-")) stop - 1L - pos0 else pos0 - start
      return(((cds + offset) %/% 3L) + 1L)
    }
    cds <- cds + (stop - start)
  }
  NA_integer_
}

aa_to_genomic_pos <- function(aa, gm) {
  if (!is.null(gm$genemodel)) gm <- gm$genemodel
  aa <- as.integer(aa)
  coding <- gm$coding
  if (!length(coding) || is.na(aa)) return(NA_integer_)
  cds <- 0L
  target <- (aa - 1L) * 3L
  for (iv in coding) {
    start <- iv[[1]]
    stop <- iv[[2]]
    width <- stop - start
    if (cds + width >= target + 1L) {
      pos0 <- if (identical(gm$strand, "-")) stop - 1L - (target - cds) else start + (target - cds)
      return(pos0 + 1L)
    }
    cds <- cds + width
  }
  NA_integer_
}

rna_to_genomic_pos <- function(rna_pos, gm) {
  if (!is.null(gm$genemodel)) gm <- gm$genemodel
  rna_pos <- as.integer(rna_pos)
  exons <- gm$exon
  if (!length(exons) || is.na(rna_pos)) return(NA_integer_)
  cum <- 0L
  for (iv in exons) {
    start <- iv[[1]]
    stop <- iv[[2]]
    width <- stop - start
    if (cum + width >= rna_pos) {
      pos0 <- if (identical(gm$strand, "-")) stop - (rna_pos - cum) else start + (rna_pos - cum) - 1L
      return(pos0 + 1L)
    }
    cum <- cum + width
  }
  NA_integer_
}

genes_overlapping_range <- function(chr, start, stop, genome) {
  genome <- normalize_genome(genome)
  paths <- annotation_db_path(genome)
  coords <- with_db(paths$genes, function(con) {
    RSQLite::dbGetQuery(con, "SELECT name, chr, start, stop FROM gene2coord")
  })
  if (!nrow(coords)) return(character())
  keep <- chr_key(coords$chr) == chr_key(chr) & coords$start < stop & coords$stop > start
  unique(coords$name[keep])
}
