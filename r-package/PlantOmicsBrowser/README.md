# PlantOmicsBrowser R package

Upload a single-gene mutation table or VCF to the native PlantOmicsBrowser and return a RiceVarMap view link. Shiny embeds that native protein view.

The desktop application is `desktop/PlantOmicsBrowser.app`. It starts the local server when needed and shows the original browser page.

## Install

```r
install.packages(c("shiny", "jsonlite", "RSQLite"))
install.packages("r-package/PlantOmicsBrowser", repos = NULL, type = "source")
```

Optional: set `POB_TPMASTERDIR` to a local ProteinPaint `tp` directory so gene lookup can use the full rice annotation. The bundled database covers the `RPS5` example.

Runnable Shiny scripts are in [`../examples/`](../examples/README.md).

## Native view

Open the desktop app first. These functions call that server.

```r
library(PlantOmicsBrowser)

ricevarmap_url("RPS5")

uploaded <- upload_view(
  system.file("extdata", "rps5_mutations.tsv", package = "PlantOmicsBrowser"),
  gene = "RPS5"
)
uploaded$url
```

`ricevarmap_url()` opens the official RiceVarMap protein view. `upload_view()` writes the variants where the native server can read them and returns a view link for that gene.

## Shiny

Shiny embeds the same native RiceVarMap page. Show opens the official track. Upload or Load example adds the supplied variants and shows the returned link.

```r
run_app(mode = "local")
run_app(mode = "online")
```

Online mode accepts only a single-gene mutation table, or a VCF no larger than 5 MB and 5,000 records. Oversized or multi-gene files are rejected. Use the local desktop browser or `run_app(mode = "local")` instead.
