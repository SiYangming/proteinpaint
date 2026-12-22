# R 包与 Shiny 示例

先安装包：

```r
install.packages("r-package/PlantOmicsBrowser", repos = NULL, type = "source")
```

在仓库根目录运行：

```bash
Rscript r-package/examples/04_shiny_local.R
Rscript r-package/examples/05_shiny_online.R
```

这两个脚本启动 Shiny，页面是原生 RiceVarMap。R 里用 `ricevarmap_url()` 和 `upload_view()` 调用原生接口并拿到展示链接。
