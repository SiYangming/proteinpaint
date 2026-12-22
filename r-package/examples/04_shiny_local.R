# 本地 Shiny。可读本机路径，较大 VCF 会按所选基因切片。
#   Rscript r-package/examples/04_shiny_local.R
#
# 打开后是原生 RiceVarMap 页面。
# Show RiceVarMap 查看官方轨道。Load example 上传 RPS5 示例并给出展示链接。

library(PlantOmicsBrowser)

example_path <- system.file("extdata", "rps5_mutations.tsv", package = "PlantOmicsBrowser")
message("Local Shiny: http://127.0.0.1:3838")
message("Example table: ", example_path)
run_app(mode = "local", host = "127.0.0.1", port = 3838, launch.browser = TRUE)
