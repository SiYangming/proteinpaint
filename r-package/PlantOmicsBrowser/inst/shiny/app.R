mode <- Sys.getenv("POB_SHINY_MODE", unset = "local")
if (!mode %in% c("local", "online")) mode <- "local"
online <- identical(mode, "online")
base_url <- PlantOmicsBrowser::native_base_url()

ui <- shiny::fluidPage(
  shiny::titlePanel("RiceVarMap"),
  shiny::sidebarLayout(
    shiny::sidebarPanel(
      shiny::helpText(
        "This is the native RiceVarMap protein view. Show opens the official track. Upload a mutation table or VCF to add your variants on the same view."
      ),
      shiny::textInput("gene", "Rice gene", value = "RPS5"),
      shiny::fileInput("upload", "Upload mutation table or VCF", accept = c(".tsv", ".txt", ".csv", ".vcf", ".gz")),
      shiny::textInput("link", "Or open a view link", value = ""),
      shiny::actionButton("show", "Show RiceVarMap", class = "btn-primary"),
      shiny::actionButton("load_example", "Load example")
    ),
    shiny::mainPanel(
      shiny::uiOutput("status"),
      shiny::uiOutput("frame")
    )
  )
)

server <- function(input, output, session) {
  view_url <- shiny::reactiveVal(PlantOmicsBrowser::ricevarmap_url("RPS5", base_url = base_url))
  error_text <- shiny::reactiveVal(NULL)

  shiny::observeEvent(input$show, {
    error_text(NULL)
    tryCatch({
      link <- trimws(input$link %||% "")
      gene <- trimws(input$gene %||% "")
      if (nzchar(link)) {
        view_url(link)
      } else if (!is.null(input$upload)) {
        uploaded <- PlantOmicsBrowser::upload_view(
          input$upload$datapath,
          gene = gene,
          genome = "OsIRGSP1058",
          filename = input$upload$name,
          mode = if (online) "online" else "local",
          base_url = base_url
        )
        view_url(uploaded$url)
      } else {
        view_url(PlantOmicsBrowser::ricevarmap_url(gene, base_url = base_url))
      }
    }, error = function(e) error_text(conditionMessage(e)))
  })

  shiny::observeEvent(input$load_example, {
    error_text(NULL)
    shiny::updateTextInput(session, "gene", value = "RPS5")
    shiny::updateTextInput(session, "link", value = "")
    tryCatch({
      example <- system.file("extdata", "rps5_mutations.tsv", package = "PlantOmicsBrowser")
      uploaded <- PlantOmicsBrowser::upload_view(
        example,
        gene = "RPS5",
        genome = "OsIRGSP1058",
        name = "RPS5 example",
        mode = if (online) "online" else "local",
        base_url = base_url
      )
      view_url(uploaded$url)
    }, error = function(e) error_text(conditionMessage(e)))
  })

  output$status <- shiny::renderUI({
    err <- error_text()
    if (!is.null(err)) {
      return(shiny::div(style = "color:#b00020;white-space:pre-wrap;margin-bottom:12px;", err))
    }
    shiny::div(style = "margin-bottom:12px;", shiny::tags$a(href = view_url(), target = "_blank", view_url()))
  })

  output$frame <- shiny::renderUI({
    shiny::tags$iframe(
      src = view_url(),
      style = "width:100%;height:820px;border:0;background:#fff;"
    )
  })
}

`%||%` <- function(x, y) if (is.null(x) || length(x) == 0 || (length(x) == 1 && is.na(x))) y else x

shiny::shinyApp(ui, server)
