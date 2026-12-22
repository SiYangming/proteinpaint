# Build small bundled annotation databases from a local ProteinPaint tp directory.
# Usage:
#   POB_TPMASTERDIR=/path/to/tp Rscript data-raw/build_annotation.R

tp <- Sys.getenv("POB_TPMASTERDIR", unset = "/Users/siyangming/Desktop/genomics-data/tp")
if (!dir.exists(tp)) stop("tpmasterdir not found: ", tp)

out_dir <- file.path("inst", "annotation")
dir.create(out_dir, recursive = TRUE, showWarnings = FALSE)

copy_subset <- function(src_genes, src_domains, dest, genome, gene_names, extra_alias) {
  if (file.exists(dest)) file.remove(dest)
  genes <- RSQLite::dbConnect(RSQLite::SQLite(), src_genes)
  domains <- RSQLite::dbConnect(RSQLite::SQLite(), src_domains)
  on.exit({
    RSQLite::dbDisconnect(genes)
    RSQLite::dbDisconnect(domains)
  }, add = TRUE)

  dest_con <- RSQLite::dbConnect(RSQLite::SQLite(), dest)
  on.exit(RSQLite::dbDisconnect(dest_con), add = TRUE)

  RSQLite::dbExecute(dest_con, "CREATE TABLE genes (genome TEXT, name TEXT, isoform TEXT, isdefault INTEGER, genemodel TEXT)")
  RSQLite::dbExecute(dest_con, "CREATE TABLE genealias (genome TEXT, alias TEXT, name TEXT)")
  RSQLite::dbExecute(dest_con, "CREATE TABLE gene2coord (genome TEXT, name TEXT, chr TEXT, start INTEGER, stop INTEGER)")
  RSQLite::dbExecute(dest_con, "CREATE TABLE domain (genome TEXT, isoform TEXT, data TEXT)")

  for (gene in gene_names) {
    rows <- RSQLite::dbGetQuery(genes, "SELECT name, isoform, isdefault, genemodel FROM genes WHERE name = ?", params = list(gene))
    if (!nrow(rows)) stop("gene not found: ", gene, " in ", src_genes)
    rows$genome <- genome
    RSQLite::dbWriteTable(dest_con, "genes", rows[, c("genome", "name", "isoform", "isdefault", "genemodel")], append = TRUE)

    coords <- RSQLite::dbGetQuery(genes, "SELECT name, chr, start, stop FROM gene2coord WHERE name = ?", params = list(gene))
    coords$genome <- genome
    RSQLite::dbWriteTable(dest_con, "gene2coord", coords[, c("genome", "name", "chr", "start", "stop")], append = TRUE)

    aliases <- RSQLite::dbGetQuery(genes, "SELECT alias, name FROM genealias WHERE name = ?", params = list(gene))
    if (nrow(aliases)) {
      aliases$genome <- genome
      RSQLite::dbWriteTable(dest_con, "genealias", aliases[, c("genome", "alias", "name")], append = TRUE)
    }

    isoforms <- unique(rows$isoform)
    bare <- sub("^transcript:", "", isoforms)
    keys <- unique(c(isoforms, bare, paste0("transcript:", bare)))
    for (iso in keys) {
      drows <- RSQLite::dbGetQuery(domains, "SELECT isoform, data FROM domain WHERE isoform = ?", params = list(iso))
      if (nrow(drows)) {
        drows$genome <- genome
        RSQLite::dbWriteTable(dest_con, "domain", drows[, c("genome", "isoform", "data")], append = TRUE)
      }
    }
  }

  if (length(extra_alias)) {
    extra <- data.frame(
      genome = genome,
      alias = names(extra_alias),
      name = unname(extra_alias),
      stringsAsFactors = FALSE
    )
    RSQLite::dbWriteTable(dest_con, "genealias", extra, append = TRUE)
  }

  RSQLite::dbExecute(dest_con, "CREATE INDEX genes_name ON genes(name)")
  RSQLite::dbExecute(dest_con, "CREATE INDEX genes_isoform ON genes(isoform)")
  RSQLite::dbExecute(dest_con, "CREATE INDEX aliastext ON genealias(alias)")
  RSQLite::dbExecute(dest_con, "CREATE INDEX domain_isoform ON domain(isoform)")
  invisible(dest)
}

copy_subset(
  src_genes = file.path(tp, "anno", "genes.OsIRGSP1058.db"),
  src_domains = file.path(tp, "anno", "db", "proteindomain.OsIRGSP1058.db"),
  dest = file.path(out_dir, "OsIRGSP1058.sqlite"),
  genome = "OsIRGSP1058",
  gene_names = "RPS5",
  extra_alias = c(
    Os01g0100700 = "RPS5",
    `Os01t0100700-01` = "RPS5",
    `transcript:Os01t0100700-01` = "RPS5"
  )
)

message("wrote annotation databases in ", normalizePath(out_dir))
