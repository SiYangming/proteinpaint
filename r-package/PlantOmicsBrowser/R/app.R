#' Run the PlantOmicsBrowser Shiny app
#'
#' @param mode `"local"` can upload local files. `"online"` enforces the
#'   5 MB / 5,000-record / single-gene limits.
#' @param ... Passed to [shiny::runApp()]. If `port` is set and a previous
#'   PlantOmicsBrowser Shiny is already listening there, that process is stopped
#'   so this call can start the updated app.
#' @export
run_app <- function(mode = c("local", "online"), ...) {
  mode <- match.arg(mode)
  if (!requireNamespace("shiny", quietly = TRUE)) {
    stop("package 'shiny' is required to run the app", call. = FALSE)
  }
  dots <- list(...)
  if (!is.null(dots$port)) release_app_port(dots$port)
  max_bytes <- if (identical(mode, "online")) ONLINE_MAX_BYTES else 1024^3
  options(shiny.maxRequestSize = max_bytes)
  Sys.setenv(POB_SHINY_MODE = mode)
  app_dir <- system.file("shiny", package = "PlantOmicsBrowser")
  if (!nzchar(app_dir)) stop("Shiny app directory is missing from the installed package", call. = FALSE)
  shiny::runApp(app_dir, ...)
}

release_app_port <- function(port) {
  port <- as.integer(port)
  if (length(port) != 1L || is.na(port) || port < 1L) return(invisible(NULL))
  pids <- listening_pids(port)
  if (!length(pids)) return(invisible(NULL))
  pids <- setdiff(pids, Sys.getpid())
  for (pid in pids) {
    cmd <- process_command(pid)
    if (!grepl("(^|/)(R|Rscript|exec/R)( |$)", cmd)) {
      stop("port ", port, " is already in use by process ", pid, call. = FALSE)
    }
    tools::pskill(pid)
  }
  for (i in seq_len(20L)) {
    if (!length(listening_pids(port))) return(invisible(NULL))
    Sys.sleep(0.25)
  }
  stop("port ", port, " is still in use", call. = FALSE)
}

listening_pids <- function(port) {
  lsof <- Sys.which("lsof")
  if (!nzchar(lsof)) return(integer())
  out <- suppressWarnings(shell_exec(
    lsof,
    c("-nP", sprintf("-iTCP:%d", port), "-sTCP:LISTEN", "-t"),
    stdout = TRUE,
    stderr = FALSE
  ))
  status <- attr(out, "status")
  if (!is.null(status) && !identical(as.integer(status), 0L)) return(integer())
  pids <- suppressWarnings(as.integer(out))
  unique(pids[!is.na(pids)])
}

process_command <- function(pid) {
  out <- suppressWarnings(shell_exec(
    "ps",
    c("-p", as.character(pid), "-o", "command="),
    stdout = TRUE,
    stderr = FALSE
  ))
  paste(out, collapse = " ")
}
