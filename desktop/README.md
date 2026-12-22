# 桌面应用

`PlantOmicsBrowser.app` 是独立应用窗口，使用原来的基因组浏览器界面。它不会再打开系统浏览器。

双击应用后，如果本机服务还没启动，窗口会自己启动服务，然后在应用里显示原来的页面。已经在运行时，窗口直接连到现有服务。

```bash
open desktop/PlantOmicsBrowser.app
```

数据目录仍是仓库旁的 `../tp`，或环境变量 `PP_TPMASTERDIR`。Node.js 需要 24 或更新版本。

Shiny 使用同一套原生 RiceVarMap 页面，见 `r-package/examples/`。
