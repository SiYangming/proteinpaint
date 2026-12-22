#' PlantOmicsBrowser: upload variants and open the native RiceVarMap view
#'
#' Call the native PlantOmicsBrowser API, upload a single-gene mutation table
#' or VCF, and return a view link. Shiny embeds that native protein view.
#' Online mode accepts only a single-gene mutation table or a VCF no larger
#' than 5 MB and 5,000 records.
#'
#' @keywords internal
"_PACKAGE"

## usethis namespace: start
#' @importFrom jsonlite fromJSON
## usethis namespace: end
NULL

ONLINE_MAX_BYTES <- 5 * 1024^2
ONLINE_MAX_RECORDS <- 5000L
