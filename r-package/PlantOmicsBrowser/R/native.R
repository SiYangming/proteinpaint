#' Base URL of the native PlantOmicsBrowser
#'
#' @return URL without a trailing slash. `POB_NATIVE_URL` overrides the default.
#' @export
native_base_url <- function() {
  base <- Sys.getenv("POB_NATIVE_URL", unset = "http://127.0.0.1:3456")
  sub("/+$", "", base)
}

#' Native RiceVarMap view link
#'
#' @param gene Gene symbol.
#' @param genome Genome name. RiceVarMap uses `OsIRGSP1058`.
#' @param base_url Native server URL.
#' @return A URL that opens the native protein view.
#' @export
ricevarmap_url <- function(gene = "RPS5", genome = "OsIRGSP1058", base_url = native_base_url()) {
  gene <- trimws(as.character(gene))
  if (!nzchar(gene)) stop("gene is required", call. = FALSE)
  genome <- normalize_genome(genome)
  paste0(
    sub("/+$", "", base_url),
    "/?genome=", utils::URLencode(genome, reserved = TRUE),
    "&gene=", utils::URLencode(gene, reserved = TRUE),
    "&mds3=RiceVarMap"
  )
}

#' Upload variants and return a native view link
#'
#' Writes an indexed VCF where the desktop app can read it, then returns the
#' native protein-view URL for `gene`. A VCF file is indexed as-is. A mutation
#' table is converted to a single-gene VCF. Reference bases come from the
#' native `ntseq` API when the table has no ref and alt.
#'
#' @param x File path, data frame, or pasted mutation text.
#' @param gene Gene symbol. Inferred from a single-gene VCF when omitted.
#' @param genome Genome name.
#' @param name Track name shown in the native view.
#' @param mode `"local"` or `"online"`. Online mode keeps the 5 MB / 5,000-record limit.
#' @param base_url Native server URL.
#' @return A list with `url`, `file`, `gene`, and `genome`.
#' @export
upload_view <- function(x, gene = NULL, genome = "OsIRGSP1058", name = NULL,
                        filename = NULL, mode = c("local", "online"), base_url = native_base_url()) {
  mode <- match.arg(mode)
  genome <- normalize_genome(genome)
  base_url <- sub("/+$", "", base_url)
  gene <- trimws(as.character(gene %||% ""))
  vcf_input <- is_vcf_input(x, filename)
  if (vcf_input) {
    if (mode == "online") assert_online_input(x, gene = if (nzchar(gene)) gene else NULL, genome = genome, kind = "vcf")
    if (!nzchar(gene)) gene <- infer_gene_from_vcf(x, genome = genome)
  } else {
    if (!nzchar(gene)) stop("gene is required", call. = FALSE)
    if (mode == "online") {
      src <- if (is.character(x) && length(x) == 1 && file.exists(x)) x else NULL
      assert_online_input(src, gene = gene, genome = genome, kind = "table")
    }
  }
  if (!native_ready(base_url)) {
    stop("native PlantOmicsBrowser is not running at ", base_url, ". Open the desktop app first.", call. = FALSE)
  }
  prepared <- if (vcf_input) {
    prepare_uploaded_vcf(x, gene, filename = filename %||% x)
  } else {
    mut <- read_gene_mutations(x, gene = gene, genome = genome)
    prepare_mutation_vcf(mut, base_url)
  }
  track <- gsub("[^A-Za-z0-9._-]+", "_", name %||% gene)
  if (!nzchar(track)) track <- "Custom"
  list(
    url = paste0(
      base_url,
      "/?genome=", utils::URLencode(genome, reserved = TRUE),
      "&gene=", utils::URLencode(gene, reserved = TRUE),
      "&mds3bcffile=", utils::URLencode(paste0(track, ",", prepared$relative), reserved = FALSE)
    ),
    file = prepared$file,
    gene = gene,
    genome = genome
  )
}

shell_exec <- function(bin, args, stdout = TRUE, stderr = FALSE) {
  system2(bin, shQuote(args), stdout = stdout, stderr = stderr)
}

native_ready <- function(base_url = native_base_url()) {
  out <- suppressWarnings(shell_exec(
    "curl",
    c("-sS", "-o", "/dev/null", "-w", "%{http_code}", "--max-time", "3", paste0(base_url, "/healthcheck"))
  ))
  identical(paste(out, collapse = ""), "200")
}

