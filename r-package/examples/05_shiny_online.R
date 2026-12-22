# 在线 Shiny。只接受单基因突变表，或不超过 5 MB 且不超过 5000 条记录的 VCF。
#   Rscript r-package/examples/05_shiny_online.R
#
# 页面同样是原生 RiceVarMap。上传超过 5 MB 或 5000 条记录时会拒绝，
# 并提示改用本地桌面浏览器或 run_app(mode = "local")。

library(PlantOmicsBrowser)

message("Online Shiny: http://127.0.0.1:3839")
run_app(mode = "online", host = "127.0.0.1", port = 3839, launch.browser = TRUE)
