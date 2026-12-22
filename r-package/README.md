# PlantOmicsBrowser R package and Shiny

This directory is developed on the `plantomicsbrowser-r-shiny` branch. It contains the gene-level R package, local Shiny app, and online Shiny app.

The full-featured local desktop genome browser stays on the `plantomicsbrowser` branch and is started with `./start.sh`. The two runtimes are separate: this R/Shiny stack does not launch the Node browser, and the desktop browser does not load the R package.

## Four entry points

| Product | How to start | Scope |
| --- | --- | --- |
| Local desktop browser | `./start.sh` on `plantomicsbrowser` | Full genome browsing, local tracks, RiceVarMap / ClinVar, protein view |
| R package | `library(PlantOmicsBrowser)` | `ricevarmap_url()`, `upload_view()` call the native API and return a view link |
| Local Shiny | `run_app(mode = "local")` | Native RiceVarMap view, plus local file upload |
| Online Shiny | `run_app(mode = "online")` | Same native view; uploads stay within 5 MB and 5,000 records |

See [`PlantOmicsBrowser/README.md`](PlantOmicsBrowser/README.md) for install steps and the `RPS5` example.