native_tp_dir <- function() {
  cands <- c(
    Sys.getenv("POB_TPMASTERDIR", unset = ""),
    Sys.getenv("PP_TPMASTERDIR", unset = ""),
    "/Users/siyangming/GitHub/tp",
    file.path(getwd(), "../tp")
  )
  cands <- cands[nzchar(cands)]
  for (dir in cands) {
    if (dir.exists(dir) && dir.exists(file.path(dir, "dataset"))) return(normalizePath(dir))
  }
  stop("native data directory was not found. Set POB_TPMASTERDIR to the tp directory used by the desktop app.", call. = FALSE)
}

native_post <- function(base_url, endpoint, body) {
  payload <- jsonlite::toJSON(body, auto_unbox = TRUE, null = "null")
  tmp <- tempfile()
  on.exit(unlink(tmp), add = TRUE)
  writeLines(payload, tmp, useBytes = TRUE)
  out <- shell_exec(
    "curl",
    c("-sS", "--max-time", "30", "-H", "Content-Type: application/json", "--data-binary", paste0("@", tmp), paste0(base_url, "/", endpoint)),
    stderr = TRUE
  )
  status <- attr(out, "status")
  if (!is.null(status) && !identical(status, 0L)) {
    stop("native API ", endpoint, " failed: ", paste(out, collapse = "\n"), call. = FALSE)
  }
  jsonlite::fromJSON(paste(out, collapse = "\n"))
}

is_vcf_input <- function(x, filename = NULL) {
  name <- filename %||% x
  is.character(x) && length(x) == 1 && file.exists(x) && grepl("\\.(vcf|bcf)(\\.[gb]z)?$", name, ignore.case = TRUE)
}

prepare_uploaded_vcf <- function(path, gene, filename = NULL) {
  dest <- upload_dest(gene)
  write_bcf(normalizePath(path), dest)
  list(file = dest, relative = upload_relative(dest))
}

prepare_mutation_vcf <- function(mut, base_url) {
  lines <- mutation_vcf_lines(mut, base_url)
  plain <- tempfile(fileext = ".vcf")
  on.exit(unlink(plain), add = TRUE)
  writeLines(lines, plain, useBytes = TRUE)
  dest <- upload_dest(mut$gene[[1]])
  write_bcf(plain, dest)
  list(file = dest, relative = upload_relative(dest))
}

write_bcf <- function(src, dest) {
  bcftools <- need_tool("bcftools")
  status <- shell_exec(bcftools, c("view", "-Ob", "-o", dest, src), stdout = FALSE, stderr = FALSE)
  if (!identical(status, 0L) || !file.exists(dest)) stop("bcftools view failed for ", src, call. = FALSE)
  index_vcf(dest)
  dest
}

upload_dest <- function(gene) {
  root <- file.path(native_tp_dir(), "pob-uploads")
  dir.create(root, recursive = TRUE, showWarnings = FALSE)
  if (!dir.exists(root) || file.access(root, 2) != 0) {
    stop("cannot write ", root, call. = FALSE)
  }
  stamp <- format(Sys.time(), "%Y%m%d-%H%M%S")
  id <- paste0(gsub("[^A-Za-z0-9._-]+", "_", gene), "-", stamp, "-", sprintf("%03d", sample.int(1000, 1)))
  file.path(root, paste0(id, ".bcf.gz"))
}

upload_relative <- function(path) {
  root <- paste0(normalizePath(native_tp_dir()), "/")
  path <- normalizePath(path)
  if (!startsWith(path, root)) stop("uploaded file is outside the native data directory", call. = FALSE)
  substring(path, nchar(root) + 1L)
}

index_vcf <- function(gz) {
  bcftools <- need_tool("bcftools")
  status <- shell_exec(bcftools, c("index", "-f", gz), stdout = FALSE, stderr = FALSE)
  if (!identical(status, 0L) || !file.exists(paste0(gz, ".csi"))) stop("bcftools index failed for ", gz, call. = FALSE)
  invisible(gz)
}

need_tool <- function(bin) {
  path <- Sys.which(bin)
  if (!nzchar(path)) stop(bin, " is required to prepare a VCF for the native viewer", call. = FALSE)
  path
}

mutation_vcf_lines <- function(mut, base_url) {
  records <- lapply(seq_len(nrow(mut)), function(i) mutation_vcf_record(mut[i, , drop = FALSE], base_url))
  records <- records[order(
    vapply(records, function(r) r$chr, character(1)),
    vapply(records, function(r) r$pos, integer(1))
  )]
  contigs <- unique(vapply(records, function(r) r$chr, character(1)))
  header <- c(
    "##fileformat=VCFv4.2",
    paste0("##contig=<ID=", contigs, ">"),
    paste0(
      "##INFO=<ID=CSQ,Number=.,Type=String,Description=\"Consequence annotations from Ensembl VEP. Format: ",
      "Allele|Consequence|IMPACT|SYMBOL|Gene|Feature_type|Feature|HGVSp|Protein_position|Amino_acids\">"
    ),
    "#CHROM\tPOS\tID\tREF\tALT\tQUAL\tFILTER\tINFO"
  )
  body <- vapply(records, function(r) {
    paste(r$chr, r$pos, ".", r$ref, r$alt, ".", "PASS", r$info, sep = "\t")
  }, character(1))
  c(header, body)
}

mutation_vcf_record <- function(row, base_url) {
  chr <- as.character(row$chr[[1]])
  pos <- as.integer(row$pos[[1]])
  ref <- na_blank(row$ref[[1]])
  alt <- na_blank(row$alt[[1]])
  aa <- na_blank(row$aachange[[1]])
  protein_pos <- suppressWarnings(as.integer(row$protein_pos[[1]]))
  if (!nzchar(ref) || !nzchar(alt)) {
    edited <- codon_edit(row, base_url)
    chr <- edited$chr
    pos <- edited$pos
    ref <- edited$ref
    alt <- edited$alt
    if (!nzchar(aa)) aa <- edited$aachange
    if (is.na(protein_pos)) protein_pos <- edited$protein_pos
  }
  consequence <- class_to_consequence(row$class[[1]])
  impact <- class_to_impact(row$class[[1]])
  hgvsp <- if (!nzchar(aa)) "." else if (grepl("^p\\.", aa)) aa else paste0("p.", aa)
  info <- paste(
    alt,
    consequence,
    impact,
    row$gene[[1]],
    row$gene[[1]],
    "Transcript",
    row$isoform[[1]],
    hgvsp,
    if (is.na(protein_pos)) "" else protein_pos,
    aa,
    sep = "|"
  )
  list(chr = chr, pos = pos, ref = ref, alt = alt, info = paste0("CSQ=", info))
}

codon_edit <- function(row, base_url) {
  protein_pos <- suppressWarnings(as.integer(row$protein_pos[[1]]))
  parsed <- parse_aachange(row$aachange[[1]])
  if (is.na(protein_pos) && !is.null(parsed)) protein_pos <- parsed$pos
  if (is.na(protein_pos)) stop("variant has no protein position or ref/alt: ", row$aachange[[1]], call. = FALSE)
  gm <- lookup_gene(row$gene[[1]], genome = row$genome[[1]], isoform = row$isoform[[1]])
  bases <- codon_genomic_bases(protein_pos, gm)
  genomic <- vapply(bases, function(pos) native_base(base_url, row$genome[[1]], gm$chr, pos), character(1))
  codon <- if (identical(gm$strand, "-")) chartr("ACGT", "TGCA", genomic) else genomic
  codon <- paste(codon, collapse = "")
  to_aa <- if (!is.null(parsed)) parsed$to else substr(codon_aa(codon), 1, 1)
  alt_codon <- pick_codon(codon, to_aa)
  diff <- which(strsplit(codon, "")[[1]] != strsplit(alt_codon, "")[[1]])
  if (!length(diff)) stop("could not encode ", row$aachange[[1]], call. = FALSE)
  i <- diff[[1]]
  ref <- genomic[[i]]
  alt_coding <- substr(alt_codon, i, i)
  alt <- if (identical(gm$strand, "-")) chartr("ACGT", "TGCA", alt_coding) else alt_coding
  list(chr = gm$chr, pos = bases[[i]], ref = ref, alt = alt, protein_pos = protein_pos, aachange = row$aachange[[1]])
}

codon_genomic_bases <- function(aa, gm) {
  coding <- gm$genemodel$coding
  if (!length(coding)) stop("gene has no coding intervals", call. = FALSE)
  positions <- integer()
  if (identical(gm$strand, "-")) {
    for (iv in coding) positions <- c(positions, seq.int(iv[[2]] - 1L, iv[[1]]))
  } else {
    for (iv in coding) positions <- c(positions, seq.int(iv[[1]], iv[[2]] - 1L))
  }
  target <- (as.integer(aa) - 1L) * 3L
  idx <- target + 1:3
  if (any(idx < 1L) || max(idx) > length(positions)) stop("codon ", aa, " is outside the coding sequence", call. = FALSE)
  positions[idx] + 1L
}

native_base <- function(base_url, genome, chr, pos) {
  res <- native_post(base_url, "ntseq", list(genome = genome, coord = sprintf("%s:%d-%d", chr, pos, pos)))
  if (!is.null(res$error)) stop(res$error, call. = FALSE)
  base <- toupper(substr(res$seq[[1]], 1, 1))
  if (!grepl("^[ACGT]$", base)) stop("no reference base at ", chr, ":", pos, call. = FALSE)
  base
}

parse_aachange <- function(x) {
  x <- sub("^p\\.", "", trimws(na_blank(x)))
  if (!grepl("^[A-Z*][0-9]+[A-Z*=]$", x)) return(NULL)
  from <- substr(x, 1, 1)
  to <- substr(x, nchar(x), nchar(x))
  if (to == "=") to <- from
  list(from = from, to = to, pos = as.integer(substr(x, 2, nchar(x) - 1)))
}

pick_codon <- function(ref_codon, to_aa) {
  ref_codon <- toupper(ref_codon)
  table <- codon_table()
  if (!ref_codon %in% names(table)) stop("unknown codon ", ref_codon, call. = FALSE)
  cands <- names(table)[table == to_aa]
  if (!length(cands)) stop("no codon for amino acid ", to_aa, call. = FALSE)
  dist <- vapply(cands, function(codon) sum(strsplit(codon, "")[[1]] != strsplit(ref_codon, "")[[1]]), integer(1))
  if (identical(table[[ref_codon]], to_aa)) {
    changed <- which(dist > 0)
    if (!length(changed)) stop("amino acid ", to_aa, " has no synonymous codon", call. = FALSE)
    return(cands[[changed[which.min(dist[changed])]]])
  }
  cands[[which.min(dist)]]
}

codon_aa <- function(codon) {
  codon_table()[[toupper(codon)]]
}

codon_table <- function() {
  c(
    TTT = "F", TTC = "F", TTA = "L", TTG = "L",
    TCT = "S", TCC = "S", TCA = "S", TCG = "S",
    TAT = "Y", TAC = "Y", TAA = "*", TAG = "*",
    TGT = "C", TGC = "C", TGA = "*", TGG = "W",
    CTT = "L", CTC = "L", CTA = "L", CTG = "L",
    CCT = "P", CCC = "P", CCA = "P", CCG = "P",
    CAT = "H", CAC = "H", CAA = "Q", CAG = "Q",
    CGT = "R", CGC = "R", CGA = "R", CGG = "R",
    ATT = "I", ATC = "I", ATA = "I", ATG = "M",
    ACT = "T", ACC = "T", ACA = "T", ACG = "T",
    AAT = "N", AAC = "N", AAA = "K", AAG = "K",
    AGT = "S", AGC = "S", AGA = "R", AGG = "R",
    GTT = "V", GTC = "V", GTA = "V", GTG = "V",
    GCT = "A", GCC = "A", GCA = "A", GCG = "A",
    GAT = "D", GAC = "D", GAA = "E", GAG = "E",
    GGT = "G", GGC = "G", GGA = "G", GGG = "G"
  )
}

class_to_consequence <- function(class) {
  switch(toupper(na_blank(class)),
    M = "missense_variant",
    S = "synonymous_variant",
    N = "stop_gained",
    F = "frameshift_variant",
    I = "inframe_insertion",
    P = "splice_region_variant",
    D = "inframe_deletion",
    "coding_sequence_variant"
  )
}

class_to_impact <- function(class) {
  switch(toupper(na_blank(class)),
    N = "HIGH",
    F = "HIGH",
    M = "MODERATE",
    I = "MODERATE",
    D = "MODERATE",
    S = "LOW",
    "MODIFIER"
  )
}

na_blank <- function(x) {
  x <- as.character(x %||% "")
  if (!length(x) || is.na(x[[1]])) "" else x[[1]]
}
