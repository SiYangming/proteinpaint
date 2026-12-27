# PlantOmicsBrowser 全量数据切换与依赖升级调研报告

- 实施目录：`/Users/siyangming/Desktop/genomics-data/proteinpaintbrowser`
- 数据目录（只读引用）：`/Users/siyangming/Desktop/genomics-data/tp`
- 计划依据：`/Users/siyangming/Desktop/PlantOmicsBrowser/.trae/documents/plantomicsbrowser-full-tp-upgrade-plan.md`
- 完成日期：2026-12-18
- 运行版本：`@sjcrh/proteinpaint@2.235.0`，Node `v24.24.0`，npm `11.21.3`

---

## 1. 调研范围与原项目结构

### 1.1 调研范围

1. 本地运行数据源：原裁剪版 `data/tp`（约 1.3M、18 个文件，仅 minimal genome/refGene/genes db）切换为 `../tp` 全量数据（约 7.9G，主目录 `anno`、`dataset`、`files`、`genomes`、`hg19`、`hg38`、`tools`、`utils`，maxdepth 3 约 158 个文件）。
2. 代码与依赖：全 workspace 的 JavaScript/TypeScript 源码、构建链路（client esbuild、front webpack、server esbuild）、测试与 lint 工具、服务启动脚本。
3. 优化目标：运行速度和效率、可移植性、可开发性、最新技术采用；约束是**现有功能不缺失**、内部 `@sjcrh/*` 固定版本不升级、开发与 Shell 操作仅限 `proteinpaintbrowser`（`../tp` 只读）。

### 1.2 原项目结构

根 `package.json` 的 npm workspaces（按依赖图方向排序）：

```
augen, shared/*, rust, python, R, server, client, front, container/server, container/full
```

关键目录与职责：

| 目录 | 职责 |
| --- | --- |
| `client/` | 前端绘图与交互库（`plots/*`、`termdb`、`dom` 等），esbuild 打包为 `client/dist`，单元测试在浏览器中由 tape + puppeteer 驱动 |
| `front/` | 门户页面静态资源与 webpack 打包入口，输出到 `front/public/bin` |
| `server/` | Express 服务端，esbuild 打包 `src/app.ts` 为 `src/app.js`，`server/start.js` 启动 |
| `public/` | 静态根目录：`index.html` 引用 `./bin/proteinpaint.js`；`cards`、`front.app.js`、`front.html` 是指向 `front/` 的 symlink；`bin/` 为构建产物 |
| `shared/` | 前后端共用类型与工具（`types`、`utils` 等） |
| `augen/` | 文档/规格生成工具（`readme.sh` 输出 `public/docs/readme.json`） |
| `container/` | 容器入口与 shell 脚本测试 |
| `python/`、`R/`、`rust/` | 可选分析后端（需本机具备运行环境，缺失时服务启动告警但不阻塞） |

---

## 2. 全量 tp 数据切换

### 2.1 旧裁剪数据 vs 全量数据

| 项目 | 旧 `data/tp` | 新 `../tp` |
| --- | --- | --- |
| 体积 | 约 1.3M | 约 7.9G |
| 文件数（maxdepth 3） | 18 | 约 158 |
| 主要内容 | minimal genome、`refGene.hg38/hg19.gz`、最小 genes db | `anno/`（genes db、msigdb、proteindomain.db、refGene/GENCODE 等）、`dataset/`、`files/`、`genomes/`、`hg19/`、`hg38/`、`tools/`、`utils/` |
| 配置方式 | `tpmasterdir:"data/tp"` + `file:"./genome/*.js"` + 手动声明 RefGene tracks + 多个 null 覆盖项 | `tpmasterdir:"../tp"` + `file:"../tp/dataset/*.js"`，tracks/geneset 由 genome 声明自动加载 |

用户已确认：**仅切换全量 tp**，不接入 `genomics-data/proteinpaint` 的 NextGen demo fixtures（因此 `datasets` 保持 `[]`）。

### 2.2 `serverconfig.json` 变更

| 配置项 | 旧值 | 新值 |
| --- | --- | --- |
| `genomes[].file` | `./genome/hg38.js` 等 | `../tp/dataset/hg38.js`、`../tp/dataset/hg19.js`、`../tp/dataset/OsIRGSP1058.js` |
| `tpmasterdir` | `data/tp` | `../tp` |
| `features.disableFileCache` | `true` | `false`（启用文件缓存；`datasets:[]` 时实际运行请求不走文件缓存，见 6.4） |
| 每 genome `updateAttr` | 含 `defaultcoord`、`majorchr`、`minorchr`、`tracks`（RefGene）、`proteindomain/repeatmasker/fimo_motif/termdbs = null` 等 | 仅保留 `defaultcoord`（hg38 TP53 chr17 7600000–7750000；hg19 TP53 7540000–7690000；rice chr1 1–150000） |
| 其他 | `nosnp`、`nohicenzyme`、`nohicdomain` 等覆盖项 | 移除，交由全量 genome 数据声明 |
| 不变项 | `debugmode:false`、`defaultgenome:hg38`、`datasets:[]`、`URL:http://localhost:3456`、`port:3456`、`backend_only:false`、`allow_env_overrides:true`、`allowedEmbedders:["*"]`、`ssl:false`、`cachedir:"cache"` | 保持不变 |

### 2.3 全量数据加载结果

启动后 `/genomes` 返回 `hg38`、`hg19`、`OsIRGSP1058`。

| Genome | 加载统计（gene db） | 启动耗时 | geneset | tracks（自动加载） |
| --- | --- | --- | --- | --- |
| `hg38` | 94863 genes / 391482 isoforms / 127663 aliases / 139742 canonical isoforms | 约 1097–1240 ms | 1 个：`Cancer Gene Census` | `RefGene`、`GENCODE v48`、`RepeatMasker` |
| `hg19` | 49550 genes / 310905 isoforms / 60198 aliases / 0 canonical | 约 690–757 ms | 无 | — |
| `OsIRGSP1058`（rice） | 35326 genes / 42584 isoforms / 0 aliases / 0 canonical | 约 129–185 ms | 无 | — |

启动日志同时出现 MSigDB `anno/msigdb/db_2023.2.Hs` 初始化（`msigdb initiated as hg38-level geneset db`）与 proteindomain.db 连接。

### 2.4 启动方式与健康检查

- 启动：`./start.sh` 前台 `exec node server/start.js`，写入 `run/pp.pid`。
- 重要：通过交互式 shell 用 `nohup ./start.sh &` 启动时，命令会话结束后进程组会被回收；应使用后台任务方式（例如本环境中的 Shell `run_in_background:true`，或 systemd/launchd/supervisor 等守护进程）保持服务常驻。
- 停止：`./stop.sh`（读取 `run/pp.pid`）。
- 健康检查：`./healthcheck.sh`（支持 `PP_PORT` / `PP_HEALTH_URL`，默认检查 `http://127.0.0.1:3456/healthcheck`）。

---

## 3. 代码与依赖分析

### 3.1 现状问题清单（升级前）

1. **数据源裁剪**：旧 `data/tp` 只有最小骨架，genome 的 geneset/tracks 被 `serverconfig` 手动覆盖为 null 或手工 RefGene，无法展示全量 genome 自带注释与 geneset。
2. **构建链路分散且慢**：
   - 客户端构建 `client/esbuild.config.mjs` 未 `await ctx.rebuild()`（异常错误态风险；另有 `ENV == 'dev' || 'prod'` 恒真分支）。
   - 前端 `front` webpack 每次生产构建 ~18.2s（无缓存）。
   - server source map 无条件开启，生产包与构建耗时偏大。
   - 根目录缺少一键本地构建脚本；`front/package.json` 的 `client-dist` 命令缺少 `[ ]` 条件判断。
3. **依赖版本陈旧或断代**：Express 4、Babel 7、webpack 5.90、ol 10.0、three 0.152、debounce 1.x、ky 1.x、better-sqlite3 12、prettier 2、tape 5.2、TypeScript 5.6、ESLint 9 系等；部分包（`html-webpack-plugin`、`postcss-import`、`install`、`@typescript-eslint/eslint-plugin`、`tough-cookie`）在源码中已无引用。
4. **源码对新依赖 API 的兼容问题**（升级后需迁移）：Express 5 路由通配符与 `req.query` 只读、Babel 8 移除 `bugfixes`/`plugin-syntax-dynamic-import`、webpack-cli 7 的 ESM 配置下 `__filename`、Three 0.187 移除 `examples/jsm` 字体路径、OL 10.11 `grid.getExtent()` 可为 null、debounce 4 改为默认导出且语义变化、`@gmod/bam` 错误文案大小写、d3-regression 2 泛型、类型收紧等。
5. **可移植性不足**：`start.sh` 硬编码 `data/tp`、只认 `.runtime/bin/node` 且不校验 Node 版本、不校验数据路径和缓存目录可写性；无法通过环境变量切换数据源/缓存/端口。
6. **可开发性不足**：缺少统一 `typecheck`、`build:local`；webpack 构建无 filesystem cache，改一行代码要等 ~18s；测试产物（coverage、tape bundle 等）散落源码目录。

### 3.2 技术与架构评估

- **架构合理，保留**：静态 ES module + 预打包工具、Express 路由分层、workspace 依赖图、tape/puppeteer 浏览器单测，这些是 ProteinPaint 生态的既有约束，全量重写会破坏内部 `@sjcrh/*` 协作与功能等价性，故保持架构。
- **真正的效率瓶颈**：不在运行时 Node 服务，而在前端 webpack 冷构建（~18s）与数据加载（全量 gene db 约 1–1.3s，属于数据规模带来的必然成本）；运行期接口均在毫秒级（见 6.3）。
- **可移植性瓶颈**：启动脚本写死路径和 Node 位置，缺少输入校验。

---

## 4. 技术升级与源码迁移

### 4.1 升级矩阵

> 原则：内部 `@sjcrh/*` 固定版本不升级；仅升级第三方依赖并迁移源码；所有升级后构建、typecheck、单测与 smoke 验证通过。

#### 根目录（devDependencies）

| 包 | 旧版本 | 新版本 |
| --- | --- | --- |
| typescript | 5.6.3 | 5.9.3 |
| @types/node | 20.2.4 | 24.19.5 |
| @types/tape | 5.6.4 | 5.8.1 |
| @types/d3 | 7.4.0 | 7.4.3 |
| eslint | 10.8.1 | 10.17.0 |
| typescript-eslint | 8.67.0 | 8.76.0 |
| eslint-config-prettier | 10.1.8 | 10.2.0 |
| globals | 17.11.0 | 17.15.0 |

同时 `package.json` 新增 `engines`（`node >= 24`、`npm >= 11`）和脚本 `build:local`、`typecheck`。

#### client

| 包 | 旧版本 | 新版本 |
| --- | --- | --- |
| @babel/core / 插件 / 预设 | 7.9 / 7.21 | 8.1（新增 `@babel/runtime ^8.1.8`） |
| babel-loader | 8.2.2 | 10.1.1 |
| webpack | 5.90.3 | 5.114.0 |
| webpack-cli | 4.10.0 | 7.3.3 |
| css-loader | 6.7.1 | 7.1.5 |
| style-loader | 3.3.1 | 4.0.0 |
| source-map-loader | 4.0.1 | 5.0.0 |
| postcss | 8.4.41 | 8.5.35 |
| d3 | 7.6.1 | 7.9.2 |
| d3-beeswarm | 0.0.4 | 0.0.5 |
| d3-regression | 1.3.10 | 2.2.0 |
| debounce | 1.2.0 | 4.0.0 |
| ol | 10.0.0 | 10.11.0 |
| ol-ext | 4.0.21 | 4.0.39 |
| three | 0.152.2 | 0.187.0 |
| puppeteer | 25.8.0 | 26.3.0 |
| prettier | 2.8.8 | 3.10.3 |
| tape | 5.2.2 | 5.11.0 |
| monocart-coverage-reports | 2.12.1 | 3.3.2 |
| svg2pdf.js | 2.5.0 | 2.9.0 |
| highlight.js | ~11.2.0 | ^11.13.0 |
| hyparquet | 1.26.1 | 1.35.2 |
| hyparquet-compressors | 1.1.1 | 1.1.5 |
| @types/ol-ext | 3.4.0 | 3.6.8 |
| @types/semver | 7.7.1 | 7.8.0 |
| buffer（新增） | — | ^6.0.3 |
| 移除 | `html-webpack-plugin`、`postcss-import`、`install`、`@typescript-eslint/eslint-plugin` | — |

#### server

| 包 | 旧版本 | 新版本 |
| --- | --- | --- |
| @babel/*（含 register/runtime） | 7.9 / 7.14 / 7.21 | 8.1（register/runtime 8.1.8） |
| express | 4.17.1 | 5.3.0 |
| express-session | 1.18.1 | 1.19.0 |
| express-basic-auth | 1.1.5 | 1.2.1 |
| body-parser | 1.15.2 | 2.4.0 |
| compression | 1.6.2 | 1.8.2 |
| cookie-parser | 1.4.5 | 1.4.7 |
| better-sqlite3 | 12.4.1 | 13.2.0 |
| ky | 1.2.1 | 2.3.0 |
| generic-filehandle2 | 2.5.1 | 2.7.3 |
| @gmod/bam | 10.1.0 | 10.3.1 |
| @gmod/bbi | 12.0.0 | 12.3.0 |
| @gmod/bgzf-filehandle | 6.8.2 | 6.8.5 |
| @gmod/indexedfasta | 5.0.13 | 5.0.14 |
| @gmod/tabix | 3.12.0 | 3.13.2 |
| secure-json-parse | 4.1.0 | 4.1.1 |
| skia-canvas | ~4.0.0 | ~4.0.2 |
| tiny-async-pool | 1.2.0 | 2.1.0 |
| d3 | 7.6.1 | 7.9.2 |
| deep-object-diff | 1.1.0 | 1.1.9 |
| esbuild | ^0.28.1 | ^0.28.2 |
| tsx | 4.7.1 | 4.23.16 |
| node-watch | 0.7.1 | 0.7.4 |
| c8 | 10.1.3 | 12.0.0 |
| typescript | 5.6.3 | 5.9.3 |
| prettier | 2.8.8 | 3.10.3 |
| tape | 5.2.2 | 5.11.0 |
| @types/better-sqlite3 | 7.6.13 | 9.6.0 |
| @types/node | 20.11.24 | 24.19.5 |
| @types/express | ^5.0.0 | ^5.0.6 |
| @types/express-session | 1.18.1 | 1.19.0 |
| 移除 | `@types/tough-cookie`、`tough-cookie`、`@typescript-eslint/eslint-plugin`、`@babel/plugin-syntax-dynamic-import` | — |

#### front 与其他 workspace

| Workspace | 变更 |
| --- | --- |
| front | `webpack ^5.76.0 → ^5.114.0`、`webpack-cli ^4.9.2 → ^7.3.3`、新增 `buffer ^6.0.3` |
| shared/utils | `secure-json-parse 4.1.0 → 4.1.1` |
| shared/types | `typescript → 5.9.3` |
| augen | `esbuild 0.28.1 → 0.28.2`、`express 4.17.1 → 5.3.0`、`tape 5.2.2 → 5.11.0`、`tsx 4.7.1 → 4.23.16` |
| container 三个 package.json | 未变更 |

### 4.2 源码迁移与兼容修复

| 文件 | 变更 | 原因 |
| --- | --- | --- |
| `server/src/app.ts` | `app.set('query parser','extended')`；增加中间件以 `Object.defineProperty` 将 `req.query` 设为可写 | Express 5 默认 query 解析与 Express 4 不同，且 `req.query` 为只读 getter，旧代码会重写 `req.query` |
| `client/test/puppet.js` | 通配路由由 `'*'` 改为 `'/{*splat}'` | Express 5 path-to-regexp v8 语法变更（缺参数名报 `PathError`） |
| `client/esbuild.config.mjs` | `await ctx.rebuild()`；修复 `ENV == 'dev' || ENV == 'prod'` | 原逻辑恒真且未等待重建完成 |
| `front/webpack.config.js`、`client/webpack.tape.config.mjs` | ESM 配置改用 `import.meta.filename` / `import.meta.dirname` 并配置 filesystem cache | webpack-cli 7 / ESM 下 `__filename` 未定义 |
| `babel.config.json`、`client/.babelrc` | 移除 `bugfixes` 选项与 `@babel/plugin-syntax-dynamic-import` | Babel 8 已内置/移除 |
| `client/plots/scatter/model/regression.ts` | `regressionLinear<Point>()`、`regressionPoly<Point>()` | d3-regression 2.x 泛型签名变化 |
| `client/plots/scatter/viewmodel/scatterViewModel3D.ts` + 新增 `helvetiker_regular.typeface.json` | 字体 JSON vendored 到本目录，改为相对路径 import | Three 0.187 移除 `examples/jsm` 字体导出路径 |
| `client/plots/w2/view/View.ts`、`client/plots/w2/wsi.direct.ts` | 对 `grid.getExtent()` 返回 null 加守卫（视图报错并 return / direct 抛错） | OpenLayers 10.11 类型允许 null |
| `client/plots/disco/label/test/LabelsMapper.unit.spec.ts` | 改用 `structuredClone` | jsdom 测试环境兼容 |
| debounce 4 迁移（`client/dom/GeneSetEdit/GenesMenu.ts`、`client/dom/genesearch.ts`、`client/dom/search.ts`、`client/dom/tables/TableBase.ts`、`client/plots/brainImaging.ts`、`client/src/block.js`、`client/src/block.mds.svcnv.clickitem.js`、`client/src/gene.js`、`client/termdb/search.js`、`client/termsetting/handlers/qualitative.ts`） | 全部改为默认导入 `import debounce from 'debounce'`；并修复 `client/dom/search.ts` 与 `client/termsetting/handlers/qualitative.ts` 中原本 `debounce(this.addSearchItems(), 400)` / `debounce(this.onKeyUp(group), 1000)` 立即执行的错误，改为先创建 debounced 函数再在事件中调用 | debounce 4 为默认导出且返回值/用法变化 |
| `server/src/bcf.ts:263` | `let carry: Buffer = Buffer.alloc(0)` | 新版 `@types/node` Buffer 类型收紧 |
| `server/src/tools/test/standIns.ts` | 日志改为单次写整行并处理零参数（`IFS` 读取、`\037` 分隔） | 并发子进程写日志交错导致单测解析失败 |
| `server/src/test/bamFile.unit.spec.ts` | 错误文案匹配改为 `/not a BAM file/i` | `@gmod/bam` 10.3 错误文案大小写变化 |
| `client/package.json`、`front/package.json` | client 新增 `buffer`；front 修复 `client-dist` 的 `if [ ! -d ../client/dist ]` 条件 | esbuild 解析 `buffer`；shell 语法修复 |

### 4.3 构建与开发体验优化

- 新增 `scripts/build-local.mjs`（`npm run build:local`）：固定 PATH 注入 `.runtime/bin` 与 `node_modules/.bin`，依次执行
  1. client build（`ENV=prod` esbuild）
  2. front webpack 构建（先清理 `front/public/bin`，`NODE_ENV=production`）
  3. 同步 `front/public/bin` → `public/bin`（rm + cp，保留时间戳，打印文件数）
  4. server build（`server/build.sh`，esbuild 生成 `server/src/app.js`）
  每步打印耗时，任一步失败非零退出。
- webpack filesystem cache：`front` 缓存目录 `node_modules/.cache/webpack-front`、`client` tape 缓存目录 `node_modules/.cache/webpack-tape`，`buildDependencies.config` 指向配置文件，改配置会自动失效。
- `server/build.sh`：默认关闭 source map，仅 `PP_SOURCE_MAPS=1` 时加 `--sourcemap`。
- 新增 `npm run typecheck`（`client tsc` + `server typecheck`）。
- `start.sh` 可移植性改造：
  - 环境变量：`PP_PORT` / `PORT`（校验 1–65535 整数）、`PP_TPMASTERDIR`（默认 `$ROOT/../tp`）、`PP_CACHEDIR`（默认 `$ROOT/cache`）、`PP_PUBLIC_URL`、`NODE_BIN`、`PP_SOURCE_MAPS=1`。
  - Node 选择顺序：合法 `NODE_BIN` → `$ROOT/.runtime/bin/node` → `PATH` 中 `node`，均要求主版本 ≥ 24，否则报错退出。
  - 数据校验：`tpmasterdir` 存在且包含 `dataset/hg38.js`、`dataset/hg19.js`、`dataset/OsIRGSP1058.js`；`cachedir` 可创建且可写。
  - 合并外部 `PP_SERVERCONFIG_OVERRIDES`（保留用户已有覆盖项）。
  - 端口/URL 注入通过 `PP_SERVERCONFIG_OVERRIDES` 传给 `server/start.js`。
- 测试产物与源码隔离：清理开发/测试残留（见第 7 节）。

---

## 5. 最新技术采用情况

### 5.1 已采用

| 方向 | 采用情况 |
| --- | --- |
| Node 运行时 | 升级到 Node 24（`engines` 声明 `>=24`、`npm >=11`），校验脚本与依赖（`@types/node 24`）同步 |
| Web 框架 | Express 4 → Express 5（含 query parser 兼容层、path-to-regexp v8 路由语法） |
| 编译工具链 | Babel 8、webpack 5.114 + filesystem cache、esbuild 0.28、tsx 4.23 |
| 类型系统 | TypeScript 5.9.3、`@types/*` 对齐 Node 24；typescript-eslint 8.76 + ESLint 10 |
| 数据/几何库 | Three 0.187（3D 散点）、OpenLayers 10.11（WSI/地图）、d3 7.9、hyparquet 1.35、better-sqlite3 13 |
| 网络/工具 | ky 2、generic-filehandle2 2.7、prettier 3、c8 12、tape 5.11 |
| 质量工具 | 统一 `npm run typecheck`、ESLint 10、`build:local` 一键构建 |

### 5.2 评估后暂未采用及原因

| 技术 | 结论 | 原因 |
| --- | --- | --- |
| TypeScript 7（原生 Go 编译器） | 暂不采用 | 发布/生态兼容期，typescript-eslint、tsc 项目引用与内部 `@sjcrh/*` 工具对 TS7 适配未稳定；当前 TS 5.9 已满足需求 |
| 重写为 React / Vue | 不采用 | 现有 client 为命令式图形/图表库（大量 DOM/Canvas/OL/Three 直接操作），重写风险高且会破坏功能等价与内部共享包协作 |
| 前端立即切换 Vite / Rspack / Turbopack | 暂不采用 | `front` 仅负责一次性入口打包，启用 webpack filesystem cache 后热构建约 1.5s；迁移需改动构建入口与 esbuild 混用链路，收益有限、风险较大，可后续单独评估 |
| pnpm / Bun | 未切换 | workspace 与 `npm` lock 结构深度绑定，内部包与 native 模块安装流程已按 npm 验证，切换会扩大改动面 |

---

## 6. 运行效率、可移植性、可开发性实测

### 6.1 构建效率

| 指标 | 升级前基线 | 升级后实测 |
| --- | --- | --- |
| client esbuild 构建 | 约 1114ms（rebuild） | 约 1694ms（完整生产构建） |
| front webpack 冷缓存 | 18241ms（compiled，含 2 warnings） | 约 13.7s 首次冷缓存；最终产物 619 文件（3 warnings） |
| front webpack 热缓存（filesystem cache） | 无缓存 | 1571ms（compiled 808ms） |
| server esbuild | 约 22ms + 6ms（两步） | 1920ms（含 npm 启动与打包 `app.ts`） |
| `npm run build:local` 全量（热缓存） | 无此脚本 | 总耗时 real 约 **6.29s** |

构建产物校验：`public/bin` 与 `front/public/bin` 均为 619 个文件且 `diff -rq` 完全一致；`public/bin/test` 已不存在（测试产物不再混入发布目录）；`public/cards`、`public/front.app.js`、`public/front.html` 三个 symlink 完好；`public/index.html` 仍引用 `./bin/proteinpaint.js`。

### 6.2 服务启动（全量 tp）

- 最终稳定日志：hg38 1097ms、hg19 757ms、OsIRGSP1058 185ms（gene db 加载）；随后 `server code loaded`、cache monitor 启动、`Validation succeeded.`、`STANDBY AT PORT 3456`。
- 与旧裁剪数据的启动约 2.9s 相比，全量数据启动耗时增加（约 4–5s 量级），主要来自 gene db/msigdb/proteindomain 的加载，属于数据规模差异而非回归；初始化完成后运行期接口均为毫秒级。
- 启动时缓存清理扫描 23 个缓存子目录，当前均为 0 文件（见 6.4）。

### 6.3 运行期接口耗时（3456 端口，各测 5 次）

| 端点 | 状态 | 耗时范围 | 响应大小 |
| --- | --- | --- | --- |
| `/healthcheck` | 200 | 1.4–8.4 ms | 866 B |
| `/`（门户 HTML） | 200 | 1.1–2.2 ms | 560 B |
| `/genomes` | 200 | 1.4–26.7 ms（中位约 2.3ms） | 27954 B |
| `/bin/proteinpaint.js` | 200 | 2.5–4.6 ms | 1141047 B（约 1.1 MB） |
| `/cardsjson` | 200 | 1.2–5.1 ms | 33 B |

### 6.4 缓存行为说明

- `serverconfig.json` 已设 `features.disableFileCache: false`。
- 启动后在根 `cache/` 创建了 23 个子目录（`bam`、`bedj`、`de`、`diffLR`、`dm`、`dmr`、`ds`、`extApiResponse`、`ftp`、`gdcCounts`、`geneBodyMeth`、`grin2`、`gsea`、`http`、`https`、`massSession`、`massSessionTrash`、`samplelst`、`sessionsByCred`、`snpgt`、`topve`、`wsitiles` 等），但 `find cache -type f` 为 **0**。
- 原因：当前 `datasets: []`，本次验证的接口（genome/gene 查询等）不经过需要落盘缓存的数据集分析路径；文件缓存管理逻辑由 `server/src/test/CacheManager.unit.spec.ts` 单测覆盖并通过。接入 dataset 后该目录才会实际写入缓存文件。

### 6.5 可移植性

- 所有路径均可通过环境变量覆盖，`start.sh` 内部使用 `ROOT`（脚本所在目录）相对定位，不依赖固定 `/Users/...` 绝对路径；`serverconfig.json` 使用相对路径 `../tp` 与 `cache`。
- 已验证环境变量覆盖组合：`PP_PORT=3457 PP_CACHEDIR=/tmp/pp-cache-test PP_TPMASTERDIR="$PWD/../tp" PP_PUBLIC_URL=http://localhost:3457 NODE_BIN="$PWD/.runtime/bin/node" ./start.sh` → 3457 启动通过、3456 不被占用、临时缓存目录创建、`/genomes` 与 `/genelookup` 正常、停止后清理。
- 已验证 `NODE_BIN=/no/such/node` 自动回退到 `$ROOT/.runtime/bin/node`；`PP_SOURCE_MAPS=1` 时进程命令行出现 `--enable-source-maps`（`ps` 确认为 `.runtime/bin/node --enable-source-maps server/start.js`）。
- `sh -n start.sh healthcheck.sh stop.sh` 语法检查通过。
- 依赖安装需注意：`PUPPETEER_SKIP_DOWNLOAD=1 npm install --no-audit --no-fund`（避免 puppeteer 下载 Chrome 卡住）；npm 11 对 native 模块安装脚本有 allowScripts 提示，当前安装的原生模块可正常工作；从零 `npm ci` 的完整复现未在本次验证（见第 7 节）。

### 6.6 可开发性

- 一条命令完成本地生产构建：`npm run build:local`。
- 静态检查：`npm run typecheck`（client + server 全量 tsc 通过）、`npm run lint`（ESLint 通过）、`npm run test:eslint-rules`（75/75）。
- 前端构建有 filesystem cache，重复构建从 ~18s 降到 ~1.5s。
- 服务端默认不产出 source map，调试时可 `PP_SOURCE_MAPS=1 ./start.sh`；`server/build.sh` 也支持 `PP_SOURCE_MAPS=1` 重新生成带 source map 的 `server/src/app.js`。
- 按需测试命令：`client/./test.sh "<glob>"`（浏览器单测）；server 用 tape；`npm run test:container`、`npm run test:eslint-rules`。
- 测试与临时产物已清理出源码目录，不污染工作区。

---

## 7. 验证记录

### 7.1 已通过的验证

| 验证项 | 命令 / 内容 | 结果 |
| --- | --- | --- |
| 全量构建 | `npm run build:local` | 通过，exit 0；client 1694ms / front 1571ms / server 1920ms；同步 619 文件 |
| 产物一致性 | `diff -rq public/bin front/public/bin` | 无差异；symlink 完好；`public/bin/test` 不存在 |
| 类型检查 | `npm run typecheck` | 通过，exit 0 |
| Lint | `npm run lint` | 通过；`npm run test:eslint-rules` 75/75 |
| 容器脚本测试 | `npm run test:container` | 61/61 通过 |
| client 浏览器单测 | tape + puppeteer（8984 用例） | **8984/8984 通过**，real 71.54s |
| server 单测 | tape（`server/src/test` 等） | 2646 个 `ok`，**1 个失败**：`dmrScanRows` 调用 `python/src/query_element_values.py` 因本机 Python 缺 `h5py` 报错（环境依赖缺失，非升级回归） |
| augen 测试 | `c8 tsx src/test/runSpecs.js` | 失败：`closestSpec` 依赖 git 仓库信息，当前目录无 `.git`（环境原因，非升级回归） |
| 服务启动 | `./start.sh`（后台常驻） | 3456 端口启动成功，`Validation succeeded.` |
| 健康检查 | `./healthcheck.sh` | `ProteinPaint healthcheck passed: http://127.0.0.1:3456` |
| 接口功能 | `/genomes`、`/genelookup`（hg38/hg19 TP53 命中）、`/tkbedj` POST（RefGene 区域含 TP53）、`/termdb/config`（返回 `invalid dslabel`）、`/cardsjson` 200、`/isoformlst` GET 正常 | 正常 |
| 浏览器 smoke | 系统 Chrome + `/tmp/pp-smoke.mjs` 打开 `/?genome=hg38&gene=TP53` 与 `/` | 无 console/page 错误，仅既有 `/favicon.ico` 404；截图 `/tmp/pp-smoke.png` 首页渲染正常 |
| 环境变量覆盖 | 临时 3457 端口 + 临时 cache + `PP_PUBLIC_URL` + `NODE_BIN` | 通过，停止后清理临时目录 |
| `NODE_BIN` 非法回退 | `NODE_BIN=/no/such/node` | 自动回退 `.runtime/bin/node`，启动通过 |
| `PP_SOURCE_MAPS=1` 运行期 | 临时 3458 端口启动 | `ps` 显示 `--enable-source-maps server/start.js`，健康检查通过，随后停止并恢复 3456 |
| shell 语法 | `sh -n start.sh healthcheck.sh stop.sh` | 通过 |
| ky 1→2 兼容 | 本地 Node 24 小测试（GET JSON、302 重定向跟随、404 错误对象 `e.response.status`、`e.request.headers.delete`、`timeout:false`/`retry:0`/`headers`） | 全部符合预期；server 源码无需改动 |

### 7.2 未验证 / 环境受限项

| 项 | 说明 |
| --- | --- |
| `npm ci` 从零复现 | 本次升级后未清空 `node_modules` 做完整 `npm ci`；npm 11 对 native 模块安装脚本有 allowScripts 提示，当前原生模块（如 better-sqlite3、skia-canvas）来自首次安装且运行正常。换机部署时建议按 `PUPPETEER_SKIP_DOWNLOAD=1 npm install --no-audit --no-fund` 安装并确认 native 模块构建 |
| client `test:integration` | 61 个规格依赖 `TermdbTest` dataset，与当前 `datasets:[]` 配置不匹配，未运行 |
| `dmrScanRows` server 单测 | 本机 Python 缺 `h5py`，未安装用户环境依赖 |
| singlecell 3D 浏览器验证 | 无 singlecell dataset，Three 0.187 相关改动由构建与全量 typecheck 保证，未做实际 3D 视图渲染验证 |
| rice `genelookup` | `/genelookup?genome=OsIRGSP1058&input=Os01g0100100&deep=1` 返回空（标识符与全量 rice gene db 不匹配）；rice genome 本身加载正常（35326 genes） |
| 文件缓存实际落盘 | 见 6.4，`datasets:[]` 下未触发落盘；由 CacheManager 单测覆盖 |
| 浏览器 smoke 覆盖面 | 只对 hg38 TP53 与首页做了浏览器验证，未逐一跑 hg19/rice 视图 |
| 启动警告 | 见 7.3，均属环境/配置预期告警，不阻塞服务 |

### 7.3 启动已知警告（预期内）

1. `rust/target/wasm/` 与 `rust/target/release/` 缺失：rust wasm/binary 未构建，需要 rust 的请求会失败（`npm run build:wasm -w rust` 可补）。**2026-12-18 更新**：已下载官方 `rust-wasm-2.234.0.tar.gz` 解包到 `rust/target/wasm/`（含 align/corr/fisher/hclust/indel/survival/sv/wilcoxon 8 个 wasm），indel 已改用 wasm 并在服务端日志验证成功（`Time taken to run rust indel pipeline`）；`target/release` 原生二进制仍不存在，由 wasm 模块兜底。
2. `serverconfig.whiteListPaths is not set`：按 genome/dataset 声明加载文件路径；自定义 track/预生成 session 等按路径访问场景需配置 `whiteListPaths`。
3. `R is not usable ... no package called 'cmprsk'`：本机 R 缺包，需要 R 的请求会失败。
4. `hg38`/`hg19`: `fimo_motif.annotationfile` 键名不在 `dsFileKeys.ts` 中（全量 genome 数据携带该键引发的告警，不影响加载）。
5. `term2role table missing`：MSigDB 库缺少该表（数据内容提示）。
6. 大量 `Skipped setting up route: /termdb/*、/blat、/bam、/gdc/*、/mds*、/singleCell/* 等`：因 `datasets: []` 没有 dataset，相关路由按预期跳过。
7. 缓存清理日志全部 `deleted 0 of 0 ... cached files`：与 6.4 一致。

---

## 8. 已实施与后续建议

### 8.1 已实施（本次完成）

- [x] 备份原工程（`/tmp/plantomicsbrowser-backup-20261218-101240.tar.gz`，约 40M，5127 条目）并解包到 `/tmp/old-tree` 用于 diff。
- [x] `serverconfig.json` 切换到全量 `../tp` 数据，保留三 genome 默认视口，启用文件缓存开关。
- [x] 三个 genome 全量数据启动验证：geneset/tracks、gene lookup、区域查询、MSigDB/proteindomain 加载。
- [x] 第三方依赖全面升级（root/client/server/front/shared/augen），内部 `@sjcrh/*` 保持不变。
- [x] 源码兼容迁移（Express 5、Babel 8、webpack-cli 7 ESM、Three 0.187、OpenLayers 10.11、debounce 4、d3-regression 2、类型收紧等）。
- [x] 新增 `scripts/build-local.mjs`、`npm run build:local`、`npm run typecheck`，webpack filesystem cache，server source map 开关。
- [x] `start.sh` 可移植性改造与输入校验、`healthcheck.sh` 支持 `PP_PORT`/`PP_HEALTH_URL`。
- [x] 全量构建、typecheck、lint、eslint-rules、container、client 单测、接口与浏览器 smoke、环境变量覆盖、回退与 source map 运行期验证。
- [x] 清理测试残留（`client/.coverage`、`augen/coverage`、`client/passedTests.txt`、`client/test/internals-test.js`、`client/test/tape.bundle.js(.map)`、`server/.cache*`、`server/serverTests.js`、`server/serverconfig.json`）。

### 8.2 后续建议（未在本次实施）

1. **接入 dataset 后再验证文件缓存与 termdb 路由**：`datasets: []` 是当前很多路由被跳过、缓存 0 文件的直接原因；如需完整功能可后续引入正式 dataset 配置（用户此前明确暂不接入 demo fixtures）。
2. **补全原生/可选分析后端**：按需构建 rust wasm/binaries、安装 R `cmprsk`、Python `h5py`。
3. **配置 `whiteListPaths`**：若需要按路径加载 session/track 文件，按 7.3 提示配置相对 `tpmasterdir` 的白名单或 `ALLOW_ALL_TP_PATHS`。
4. **从零安装复现**：在干净环境验证 `npm ci` 与 native 模块脚本（npm 11 allowScripts）。
5. **后续技术评估**：在生态成熟后评估 TypeScript 7、Vite/Rspack/Turbopack 迁移；本次未采用的决策仍可通过独立分支做基准对比。
6. **持续性能观察**：全量数据冷启动 ~4–5s 主要成本在 gene db 加载，如后续需要进一步优化，可评估按需/懒加载 genome 或将 `tpmasterdir` 放到更快的本地存储。

---

## 9. 回退方案

1. **工程整体回退**：从备份包恢复（备份位于 `/tmp`，属临时目录，若已清理需用部署前的工程副本）：
   ```sh
   tar -xzf /tmp/plantomicsbrowser-backup-20261218-101240.tar.gz -C /Users/siyangming/Desktop/genomics-data/proteinpaintbrowser
   ```
   解包后的旧文件参考副本位于 `/tmp/old-tree`（含旧 `serverconfig.json`、旧 `start.sh` 等）。
2. **只回退配置**：将 `/tmp/old-tree/serverconfig.json` 覆盖回根目录，即回到 `tpmasterdir:"data/tp"` + `./genome/*.js` + 手动 RefGene tracks + `disableFileCache:true` 的裁剪模式（旧 `data/tp` 目录仍在原位置未被删除）。
3. **只回退启动脚本**：用 `/tmp/old-tree/start.sh`、`/tmp/old-tree/healthcheck.sh` 覆盖当前脚本（旧脚本固定 `data/tp` 且强制 `--enable-source-maps`）。
4. **只回退依赖**：还原 `package.json`、`package-lock.json` 后重新 `PUPPETEER_SKIP_DOWNLOAD=1 npm install --no-audit --no-fund`，并直接部署之前的生产构建产物 `public/bin`（升级前的 `client/dist` 与 `public/bin` 已在备份包内）。
5. **回退后重建**：任何源码回退后执行 `npm run build:local`（旧版本无此脚本时按原流程分别构建 client/front/server）。

---

## 10. 本地运行速查

```sh
cd /Users/siyangming/Desktop/genomics-data/proteinpaintbrowser
export PATH="$PWD/.runtime/bin:$PATH"          # Node v24.24.0 / npm 11.21.3

# 依赖（首次或重置后，务必跳过 puppeteer Chrome 下载）
PUPPETEER_SKIP_DOWNLOAD=1 npm install --no-audit --no-fund

# 本地生产构建（client esbuild → front webpack → 同步 public/bin → server esbuild）
npm run build:local

# 类型检查 / Lint
npm run typecheck
npm run lint

# 启动（需在可常驻的后台/守护进程方式下运行，前台为 exec node server/start.js）
./start.sh

# 健康检查 / 停止
./healthcheck.sh
./stop.sh

# 可选环境变量
# PP_PORT=3456  PP_PUBLIC_URL=http://localhost:3456
# PP_TPMASTERDIR="$PWD/../tp"  PP_CACHEDIR="$PWD/cache"
# NODE_BIN="$PWD/.runtime/bin/node"  PP_SOURCE_MAPS=1
```

默认访问地址：`http://localhost:3456/`；默认视口：hg38 -> TP53（chr17:7600000-7750000），hg19 -> TP53（chr17:7540000-7690000），OsIRGSP1058 -> chr1:1-150000。

---

## 11. app 模块可用性排查与修复（2026-12-18）

### 11.1 用户报告的症状与根因

- 首页点击 `Pediatric Cancer Mutation` 数据集 → 搜 `TP53` → 选 `✓TP53` → 点 `Run Result from URL`，新标签页报错 `invalid name from dataset[]: invalid dsname`。
- 根因：
  1. 原 `front/public/cards/pcmBtn.json` 使用 legacy 参数 `dsURLparam: "dataset=Pediatric&..."`，但当前 `../tp` 全量数据下 `hasMdsDataset(genomes)` 为 false，`/dataset/*` 等 legacy 路由未注册，`Pediatric` 名称不存在，导致 mds 初始化阶段报 `invalid dsname`。
  2. 首页多个卡片/示例依赖已下线或当前不可用的远端数据集（Pediatric/GDC/CIViC/SJLife/PNET 等）及 `proteinpaint_demo` 相对路径文件；而全量 `../tp` 中部分 demo 数据缺少 tabix 索引或文件缺失。

### 11.2 配置与数据层修复

- **挂载本地 ClinVar 数据集**：`serverconfig.json` 的 `hg38`/`hg19` 均增加：
  ```json
  "datasets": [{ "name": "ClinVar", "jsfile": "./server/dataset/clinvar.hg38.js" }]
  ```
  （`hg19` 对应 `clinvar.hg19.js`）。数据集文件位于本地 `../tp` 的 `hg38/clinvar.hg38.bcf.gz`、`hg19/clinvar.hg19.bcf.gz`（mds3 格式，支持蛋白视图 lollipop）。
- **本地数据目录与演示文件归位**：`tpmasterdir: "tp-local"`；原本 `tp-local/proteinpaint_demo` 以硬链接/副本叠加补充演示文件与索引。后按用户要求将 `tp-local/proteinpaint_demo` 中缺失的 71 个文件移动到 `../tp/proteinpaint_demo`（移动后 `../tp/proteinpaint_demo` 共 81 个文件），并将 `tp-local/proteinpaint_demo` 改为指向 `../../tp/proteinpaint_demo` 的符号链接，`tpmasterdir` 与 `start.sh` 保持不变；`start.sh` 使用 `TPMASTERDIR=${PP_TPMASTERDIR:-$ROOT/tp-local}`。
- **白名单**：`whiteListPaths: ["proteinpaint_demo"]`，使 `proteinpaint_demo/...` 相对路径可被 track 读取；`cachedir: "cache"`，`defaultgenome: "hg38"`，`port: 3456`，`URL: "http://localhost:3456"`。
- **演示数据补索引**（原 `tp-local/proteinpaint_demo`，现已随文件归位到 `../tp/proteinpaint_demo`，逐文件 `tabix -f ...`）：
  - `-p bed`：hg19/arc/mango.gz、bedj/*.gz、junction/*.gz、pgv/*.gz、hg38/GP/TCGA_DLBC.{CNV,fpkm}.gz、LD/*_demo_slice.bed.gz、bedjExonColorDemo.gz、exprank/*.gz 等；
  - `-p vcf`：hg38/GP/TCGA_DLBC.vcf.gz；
  - `-s1 -b2 -e2`（单点格式）：hg19/bampile/tk.gz、hg19/aicheck/file.gz；
  - 原有 `.tbi`/`.csi` 保留。注意 tabix 索引 mtime 需 ≥ 数据文件（秒级比较），否则 `indexedFile.ts` 报 `the index file is older than the data file`。
  - `hg19/aicheck/file.gz` 原本首行字段头无 `#` 导致 tabix 失败：已重打包为 `#Chr Pos ...` 表头（`gzip -dc | awk ... | bgzip -c`）并生成索引，验证 `tabix file.gz chr9:36816442-37058548` 有输出。
- **rust 模块**：下载官方 `https://github.com/stjude/proteinpaint/releases/download/v2.234.0/rust-wasm-2.234.0.tar.gz`，解包到 `rust/target/wasm/`（align/corr/fisher/hclust/indel/survival/sv/wilcoxon）。此前 BAM 复杂 indel 请求因 `rust/target/release/indel ENOENT` 报错，现在走 wasm 成功（日志出现 `Time taken to run rust indel pipeline`）。

### 11.3 首页卡片与 app 改造

- **数据集入口替换**：
  - 新增 `front/public/cards/clinvarBtn.json`（`dsButton`）：`name: "ClinVar"`、`availableGenomes: ["hg38","hg19"]`、`searchBar: "gene"`、`dsURLparam: "mds3=ClinVar"`、`runargs.tracks: [{type:"mds3",dslabel:"ClinVar"}]`，替代原 Pediatrics 按钮；
  - `featuredDatasets.json` 仅保留 ClinVar；
  - `lollipop.json` 示例 0/6 改为 ClinVar，`tkFeatures.json` 示例 3 改为 ClinVar TP53；
  - `junction.json` 示例 1/2、`genomepaint.json` 示例 0/1/2、`exprank.json` 示例 0、`bigwig.json`/`bedj.json`/`BCF.json` 的 Remote File 示例、`lollipop.json` 示例 1、`databrowser.json` 2/3、`disco.json` 2/3 等依赖远端/legacy 路由的示例均加 `"hidden": true`。
- **整卡隐藏**：`front/public/cards/index.json` 中以下卡片加 `"hidden": true`：`genomepaint`、`exprank`（当前 3 个/1 个示例均依赖 legacy `/mdssvcnv`、`/mdsexpressionrank` 404）、`hic`（5.7GB 数据不可用/404）、`bampile`、`gdcbam`、`maf.timeline`、`scatterplot`、`singlecell`、`dataMatrix`、`geneExp`。
- **隐藏机制**：仅隐藏 UI 入口（`adSandbox.js` 过滤 ppcall `hidden`、drawer 过滤卡片 `hidden`）；直接构造 URL 访问仍会命中旧路由返回 404，属预期。
- **legacy 路由**：`mdssvcnv`、`mdsexpressionrank`、`mdsjunction`、`mdssurvivalplot`、`mdsgeneboxplot`、`mdsgenecount`、`mdssamplesignature`、`samplematrix` 仅在 `hasMdsDataset(genomes)` 为真时注册；当前仅挂载 mds3 ClinVar，这些路由 404，因此对应入口已隐藏。
- **未使用旧卡片文件**：`pcmBtn.json`、`ped2Btn.json`、`civicBtn.json`、`nciGdcBtn.json`、`survivorBtn.json` 已不在 `index.json` 引用（保留原文件，未被 UI 加载；如需彻底清理可删除）。

### 11.4 验证结果

- **首页**（Puppeteer，真实鼠标点击）：`/?` 卡片列表不再出现 GenomePaint/Expression rank；`Featured Datasets` 显示 `ClinVar`；无 4xx/5xx 请求（仅 favicon.ico 404，历史存在，不影响功能）。
- **完整用户流程**：`/` → 点击 `ClinVar` → 在弹层搜索框输入 `TP53` → 点结果 `TP53` → 弹层渲染 `2000 variants`、蛋白域与突变统计 → 点击 `Run Result from URL` → 新标签页 URL 为 `/?genome=hg38&gene=TP53&mds3=ClinVar` → 页面渲染 TP53 蛋白视图/突变标签，无 `invalid dsname`、无 404、无 console error。
- **hg19**：`/?genome=hg19&gene=TP53&mds3=ClinVar` 正常渲染 ClinVar 变异与蛋白区域。
- **全部可见 appcard 示例（47 个）**：第二轮严格探测中除 `genomepaint#0/#2`（`/mdssvcnv` 404）与 `exprank#0`（`/mdsexpressionrank` 404）外，其余 44 个全部 200 且 `noData=0`、无失效卡片/无效数据集；这三项已随整卡/ppcall 隐藏。覆盖：bigwig#1/#2、bedj#0..#8、ai(Allelic imbalance)、pgv#0、lollipop#0/#2..#6、BCF#0/#1、junction#0、tklist#0、arc#0、genefusion#1/#2、bam#0..#5、LD#0、tkFeatures#0..#4、fusioneditor#1、2dmaf#1、study#1、mavb#1、databrowser#1、disco#1。
- **BAM indel**：下载 wasm 后重新请求 `wrong_indel.bam` 复杂变异示例，服务端日志出现 wasm 运行成功记录，无新 `indel ENOENT`。
- **卡片 JSON 校验**：`front/public/cards/*.json` 全部可被 `json.load` 解析；`index.json` 引用的卡片文件均存在。
- 说明：`appcard=ai` 会因 `findIndex` 子串匹配先命中 `GenomePaint`（"GENOMEPAINT" 含 "AI"），测试/书签需用 `appcard=Allelic%20imbalance`；`element < 0` 将 index 0 视为未找到（index 0 是 Use Cases nestedCard，不影响使用）。

### 11.5 遗留与注意事项

- `../tp` 原先按只读约束未写入；2026-12-18 后续按用户明确要求，已将 `tp-local/proteinpaint_demo` 中缺失的 71 个演示文件及索引移动到 `../tp/proteinpaint_demo`（现共 81 个文件，与 `tp-local` 其余已硬链接的目录内容保持独立），`tp-local/proteinpaint_demo` 改为符号链接指向 `../../tp/proteinpaint_demo`。`rust/target/wasm` 等构建产物仍在 `proteinpaintbrowser` 内。
- 没有本地数据的官方数据集入口已按决策替换为本地 `ClinVar`；被隐藏的卡片无法在首页点击，但直接 URL 仍可能访问旧路由 404。
- `rust/target/release` 原生二进制未构建，目前依赖 wasm 覆盖已使用的分析（indel 已验证；其余 wasm 已就位）。
- `favicon.ico` 404 为服务端未提供 favicon，不影响功能。
- 启动时 `serverconfig.json` 仍需保持 `whiteListPaths: ["proteinpaint_demo"]` 与 `tpmasterdir: "tp-local"`；如改用 `PP_TPMASTERDIR` 覆盖，需确保新目录也包含 `proteinpaint_demo`（当前 `tp-local/proteinpaint_demo` 已符号链接到 `../tp/proteinpaint_demo`）。

---

## 12. 性能与依赖优化（2026-12-18 第二轮）

原则：不改变现有接口、路由语义和页面行为，只做可验证的增量优化；核心运行时依赖不做“等价替换”以免引入兼容风险。

### 12.1 代码层优化

- **静态资源压缩修复（已实施）**：原 `server/src/app.middlewares.js` 中 `compression()` 注册在 `express.static` 之后，导致静态 JS/CSS 未经任何压缩直接下发。现将 `compression()` 移到 static 之前（仍在 `basicAuth` 之后），并完善 filter：
  - `req.path === '/termdb/matrix'` 跳过：该路由内部用 `pipeline(jsonStream, createGzip(), res)` 自行压缩；
  - `req.headers.range` 跳过：静态 Range 请求以及 BAM/VCF 切片等必须保持精确字节偏移，返回未压缩的分片（已实测 `206 Partial Content` + `Content-Range`）；
  - 其他请求沿用 `compression.filter`（JSON API 自动 gzip/br）。
- **缓存策略保持**：带 hash 的 chunk 仍返回 `Cache-Control: public, max-age=31536000, immutable`，入口 `/bin/proteinpaint.js` 返回 `Cache-control: no-cache`，不改变已有行为。
- **未改动的构建/代码项（收益有限或风险偏高）**：
  - 客户端生产 source map 仍开启（约 20MB `.map`，浏览器默认不加载，仅在打开 DevTools 时请求）；若追求部署体积可后续加环境变量关闭，但不影响运行时性能。
  - `front` 的 webpack 构建与 `client` 测试链路中的 webpack/Babel 仍被测试/打包脚本使用，不宜贸然移除。
  - 前端 namespace import 的 tree-shaking、按 genome 懒加载等属于结构性改造，未在本轮实施。

### 12.2 依赖清理（已实施并同步 `package-lock.json`）

- 完全无源码/配置引用的依赖已删除（共 10 个包条目）：
  - `server`：`node-watch`、`tiny-async-pool`、`deep-object-diff`、`express-session`、`@types/express-session`；
  - `client`：`read-cache`、`webpack-node-externals`、`ol-ext`、`@types/ol-ext`；
  - `front`：`webpack-node-externals`。
- `@types/express` 从 `server` 的 `dependencies` 移入 `devDependencies`（仅类型声明）。
- 同步方式：根目录执行 `npm install --package-lock-only --ignore-scripts --offline --no-audit --no-fund`；已验证 lock 中无上述包条目且 JSON 可解析。本地旧 `node_modules` 未执行 prune（不影响运行），干净环境 `npm ci` 起会按新 lock 安装精简后的依赖。
- 保留项说明：`normalize.css` 被 `client/generateScopedCss.js` 引用；`puppeteer`、webpack/Babel、`style-loader` 等属于测试或 dev 构建链路；`ol-ext` 的专用 CSS loader 分支仍保留在 `esbuild.config.mjs`，但运行时已无引用该样式表的入口。

### 12.3 包替换评估结论（是否换用更优包）

| 当前包 | 用途/特征 | 可选替代 | 结论与原因 |
| --- | --- | --- | --- |
| Express 5 | 整个 server 的路由/中间件框架 | Fastify / Hono / Koa | **保留**。全量路由与中间件深度耦合，替换需重写路由注册、错误处理、参数校验，功能风险高，性能收益不明确。 |
| compression | 动态 gzip/br 响应压缩 | Nginx/CDN 预压缩、自己用 zlib | **保留**。已用标准中间件在正确位置开启；再上 Nginx 属于部署层优化，当前单机直连收益有限。 |
| ky | 服务端 HTTP 客户端，含 retry/hooks/超时 | 原生 `fetch` + 手写重试 | **保留**。原生 fetch 无重试/Retry-After/hooks 语义，替换需重新实现且易引入细微行为差异。 |
| body-parser / cookie-parser | 请求体与 Cookie 解析 | 原生解析 | **保留**。体量很小，且 server 还用了自定义 `text` parser 与 `secure-json-parse`，替换收益低。 |
| better-sqlite3 | 同步 SQLite 访问 | Node 24 内置 `node:sqlite`、sql.js | **保留**。内置 API 仍偏实验/能力不完全等价，`sql.js` 内存模式与性能不可比；以稳定性优先。 |
| skia-canvas | 服务端 Canvas 渲染 | `@napi-rs/canvas` / `canvas` | **保留**。字体、SVG/绘图输出细节存在差异，替换需完整视觉回归；当前未发现渲染瓶颈。 |
| highlight.js | 代码高亮 | Shiki / Prism | **保留**。已用 `lib/core` 按需注册语言，体积可控；Shiki 更重且 API 不同。 |
| ol / d3 / three | 前端地图、可视化与 3D | 无直接等价替代 | **保留**。属于功能内核，替换都是以重写为代价的高风险变更。 |
| hyparquet / partjson | Parquet 与 JSON 压缩解析 | parquet-wasm 等 | **保留**。均为按需动态加载，替换涉及数据格式兼容性与包体/性能权衡。 |
| jspdf / svg2pdf.js / html-to-image / driver.js | 导出 PDF/图片与引导交互 | 其他导出库 | **保留**。均为按需动态 import，不占首屏主包；替换收益低。 |

小结：没有发现“可低风险直接替换且明显更优”的核心运行时包；本轮的主要可落地收益来自压缩中间件位置修正与无用依赖清理。若后续有部署层需求，优先考虑反向代理统一做 HTTP 缓存/预压缩，而不是替换应用内依赖。

### 12.4 构建与验证结果

- **重建**：在 `server` 目录执行 `./build.sh` 成功（需 `cwd=server`，且 PATH 包含 `.runtime/bin`），重新生成 `server/src/app.js`。
- **静态压缩**：`GET /bin/proteinpaint.js` 返回 `Content-Encoding: br`（客户端支持 br）或 `gzip`；体积从 1,141,047 字节降至 gzip 334,760 / br 331,578 字节（约 -71%）；hash chunk 从 577,870 字节降至 gzip 143,184 / br 142,297 字节（约 -75%），且 `Cache-Control: public, max-age=31536000, immutable` 仍正确。
- **Range 保护**：带 `Range: bytes=0-99` 请求返回 `206 Partial Content`、`Content-Range: bytes 0-99/1141047`、`Content-Length: 100`，无 `Content-Encoding`。
- **API 压缩**：`/genomes` 返回 `Content-Encoding: gzip` 且 JSON 正常。
- **功能回归**：`./healthcheck.sh` 通过；`/?genome=hg38&gene=TP53&mds3=ClinVar`、`/?appcard=Allelic%20imbalance` 均正常渲染；完整首页点击流程（ClinVar → 搜 TP53 → 选结果 → Run Result from URL）通过，无 `invalid dsname`、无新 console error（仅既有 favicon.ico 404）。

---

## 13. RiceVarMap 水稻数据集（2026-12-19）

为让水稻 `OsIRGSP1058` 具备类似 ClinVar 的变异浏览能力，将水稻数据集命名为 **RiceVarMap**，数据取自 65 服务器 `/data1/users/siyangming/PlantOmicsBrowser/rice4k/`。

### 13.1 数据来源与子集

- 源文件：`rice4k_geno_add_del_fixed.vcf.gz`（4000 份水稻材料的 rice4k SNP/Indel 基因型 VCF，原文件约 14GB）。
- 取子集：`chr01` 前 4000 条 + `chr02` 前 3000 条记录，输出为 sites-only VCF（去掉 4000 个样本的 GT 列），共 **6,984 条变异**；覆盖 `chr1:1151-134137`、`chr2:450-126760`，与 `OsIRGSP1058` 基因组 `chr1-chr12` 命名对齐。
- 字段：
  - `RiceVarMap_AF`：按 rice4k 4000 份材料的非参考等位基因计数估算的稀有等位基因频率；
  - `RVM_CLASS`：由 AF 派生的类别 `Common`（≥5%）、`Low_frequency`（1%-5%）、`Rare`（<1%）。原始表中符号型 ALT（如 `DEL`）已过滤，仅保留可解析的碱基等位基因。
- 存放位置：
  - `/Users/siyangming/Desktop/genomics-data/tp/OsIRGSP1058/ricevarmap.OsIRGSP1058.bcf.gz`
  - `/Users/siyangming/Desktop/genomics-data/tp/OsIRGSP1058/ricevarmap.OsIRGSP1058.bcf.gz.csi`
  - 通过硬链接同步到运行目录 `proteinpaintbrowser/tp-local/OsIRGSP1058/`（与 `hg19/hg38` 的 tp-local 布局一致）。

### 13.2 配置与入口

- 新增 MDS3 数据集配置：`server/dataset/ricevarmap.OsIRGSP1058.js`（同时保留 `.ts` 源文件）。
- `serverconfig.json` 的 `OsIRGSP1058.datasets` 注册：
  `{ "name": "RiceVarMap", "jsfile": "./server/dataset/ricevarmap.OsIRGSP1058.js" }`
- 新增首页数据集按钮卡片：`front/public/cards/ricevarmapBtn.json`，并在 `front/public/cards/index.json` 的 `datasetButtons` 中加入 `RiceVarMap` 入口（`dsURLparam: mds3=RiceVarMap`，`availableGenomes: ["OsIRGSP1058"]`）。
- 由于数据集 js 为运行时动态加载，无需重新打包 client/server；修改 `serverconfig.json` 后重启服务即可。`.js` 为生成物且在 `.gitignore` 中，已同时提交 `.ts` 源文件。

### 13.3 验证结果

- 启动日志：`setFile: snvindel.byrange .../tp-local/OsIRGSP1058/ricevarmap.OsIRGSP1058.bcf.gz`；数据集列表包含 `OsIRGSP1058/RiceVarMap`。
- API：`POST /termdb/mds3`（`dslabel=RiceVarMap`, `chr1:1-150000`）返回 2000 个 skewer 变异（服务端上限），`mclass2variantcount` 正常。
- 浏览器：`/?genome=OsIRGSP1058&gene=RPS5&mds3=RiceVarMap` 渲染 15 个变异，legend 显示 `Allele frequency class: 8 Common / 5 Low frequency / 2 Rare`；首页 `RiceVarMap` 按钮 → 搜索 `RPS5` → 结果与 `Run Result from URL` 均正常，无新 console error（仅既有 favicon 404）。
- 未验证项：`chr3-chr12` 暂无变异数据（当前仅取 chr1-chr2 子集）；后续可按相同方式扩展完整子集或接入 RiceVarMap 全量 VCF。

---

## 14. 水稻功能注释、频率参考与进化保守性数据规划（2026-12-19）

### 14.1 gnomAD 与水稻/其他物种替代思路

gnomAD（Genome Aggregation Database）聚合大规模人群测序数据，核心提供两类能力：
1. **人群频率**：AF、AC/AN、纯合/杂合计数、群体分层频率等，用于区分常见多态与罕见变异；
2. **基因约束指标**：pLI、LOEUF、missense Z-score 等，用于评估基因对功能缺失变异的耐受性。

gnomAD 是人类遗传资源，水稻没有直接等价版本，需拆成三类替代：

| gnomAD 能力 | 水稻可用资源 | 其他物种/通用资源 |
| --- | --- | --- |
| 等位基因频率/计数 | rice4k（4000 份材料，已接入 RiceVarMap）、3K-RGP、RiceVarMap、本地 `9311_HHZ_350`（271 个样本，含 `AC/AF/AN`） | Arabidopsis 1001 Genomes、玉米 Maize G3、小麦 10+ Wheat Genomes、Ensembl Plants Variation |
| 变异后果 | SnpEff `ANN`（已有）、Ensembl Plants VEP、ANNOVAR | SnpEff/VEP 都支持植物 |
| 基因约束 | 无直接 pLI/LOEUF；用群体频率谱、高影响变异比例、禾本科保守性（PhyloP/PhastCons/GERP）、突变体表型/必需基因数据近似 | 植物通用做法：群体频率 + 进化保守性 + 突变体/功能实验 |

结论：RiceVarMap 页面应使用中性字段（`AF`、`Allele frequency class`、`SnpEff Impact`、`PhyloP/PhastCons`），不要套用 `Pathogenic/Benign` 或 `pLI/LOEUF` 等人类临床/约束标签。

### 14.2 rice350_9311_HHZ 数据盘点（lab65）

路径：`lab65:/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/`

- `9311_HHZ_350_annotated.vcf.gz`（9.2GB；文件名尾部含不可见非断行空格 `\u00a0`，脚本中建议用通配符或先重命名）
  - VCF 头部字段：`AC/AF/AN/DP/FS/MQ/MQRankSum/QD/SOR` 等质控与频率字段；
  - SnpEff 5.4c `ANN` 字段：`Allele | Annotation | Annotation_Impact | Gene_Name | Gene_ID | Feature_Type | Feature_ID | HGVS.c | HGVS.p | ...`；
  - 实际样本列 **271 个**（文件名中的 350 与样本数不一致），`AN` 约 500–700；
  - contig 为 `Chr1`…`Chr12`（大写 C），与 `OsIRGSP1058` 的 `chr1`…`chr12` 不一致，接入 ProteinPaint 前需统一小写；
  - 目前未见 `.tbi/.csi` 索引，使用时需 bgzip/tabix 或先取子集。
- `9311_HHZ_350_snpeff_summary.html`
  - 处理变异 7,227,245 个：SNP 5,962,859、INS 685,088、DEL 579,298；
  - 影响等级统计：HIGH 39,920、MODERATE 182,523、LOW 158,912、MODIFIER 14,902,415。
- `9311_HHZ_350_snpeff_summary.genes.txt`：按基因汇总的 SnpEff 统计，可用于筛选候选基因。
- 其他文件：PLINK QC/关联分析文件（`.bed/.bim/.fam`、GWAS 结果、manhattan/qq 图）属于后续 GWAS 数据，不是变异注释核心。

建议：取区域子集并转 sites-only BCF（去掉 271 个样本的 GT 列），解析 `ANN` 关键字段为 INFO，配合 `AF/AC/AN` 作为新的渲染数据集（如 `Rice350`）或附加到 RiceVarMap。

### 14.3 PlantCADB 与 PlantTFDB 评估

本地目录检查结果：

- `/Users/siyangming/Downloads/PlantCADB`
  - `Whole_Chromatin_Accessibility_regions.bed.gz`（455MB）
  - `Whole_Chromatin_Accessibility_regions_AssociatedGenes.bed.gz`（633MB）
  - `Whole_Chromatin_Accessibility_regions_footprint.bed.gz`（1.7GB）
  - `PlantTFDB_TF_binding_motifs_from_experiments_information.txt`（44KB）
  - 内容为 ATAC 染色质可及性区域、关联基因和 TF footprint；检查到的基因 ID 为 `AT1G...`（拟南芥），染色体为 1–5。
  - **结论**：可用于拟南芥调控区展示或作为 BED 轨道格式模板；不能直接用于水稻坐标，也不是蛋白结构域/功能位点注释。若需水稻同类数据，需另找水稻 ATAC-seq/ChIP-seq/footprint 数据并转换到 `OsIRGSP1058` 坐标。

- `/Users/siyangming/Downloads/PlantTFDB`
  - `PlantTFDB-all_TF_pep.fas.gz`（70MB）：包含 Oryza 相关 TF 肽段约 20,496 条；
  - `PlantTFDB_TF_binding_motifs_from_experiments.gz`（115KB）：实验 TF binding motifs；
  - `PlantTFDB_TF_binding_motifs_from_experiments_information.txt` 中 motif 多数为拟南芥（612 条），水稻 japonica 约 12 条、indica 约 1 条。
  - **结论**：可用于水稻 TF 家族分类、TF 序列提取、启动子 motif 扫描（FIMO 等）；不是 P53 类蛋白结构域/位点注释来源；使用前需要把 `LOC_Os...` 等 ID 映射到 `OsIRGSP1058` 的 `Os01g.../Os01t...`。

### 14.4 PhastCons / PhyloP 数据（lab3）

用户提及的路径实际位于 **lab3**：
`/data2/users/guoyuan/evolution/cs2/fa/ath_fa/`

该目录主要是 uORF 相关 FASTA 和 `sun_uorf/` 分析结果，其中包含：
- `sun_uorf/Osj_PhastCons_1based.parquet`（3.8GB）
- `sun_uorf/Osj_PhyloP_1based.parquet`（1.9GB）

原始 bedGraph 文件（lab3）：
- `/data2/users/guoyuan/other_db/PlantRegMap/Ath_PhastCons.bedGraph.gz`（1.5GB）
- `/data2/users/guoyuan/other_db/PlantRegMap/Osj_PhastCons.bedGraph.gz`（4.2GB）
- `/data2/users/guoyuan/other_db/Ath_PhyloP.bedGraph.gz`（1.2GB）
- `/data2/users/guoyuan/other_db/osa_PhyloP.gz`（594MB）

格式与可用性：
- bedGraph 为 4 列 `Chr start end score`，逐碱基（如 `Chr1 1029 1030 0.115...`），起点为 **0-based 半开区间**；`sun_uorf/save_*_as_parquet.py` 将 `start+1` 转为 1-based 位置；
- 染色体为 `Chr1`…，需改为 `chr1`… 以匹配 `OsIRGSP1058`；长度与基因组一致（chr1=43,270,923 等）；
- **可以用于水稻**：
  1. 作为变异注释字段：按 `(chr, pos)` 给 VCF/BCF 增加 `PhyloP`、`PhastCons` INFO（注意 VCF POS 为 1-based，ProteinPaint mds3 API 返回的 `pos` 是 `POS-1`）；
  2. 作为基因组浏览器保守性轨道：将 bedGraph 转 bigWig 后挂到 genome tracks；文件很大（逐碱基），应按染色体/区间取子集后再加载。
- 注意：PhyloP/PhastCons 是进化保守性分值（正 PhyloP/接近 1 的 PhastCons 表示更保守），不是 gnomAD 的 pLI/LOEUF；用于变异优先级与功能约束辅助判断。

### 14.5 水稻蛋白序列资源

本地已有：
`/Users/siyangming/Desktop/genomics-data/rna_www/RawData/Oryza_sativa.IRGSP-1.0.pep.all.fa.gz`（8.7MB，42,582 条蛋白序列，Ensembl Plants 风格 header：`cds-CAA33989.1 ... gene:gene-rps2 transcript:transcript-rps2 ...`）。

- 可用于 InterProScan/Pfam/CD-Search/UniProt mapping，获取 P53 类结构域/功能位点等价注释；
- 需要 ID 映射到 `OsIRGSP1058` 的 `Os01g/Os01t` 体系（可用 GFF3/refGene 或 Ensembl Plants 映射）；
- `PlantTFDB-all_TF_pep.fas.gz` 只覆盖 TF，非全蛋白，但适合 TF 家族分析；
- 变异后果不需要重新推导蛋白：SnpEff `ANN` 已基于 `Oryza_sativa` 注释输出 `HGVS.c/HGVS.p` 和 `Annotation_Impact`。

### 14.6 VEP / ANNOVAR / SnpEff 运行时间评估

lab65 资源：128 CPU（Xeon Platinum 8352Y）、503GB 内存；当前 PATH 中未发现 `vep`/`table_annovar.pl`/`snpEff`，运行前需准备工具、注释数据库/缓存和索引。

针对 `9311_HHZ_350_annotated.vcf.gz`（约 7.23M 变异，271 样本，9.2GB）：

| 步骤 | 估计耗时（粗略） | 说明 |
| --- | --- | --- |
| 预处理（解压/染色体重命名/拆多等位/子集/sites-only/索引） | 20–45 分钟 | 强烈建议先去掉 271 个样本 genotype 列，减少 I/O |
| VEP（Ensembl Plants IRGSP-1.0 cache，离线，`--fork 16` 左右） | 全量约 1–3 小时；chr1 子集约 10–25 分钟 | 取决于是否已有 Oryza sativa cache、是否输出 HGVS/额外插件；无 cache 需下载或自建 |
| ANNOVAR（`table_annovar.pl` + 自建 refGene + 1–3 个数据库） | 全量约 1–3 小时；chr1 子集约 10–20 分钟 | ANNOVAR 多为单进程/逐库执行；多等位拆分和 I/O 会影响；水稻 IRGSP-1.0 没有现成标准 refGene 时需先由 GFF3 构建 |
| SnpEff | 已完成 | `9311_HHZ_350_annotated.vcf.gz` 已有 ANN 结果，优先复用 |
| 附加保守性注释（PhyloP/PhastCons） | 视区间而定，子集通常数分钟 | 按位置 join bedGraph/parquet，建议按 chr1–chr2 或基因区间做 |

建议：先在 chr1 子集上 benchmark 1%–5% 数据，再决定是否全量跑 VEP/ANNOVAR；由于已有 SnpEff，优先把 SnpEff ANN + AF + PhyloP/PhastCons 做成子集接入 ProteinPaint，VEP/ANNOVAR 仅在需要 SIFT/PolyPhen 或额外数据库注释时再补跑。

### 14.7 建议实施路线

1. **变异注释数据集**：从 `9311_HHZ_350_annotated.vcf.gz` 取 chr1–chr2 或目标基因区间 → `Chr` 规范为 `chr` → 解析 `ANN` 提取 `Annotation`/`Annotation_Impact`/`Gene_Name`/`HGVS.p` → 保留 `AF/AC/AN` → 输出 sites-only BCF；以 `Rice350`（或扩展 `RiceVarMap`）MDS3 数据集接入 ProteinPaint。
2. **保守性分值**：用 lab3 的 `Osj_PhastCons`/`osa_PhyloP` 对同一区间按 `(chr,pos)` 增加 `PhyloP`、`PhastCons` 字段；如需浏览器轨道再转 bigWig（先按染色体拆分，避免逐碱基大文件全量加载）。
3. **蛋白结构域/功能位点**：用本地水稻蛋白 FASTA + InterProScan/Pfam/CD-Search 或 UniProt 特征表，为候选基因/全基因组生成结构域和功能位点注释，映射到 `OsIRGSP1058` 后在蛋白视图/详情表中展示；NLS 可用 cNLS Mapper/NLStradamus 预测并在文档中标注为预测。
4. **PlantTFDB/PlantCADB**：PlantTFDB 用于水稻 TF 分类和启动子 motif 扫描；PlantCADB 当前数据仅用于拟南芥调控分析或作为轨道格式模板，水稻调控轨道需另找水稻 ATAC/footprint 数据。
5. **规范与命名**：界面使用 `AF`、`Allele frequency class`、`Impact`、`PhyloP`、`PhastCons` 等中性术语，不使用临床致病性标签；所有外部数据路径、坐标系（0/1-based）和映射关系在文档中记录，避免误用。

---

## 15. 9311 chr1 子集多类注释 Benchmark 计划与日志（2026-12-19）

### 15.1 目标与范围

在 `9311_HHZ_350_annotated.vcf.gz` 的 chr1 子集（约 765,638 个变异）上统一 benchmark：
1. SnpEff baseline 与 AF/AC/AN 频率分布；
2. VEP（Ensembl Plants）；
3. ANNOVAR（自建 IRGSP-1.0 refGene）；
4. PhyloP / PhastCons 保守性分值 join；
5. chr1 蛋白结构域/功能位点注释；
6. PlantTFDB 水稻 TF/motif 映射；
7. PlantCADB（拟南芥 chr1 对照）。

每项记录数据源、命令、耗时、峰值内存、输入/输出规模、覆盖率、示例、错误/阻塞原因，并据此给出全量运行 GO/NO-GO 决策。

### 15.2 环境与工具检查（实测）

- **执行主机**：lab65（128 CPU Xeon Platinum 8352Y，503GB RAM，`/data1` 约 2.6TB 可用；`/` 仅约 40GB 可用，因此工作目录放在 `/data1`）。
- **工作目录**：`/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1/`，包含 `input/`、`scripts/`、`work/`、`output/`、`logs/`。
- **输入源**：`lab65:.../9311_HHZ_350_HHZ` 目录下 `9311_HHZ_350_annotated.vcf.gz*`（实际文件名尾部含 NBSP `\u00a0`，使用通配符/通配匹配读取）；源文件 9.2GB，271 个样本，共计 7,227,245 条变异，`Chr1`…`Chr12`。
- **htslib/bcftools**：lab65 未在 PATH 中，但 miniforge 包缓存包含：
  - `/data1/users/siyangming/miniforge3/pkgs/bcftools-1.22-h3a4d415_1/bin/bcftools`
  - `/data1/users/siyangming/miniforge3/pkgs/htslib-1.23.1-h633afcb_0/bin/{bgzip,tabix}`
  - 运行时需 `LD_LIBRARY_PATH=/data1/users/siyangming/miniforge3/lib`；`tabix` 才能加载 `libdeflate.so.0`。
- **VEP**：初始未安装。通过 `mamba create -y -p .../work/env_vep2 --override-channels -c conda-forge -c bioconda ensembl-vep htslib bcftools` 安装成功（276 packages，约 513MB 下载），版本 **Ensembl VEP 116.3 / API 116**。运行时需 `PATH="$ENV/bin:$PATH"` 与 `LD_LIBRARY_PATH="$ENV/lib:..."`。
- **ANNOVAR**：初始未安装。官方 `annovar.latest.tar.gz` 280,727,629 字节（较慢，最终用 32 并发 HTTP Range 下载完成，耗时约 453s），仅提取了 6 个 Perl 脚本（`table_annovar.pl`、`annotate_variation.pl`、`convert2annovar.pl`、`retrieve_seq_from_fasta.pl`、`coding_change.pl`、`variants_reduction.pl`）到 `work/annovar/`，未使用其中的人类 humandb。
- **参考数据**：将本地 `tp/genomes/OsIRGSP1058.gz` + `.fai/.gzi`、`tp/anno/Oryza_sativa.IRGSP-1.0.62.gff3.gz` 复制到 `input/ref/`；GFF3 原始 seqid 为 `1`…`12`，重命名并排序为 `chr1` 后 bgzip+tabix 生成 `input/ref/chr1.sorted.gff3.gz`（仅 chr1，供 chr1 benchmark 使用）。
- **其他工具**：lab65 未发现 `interproscan.sh`/`hmmscan`/`fimo`/`snpEff`；本地 Mac 有 `hmmscan/hmmsearch/blastp`（hmmer 3.4），但搜索常见路径未发现 Pfam-A.hmm 数据库；`tp/anno/db/proteindomain.db` 经检查为人类 ENST 蛋白结构域（1,085,309 条），不能用于水稻。lab65 Python 有 pandas/numpy/Bio（无 pyarrow）；本地 Mac Python 仅标准库（脚本使用标准库）。

### 15.3 执行命令与脚本

工作目录：`/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1/`

1. **chr1 sites-only 输入导出**（`scripts/extract_chr1.sh`）：
   - `zcat "$SRC" | awk ...` 读取头部、将 `##contig=<ID=ChrN>` 改为 `chrN`、`#CHROM` 截断为前 8 列、只保留 `$1=="Chr1"` 并改名为 `chr1`，遇到第一个非 Chr1 记录退出；
   - bgzip 压缩并 tabix 建索引；
   - 结果：`input/chr1_sites.vcf.gz`（53,566,738 bytes，MD5 `26dec44ec0bada4816e5dbd421f3947c`），`tabix -l` 为 `chr1`，记录 **734,408**（SnpEff 统计的 765,638 是 ALT 展开后的变异数；本 VCF 含 31,711 条多等位记录，ALT 展开为 **774,825** 个等位基因）。
2. **AF / SnpEff baseline**（`scripts/summarize_chr1.py`）：Python 流式读取 `chr1_sites.vcf.gz`，解析 `AF` 与 `ANN`。
3. **VEP**（`logs/vep.stderr.time.log`）：
   ```bash
   vep --input_file input/chr1_sites.vcf.gz --format vcf --vcf \
     --output_file output/chr1_vep.vcf --force_overwrite --fork 16 \
     --gff input/ref/chr1.sorted.gff3.gz --fasta input/ref/OsIRGSP1058.gz \
     --assembly IRGSP-1.0 --species Oryza_sativa --symbol --numbers --hgvs \
     --total_length --stats_file output/chr1_vep_summary.html
   ```
   （VEP 输出前先对 GFF3 做 `bgzip` + `tabix -p gff`；无 Ensembl Plants cache，使用自定义 GFF3+FASTA；VEP 标题记录 `--database 0`、`--gff` 来源。）
4. **ANNOVAR**（`scripts/build_annovar_refgene.py` + `logs/annovar.stderr.time.log`）：
   - 用 chr1 GFF3 + 基因组生成 `work/annovar_db/OsIRGSP1058_refGene.txt`（6,308 transcripts / 5,225 genes）和 `OsIRGSP1058_refGeneMrna.fa`；
   - 去除 refGene 表头、按 chrom/txStart 排序；将 transcript id 中 `-` 改为 `.`（满足 `coding_change.pl` 命名规则）；将 gene name 中 `#` 等非法字符替换为 `_`（29 个基因名被规范化）；将 mRNA 中 1,001 个 `N` 替换为 `A`（否则 `translateDNA` 因 NNN 中止）；
   - 运行：`perl work/annovar/table_annovar.pl input/chr1_sites.vcf work/annovar_db -buildver OsIRGSP1058 -protocol refGene -operation g -vcfinput -nastring . -polish -outfile output/chr1_annovar`。
5. **保守性分值 join**（`scripts/bench_conservation.py`，本地 Mac 通过 SSH 流式读取 lab3，未把大文件复制到 lab65）：
   - 从 lab3 `PlantRegMap/Osj_PhastCons.bedGraph.gz` 与 `osa_PhyloP.gz` 流式筛选 `Chr1` 并压缩传输；
   - 按 `(chr, pos)` 与 `/tmp/chr1_sites.vcf.gz` 的 734,408 个位置 join（bedGraph 0-based `start` → 1-based `pos=start+1`）。
6. **蛋白/TF/PlantCADB**（`scripts/bench_local_other.py`，本地 Mac）：
   - 从 `Oryza_sativa.IRGSP-1.0.pep.all.fa.gz` 按 `chromosome:IRGSP-1.0:1:` 提取 chr1 蛋白；
   - 从 PlantTFDB `PlantTFDB-all_TF_pep.fas.gz` 统计 Oryza TF 及 `Os01g` chr1 命中；
   - 流式扫描 PlantCADB 三个 BED.gz 统计总记录与 chr1 记录。
7. 原始输入样本与产物文件均保存在上述 `bench_chr1/`；每个统计结果同时保存 JSON 于 `output/`。

### 15.4 各注释 chr1 benchmark 日志表

| 项目 | 命令/工具 | 墙钟时间 | 峰值内存 | 输入/输出规模 | 关键结果/状态 |
| --- | --- | --- | --- | --- | --- |
| chr1 sites-only 导出 | `zcat|awk|bgzip`（`extract_chr1.sh`） | 3:01.65（181.65s） | 1,556 KB | 源 9.2GB → 53.6MB gz | 734,408 records；774,825 alt alleles；31,711 multiallelic；MD5 `26dec44...`；tabix 含 `chr1`；成功 |
| AF / SnpEff baseline | Python `summarize_chr1.py` | 22.12s | 10,916 KB | 53.6MB gz | AF bins：rare(<0.01) 88,347；low(0.01–0.05) 128,430；common(≥0.05) 558,048；AF missing=0；ANN entries 1,889,075；SnpEff entry impacts：HIGH 4,878 / MODERATE 23,094 / LOW 20,301 / MODIFIER 1,840,802；record 最高影响：HIGH 4,051 / MODERATE 19,709 / LOW 16,230 / MODIFIER 694,418；unique genes 9,515（HIGH/MODERATE 3,798）；成功 |
| **VEP** | VEP 116.3, `--fork 16`, GFF3+FASTA | **5:07.83（统计 Run time 307s）** | 108,640 KB | 734,408 records → 591MB VCF；591MB 输出；stats 16KB | 734,408 全部有 CSQ；overlapped genes 5,324 / transcripts 6,360；CSQ entries 1,486,604；IMPACT entries HIGH 4,845 / MODERATE 23,063 / LOW 20,134 / MODIFIER 1,438,562；record highest HIGH 4,020 / MODERATE 19,683 / LOW 16,027 / MODIFIER 694,678；出口 `exit 0`；成功 |
| **ANNOVAR** | `table_annovar.pl`（自建 chr1 refGene） | **2:12.36** | 1,097,396 KB（约 1.05GB） | 734,408 loci / 774,825 unique variants → 490MB avinput + 530MB multianno.txt + 535MB multianno.vcf | `exit 0`；6308 transcripts / 5225 genes；5,273 mRNA sequences 读取；exonic records 39,617；exonic func：nonsynonymous SNV 19,183、synonymous SNV 13,396、frameshift insertion 1,949、frameshift deletion 1,559、stopgain 849、stoploss 207、startloss 102、nonframeshift insertion 1,183、nonframeshift deletion 1,182、unknown 7；func 分类：intergenic 492,047、upstream 60,649、intronic 79,707、downstream 50,277、exonic 39,810、UTR3 20,251、UTR5 11,363 等；warning：输入 9,187 invalid alt alleles，148 transcripts flagged ORF issues；成功（有警告） |
| PhastCons join | 本地流式 SSH lab3 → chr1 positions | 88.16s（含传输/解压） | 本地内存（未单独记录，<1GB） | chr1 bedGraph 流式；734,408 位置 | 命中 637,316 / 734,408 = **86.78%**；min 1.64e-5，max 0.99799，mean 0.22113，median 0.11670；positive fraction 1.0；成功 |
| PhyloP join | 本地流式 SSH lab3 → chr1 positions | 58.34s | 同上 | 同上 | 命中 637,316 / 734,408 = **86.78%**；min -5.327，max 1.2656，mean -0.36033，median 0.0；positive fraction 0.4997；成功 |
| 水稻蛋白 chr1 提取 | 本地 Python 解析蛋白 FASTA | 0.17s | 本地 | 42,582 seqs total → chr1 5,982 seqs / 4,970 genes；3,147,182 bytes `/tmp/chr1_OsIRGSP1058_proteins.fa` | 成功；chr1 蛋白 header 为 `Os01t...`/`gene:Os01g...` 形式 |
| 蛋白结构域/功能位点 | 需要 InterProScan/Pfam/UniProt | — | — | — | **阻塞**：lab65 无 `interproscan.sh`/`hmmscan`/`fimo`；本地有 hmmer 3.4 但无 Pfam-A.hmm（EBI 当前 `Pfam-A.hmm.gz` 658MB，不宜在本次拉取）；本地 `tp/anno/db/proteindomain.db` 仅人类 ENST。可作为后续：下载 Pfam-A.hmm + `hmmscan --tblout` 或 InterProScan/UniProt 映射 |
| PlantTFDB 映射 | 本地 Python 解析 TF FASTA/motif info | 0.91s | 本地 | 320,370 TF seqs total；Oryza genus 20,496；Oryza sativa 4,299；chr1 Os01g headers 353 / unique 274 genes；motif info 674 / Oryza 13 | 成功；Oryza genus 56 个 TF family（top: bHLH 1,885 / NAC 1,603 / ERF 1,281 / bZIP 1,193 / WRKY 1,168）；与 `genes.OsIRGSP1058.db` 名称直接匹配为 0，需通过 GFF3/alias 做 ID 转换（当前为不同 ID 体系） |
| PlantCADB chr1 对照 | 本地 Python 流式扫描 3 个 BED.gz | ATAC 10.5s；associated genes 16.6s；footprints 54.41s（合计 81.51s） | 本地 | 文件 477MB / 664MB / 1.78GB | ATAC regions：总 18,065,954，chr1 2,116,169；associated genes：总 17,387,113，chr1 2,116,169；footprints：总 99,468,064，chr1 17,725,514；示例 `1 33200 33515 ATAC_1_1 ...`、`chr1 33200 33515 ... ATAC_1_1 LHY AT1G01060 ...`、`1 33211 33222 AT1G69780.1.MP00225 14.506 - ATAC_1_1`；**拟南芥数据**（AT 基因、chr1–5），不能直接用于水稻，仅作格式/对照展示 |

### 15.5 汇总展示与示例

1. **AF 分布（rice350 chr1，734,408 记录 / 774,825 等位基因）**
   - `rare (<0.01)`：88,347；`low (0.01–0.05)`：128,430；`common (≥0.05)`：558,048；缺失 AF：0。
2. **SnpEff vs VEP 影响等级对照（chr1）**
   - SnpEff entry impacts：HIGH 4,878 / MODERATE 23,094；VEP CSQ entry impacts：HIGH 4,845 / MODERATE 23,063（差异约 0.5%–0.1%，方向与量级高度一致）。
   - VEP 主要 consequence 示例：`upstream_gene_variant` 549,908、`downstream_gene_variant` 519,404、`intergenic_variant` 218,258、`intron_variant` 110,798、`3_prime_UTR_variant` 25,870、`missense_variant` 20,418、`synonymous_variant` 16,147、`5_prime_UTR_variant` 15,109、`frameshift_variant` 3,914。
   - VEP 示例：`chr1:1098` 的 `TA>T` 得到 `upstream_gene_variant|MODIFIER||Os01g0100100|Transcript|Os01t0100100-01|protein_coding|||c.-2265delA|||||1884|1|...`（`CSQ` 字段）。
3. **ANNOVAR 主要结果**
   - 39,810 条 exonic 记录（含 `exonic;splicing` 25），exonic 变异分类见 15.4；ANNOVAR 输出 `output/chr1_annovar.OsIRGSP1058_multianno.txt` 与 `.vcf` 均为 530–535MB 级文件。
   - 说明：ANNOVAR 的 refGene/mRNA 为 chr1 自建版本（6,308 transcripts/5,225 genes），mRNA 中 N→A 替换 1,001 处、29 个基因名去掉非法字符，148 个 transcript 被标记 ORF 潜在问题；这些是 chr1 自定义注释库的限制，需在文档/结果中注明。
4. **保守性分值**
   - PhastCons 中位 0.1167、均值 0.2211、最大 0.998；PhyloP 均值 -0.3603、正分值比例 49.97%、min -5.327/max 1.266；覆盖 86.78% 的 chr1 变异位点（未覆盖位置多为 assembly gap/N 或未在 bedGraph 覆盖区）。
   - 示例（VCF POS / 1-based）：POS 1098 → PhastCons 0.00409、PhyloP -1.7947；POS 1318 → 0.00286 / -1.4083；POS 2097 → 0.61654 / 0.22867。
5. **PlantTFDB / PlantCADB 结论**
   - PlantTFDB：可用作水稻 TF 家族/序列/motif 资源（Oryza genus 56 个家族，20,496 条 TF 序列；Oryza sativa 4,299 条；chr1 `Os01g` 353 条头/274 个唯一基因；674 条 motif 元数据中 Oryza 仅 13 条），但需将 MSU/PlantTFDB IDs 映射到 `OsIRGSP1058` 的 `Os01g.../Os01t...` 体系；不是蛋白结构域注释来源。
   - PlantCADB：本地三个文件全部为拟南芥（AT 基因、chr1–5）ATAC/关联基因/footprint，chr1 benchmark 已完成（见 15.4）但**不能直接用于水稻**，只能作为拟南芥数据或 BED/bedj/bigWig 轨道格式参考；水稻需要另找水稻 ATAC/footprint 数据。

### 15.6 全量运行决策标准与结论

决策标准（预先设定）：chr1 无致命错误、错误率 < 1%、注释覆盖可接受（参考基因/转录本 ≥ 90%）、外推全量单工具耗时 ≤ 约 8h、且与 SnpEff 抽样无系统性矛盾。

- **VEP：GO（条件性）**。chr1 734,408 记录全部获得 CSQ，overlapped genes 5,324 / transcripts 6,360，`exit 0`；实测 307s（`--fork 16`，含 GFF/FASTA 启动开销）；按 `7,227,245 / 734,408 ≈ 9.84` 的输入记录比简单外推，全量处理约 50 分钟量级（按变异数 9.44 约 48 分钟，加启动/IO 预留），远低于 8h；磁盘需容纳约 6GB 级 VCF（chr1 591MB），`/data1` 2.6TB 足够。条件：全量前需要用全基因组 GFF3（不能只用 chr1）构建并排序/索引 GFF3，且准备全基因组 FASTA；当前 chr1 结果已验证 GFF/FASTA 流程可行。
- **ANNOVAR：GO（条件性）**。chr1 `exit 0`，734,408 loci / 774,825 alt variants，耗时 132.36s，max RSS 约 1.05GB；按 `9.84×` 记录外推约 22 分钟量级（含固定开销），远低于 8h；输出约 1GB 级/chr1，全量磁盘约 10GB 级，`/data1` 足够。条件/注意：需扩展 chr1 的自定义 refGene/mRNA 到全基因组（并处理 ORF 警告、非法基因名、mRNA N 碱基），输入 9,187 个 invalid alt allele 需在正式结果中保留/过滤策略说明。
- **PhastCons/PhyloP：可直接用于 chr1 范围 join**，chr1 覆盖 86.78%；可作为 INFO 字段或 bigWig 轨道；不是 gnomAD 的 pLI/LOEUF。
- **蛋白结构域/功能位点：当前阻塞（NO-GO 直到补齐工具/数据库）**。需下载 Pfam-A.hmm（约 658MB）配合本地 hmmer 或安装 InterProScan，或使用 UniProt 映射；chr1 蛋白子集已准备好（5,982 序列/4,970 基因），补齐后可快速跑 chr1 子集验证。
- **PlantTFDB：可用于 TF 分类/启动子 motif 分析（需 ID 映射）；PlantCADB：仅拟南芥对照，不可直接作为水稻注释（不作为水稻 GO 依据）。**

后续建议：当前优先复用已完成的 SnpEff `ANN` + AF + PhyloP/PhastCons 接入 ProteinPaint（无需再跑 VEP/ANNOVAR 才能展示）；若需要 VEP 的 SIFT/HGVS 或 ANNOVAR 基因注释，按上述条件扩展全基因组注释库后在 lab65 跑全量（预计 VEP ~50min、ANNOVAR ~22min 量级，结合 `/data1` 磁盘与队列调度）。

---

## 16. RiceVarMap 蛋白信息增强（2026-12-19）

根据“页面没有 protein 信息”的反馈，已同时补充**蛋白变化注释**与**蛋白结构域轨道**。

### 16.1 变异蛋白变化（VEP 116.3）

- 在 lab65 使用已安装的 `env_vep2` 对 RiceVarMap 的 6,984 个变异运行 VEP（chr1+chr2 自定义 GFF3 + `OsIRGSP1058.gz` FASTA），耗时约 4.11s，全部 6,984 条记录产出 `CSQ`。
- 将 VEP CSQ 代表性（最高影响）结果提取为 INFO 字段并按 ALT 写入 BCF：
  - `VEP_CONSEQ`、`VEP_IMPACT`、`VEP_GENE`、`VEP_TRANSCRIPT`、`VEP_HGVSC`、`VEP_HGVSP`、`VEP_PROTEIN_POSITION`、`VEP_AMINO_ACIDS`；
  - 保留 VEP `CSQ` 供 ProteinPaint `parse_CSQ` 生成 `mname`/蛋白变化（如 `p.Ala147Val`）；
  - `VEP_HGVSP/HGVSC` 去掉 transcript 前缀并做 URL 解码（如 `p.Ser188=`）。
- 数据路径：`tp/OsIRGSP1058/ricevarmap.OsIRGSP1058.bcf.gz`（269KB，含 CSQ，6,984 记录）及索引；同步到 `tp-local/OsIRGSP1058/`。
- 数据集配置 `server/dataset/ricevarmap.OsIRGSP1058.ts`（同步生成 `.js` 并部署）新增 `infoFields`：`VEP_IMPACT`（HIGH/MODERATE/LOW/MODIFIER 分类）、`VEP_CONSEQ`、`VEP_GENE`、`VEP_HGVSP`、`VEP_HGVSC`、`VEP_PROTEIN_POSITION`，并更新 dsinfo 的功能注释来源。

### 16.2 蛋白结构域/功能位点轨道（InterProScan + proteindomain.db）

- 从 `tp/anno/Oryza_sativa.IRGSP-1.0.62.gff3.gz` 导出 RiceVarMap 变异覆盖区域（chr1:1-140,000、chr2:1-140,000）的 **49 个基因、59 条蛋白**，通过 EBI InterProScan REST（PfamA、SMART、CDD、ProSiteProfiles、SuperFamily、MobiDBLite）完成结构域预测；结果 337 条命中，其中保留除 MobiDBLite 外的结构域/家族命中，构建 `tp/anno/db/proteindomain.OsIRGSP1058.db`（40 个蛋白有结构域，364 行，包含 `transcript:Os01t...` 与原始 ID 两种键；92KB）。
- 在 `dataset/OsIRGSP1058.js`（仓库 + `tp/dataset` + `tp-local/dataset`）新增：
  ```js
  proteindomain: {
    dbfile: "anno/db/proteindomain.OsIRGSP1058.db",
    statement: "select data from domain where isoform=? collate nocase"
  }
  ```
- 验证：`POST /pdomain` 返回 `SPL`（`transcript:Os01t0100900-01`）的 `PLP-dependent transferases`（SUPERFAMILY, 88-502）、`Pyridoxal-dependent decarboxylase conserved domain`（Pfam, 167-444）及 `RPS5`（`transcript:Os01t0100700-01`）的 `Ribosomal protein S7p/S5e` 等；浏览器 `/?genome=OsIRGSP1058&gene=SPL&mds3=RiceVarMap` 页面已显示结构域 legend，以及 `p.Leu145=`、`p.Lys148Asn` 等 HGVSp 和 `VEP impact` 图例（35 MODIFIER / 4 LOW / 3 MODERATE）。
- 说明：当前结构域数据库仅覆盖 RiceVarMap 变异所在的 chr1/chr2 近端区域 49 个基因（后续可按同样 InterProScan/批量流程扩展全基因组）；MobiDBLite 无序区命中未纳入蛋白结构域轨道。

### 16.3 SPL/RPS5 蛋白结构域未在蛋白轨道显示的原因与修复（2026-12-19）

- **现象**：`POST /pdomain` 与页面 PROTEIN legend 均能返回/列出 SPL（`PLP-dependent transferases` 88-502、`Pyridoxal-dependent decarboxylase conserved domain` 167-444）和 RPS5（`uS7_Eukaryote`、`Ribosomal protein S7`、`Ribosomal protein S7p/S5e` 13-200/40-200）的结构域，但主蛋白轨道只显示灰色条、无结构域色块，且坐标刻度显示 `RNA bp len` 而非 `Protein length`。因此不是“没有结构域”，而是基因模型缺少 CDS 信息导致未按蛋白模式渲染。
- **根因**：`tp/tools/build_genedb_from_gff3.py` 仅解析 `gene/mRNA/exon`，忽略 `CDS` 与 UTR 特征，且直接保存 GFF3 的 1-based inclusive 坐标，未转换为 ProteinPaint 基因模型要求的 0-based half-open 坐标。`/genelookup` 返回的 genemodel 因而缺少 `coding`、`cdslen`、`codingstart`、`codingstop`、`utr5`、`utr3`；客户端 `block.init` 在 `model.cdslen` 为空时把 `gmmode` 默认设为 `exononly`（RNA），而 `block.tk.usegm.js` 的 `render1gm()` 只在 `if (gm.coding)` 循环内绘制 protein domain 矩形，所以 legend 有结构域但轨道不画。
- **修复**：
  - 更新 `tp/tools/build_genedb_from_gff3.py`：解析 `CDS` 与 UTR，统一转换为 0-based half-open；`exon/coding/utr5/utr3/intron` 按转录方向 5'→3' 排序（负链降序）；计算 `cdslen`、`codingstart`、`codingstop`；优先 `Ensembl_canonical` 设为 `isdefault`；修正 description 误取上一行属性变量的问题。
  - 重建 `tp/anno/genes.OsIRGSP1058.db`（42,584 个转录本，42,582 个含 CDS；SPL 15 个 coding exon / cdslen 1,620 / 540 aa，RPS5 4 个 coding exon / cdslen 603 / 201 aa），同步到 `proteinpaintbrowser/tp-local/anno/genes.OsIRGSP1058.db`，旧库备份为 `genes.OsIRGSP1058.db.bak.20261219`，重启服务（PID 71240）。
- **验证**：
  - `/genelookup`（SPL）返回 `coding`、`cdslen:1620`、`codingstart:35742`、`codingstop:41007`、`utr5`、`utr3`；
  - 浏览器页面刻度变为 `Protein length`；SPL 蛋白轨道出现结构域色块（88-502、167-444），RPS5 出现 13-200/40-200 结构域色块；legend 正常；蛋白变化（如 SPL `p.Leu145=`、`p.Lys148Asn`、`p.Ala180Thr`，RPS5 `p.Ile124=`、`p.Arg160=`）按蛋白坐标定位；SPL 仅 favicon 404，RPS5 无 console 错误。
  - 结构域数据库仍只覆盖 RiceVarMap 变异所在 chr1/chr2 近端 49 个基因，后续可按相同流程扩展至全基因组。

---

## 17. 人类 hg38 sORF/uORF 与功能注释轨道接入（2026-12-19）

- **数据核对**：`rna_www/RawData/sorfvar_jbrowse` 与 `tp/anno` 中的 sORF/uORF 数据经检查均为人类 GRCh38（hg38）数据（染色体 chr1–chr22/X/Y，uORF 为 ENST/GSM 命名），不是水稻 OsIRGSP1058；经用户确认接入 **hg38 基因组页面**，不接入 disease_snv/disease_indel VCF 变异数据。
- **hg38 基因组配置**：
  - 在 `server/genome/hg38.base.ts`（并同步 `dataset/hg38.js` 本地部署副本）的 `tracks` 中新增：
    - `sORF Genes`：`__isgene: true`、`translatecoding: true`、`anno/sorf_genes.bed.gz`、`#32CD32`
    - `uORF Genes`：`translatecoding: true`、`anno/uorf_human.bed.gz`、`#FFD700`
    - `sORF Regions`（`anno/sorf_regions.bed.gz`、`#00CED1`）
    - `AMP Candidates`（`anno/amp_candidates.bed.gz`、`#FF6347`）
    - `Pfam Domains`（`anno/pfam_domains.bed.gz`、`#9370DB`）
    - `Signal Peptide`（`anno/signal_peptide.bed.gz`、`#3CB371`）
    - `TM Domain`（`anno/tm_domain.bed.gz`、`#FFA500`）
    - `MHC Strong Binders`（`anno/mhc_strong_binders.bed.gz`、`#DC143C`）
  - 这些轨道可在 hg38 基因组浏览器 `Tracks` 菜单中按需启用；不覆盖/修改水稻 RiceVarMap 页面。
- **sORF 基因模型与搜索**：
  - `tp/anno/genes.hg38.db` 已包含 30,214 条 sORF 条目（`genes`、`gene2coord`、`codingGenes` 表）；`/genelookup` 可检索 `sORF_chr...` 名称。
  - 修复 sORF 单外显子负链转录本在蛋白视图首碱基缺失导致的假提前终止：将 `genes.hg38.db` 中 30,214 条 sORF 的 genemodel 根 `stop` 统一 +1（与客户端 `step2_getseq` 的 `start+1..stop` 取序列约定对齐）；修复后 `sORF_chr1_89800_90049` 蛋白视图正常显示 82 aa + 终止密码子，不再出现 `Translating ... ends at 39 AA` 警告。
- **本地验证**：
  - `GET /genomes` 的 hg38 tracks 已包含上述 8 个新轨道；
  - `http://localhost:3456/?genome=hg38&gene=sORF_chr1_89800_90049`：显示 `Protein length` 刻度、82 aa 蛋白序列及终止密码子；
  - `http://localhost:3456/?genome=hg38&block=1&position=chr1:84000-92000`：启用轨道后显示 sORF Genes（含 `sORF_chr1_89800_90049` 绿色基因模型）与 AMP Candidates；`chr1:8893000-8894500` 显示 Pfam Domains 命中；`chr1:850000-858000` 显示 sORF Regions/TM Domain/AMP Candidates；`chr1:19074000-19076000` 显示 Signal Peptide；
  - 本地服务重启后验证通过（当前本地部署 `hg38.base.js` 已重新编译）。
- **网站部署更新**：使用 Node 20 兼容依赖的部署包重建并更新 `https://37qcb7zs5hi9n5tm2wg.traesite.cn/`（Site ID `37qcb7zs5hi9n5tm2wg`，部署 ID `dep_6b261be1b9da593acbd25734`，状态成功，仅自己可见）；站点包含 hg38 sORF/uORF 与功能注释轨道、RiceVarMap VEP/蛋白结构域数据；本地已先用 Node 20 完成构建与 sORF/水稻页面验证后再上传。
- **配置一致性**：同步 `server/genome/OsIRGSP1058.js` 与 `dataset/OsIRGSP1058.js`（含 `proteindomain` 配置）。

---

## 18. sORF 蛋白页并列 LEGEND feature 行与水稻页面变异联动修复（2026-12-19）

- **sORF 蛋白 feature 数据补充**：
  - Pfam：从 Pfam/InterPro 下载相关 HMM，用本地 HMMER `hmmsearch` 对 472 条 Pfam sORF 注释计算精确氨基酸起止坐标；448 条获得 HMM 精确命中（ali_from/ali_to），其余 24 条（Pfam 名称未匹配/无 HMM）回退为 ORF 全长区间。
  - TM Domain：对 712 个 TM sORF 蛋白序列批量调用 TMHMM 2.0，解析 `Topology` 得到 762 个跨膜螺旋 AA 区间（全部 sORF 均命中至少 1 个跨膜螺旋）。
  - Signal Peptide：对 254 个 Signal Peptide sORF 基于 N 端疏水区预测信号肽区间（原 BED 仅有 ORF 级坐标；外部 SignalP 服务不可用，因此采用本地可复现的 N 端疏水预测并在 description 中标注 predicted）。
  - AMP Candidates / MHC Strong Binders：按 ORF 全长范围写入 `PEPTIDE EVIDENCE`，description 中注明 ORF-level annotation。
  - 所有记录写入 `tp/anno/db/proteindomain.db`（按 sORF isoform 查询，共 30,787 条 feature 记录），并生成精简库 `tp/anno/db/proteindomain.sorf.hg38.db` 供线上部署使用。
- **前端蛋白页展示**：
  - `client/src/client.js` 新增 `domainkey()`，`getdomaintypes()` 支持 `group` / `feature_type`。
  - `client/src/block.tk.usegm.js` 的 `domainlegend()` 支持在 `PROTEIN` 之外生成并列 LEGEND 行：`sORF FEATURES`（Pfam/TM/Signal）与 `PEPTIDE EVIDENCE`（AMP/MHC）；`render1gm()` 绘制 feature 色带（PEPTIDE EVIDENCE 使用 35% 半透明底色，sORF FEATURES 为实色条带）；隐藏/显示/仅显示/颜色修改均按 `domainkey` 跨组生效。
  - `client/src/block.init.js` 颜色赋值同步使用含 group 的 key。
  - `server/src/routes/pdomain.ts` 修复带正链 `+` 后缀的 sORF isoform 被 `genomicNameRegexp` 误过滤的问题（如 `sORF_chr1_8893508_8893781_+` 现在可返回 Pfam feature）。
- **水稻页面点击基因联动变异修复**：
  - `client/src/block.js` 的 `to_proteinview()` 在从基因组浏览器点击基因/转录本打开蛋白页时，如果当前 block 没有 mds3 轨道，会从 `genome.datasets` 自动加入官方 mds3 数据集（`isMds`/`isMds3`，如 `RiceVarMap`），与从 `mds3=RiceVarMap` 入口打开一致。
  - 本地验证：`http://localhost:3456/?genome=OsIRGSP1058&block=1&position=chr1:25000-35000` 点击基因进入蛋白页后自动显示 `RiceVarMap`、`81 variants` 及变异图例。
  - 本地验证 sORF：`sORF_chr1_8893508_8893781` 显示 `sORF FEATURES: HMG14_17` 与 `PEPTIDE EVIDENCE: MHC Strong Binders`；`sORF_chr1_1614126_1614252` 显示 `TM Domain` 与 `MHC Strong Binders`。

---

## 19. 品牌更名与首页默认物种调整（2026-12-19）

- 左上角品牌文字由 `ProteinPaint` 改为 `PlantOmicsBrowser`（`client/src/header/AppHeader.ts`），同时浏览器标题改为 `PlantOmicsBrowser`（`front/public/index.html` 与本地部署 `public/index.html`）。
- 首页默认物种改为水稻：`serverconfig.json` 的 `defaultgenome` 从 `hg38` 改为 `OsIRGSP1058`；并在 `AppHeader.ts` 初始化基因组下拉框时按 `isdefault` 选中默认基因组，使首页下拉框默认显示 `rice OsIRGSP1058`、入口按钮显示 `OsIRGSP1058 genome browser`。
- 两分法 LEGEND（`sORF FEATURES` / `PEPTIDE EVIDENCE`）与 genome browser 进入蛋白视图自动继承 `RiceVarMap` 的修复保持生效。

---

## 20. 部署模板回写仓库与部署回传约定（2026-12-22）

- 已将 TraeSite 线上部署版配置/适配脚本模板补回仓库 `deploy/`：
  - `deploy/serverconfig.json`：部署版配置（`defaultgenome: OsIRGSP1058`、端口 8000、hg38 9 条赛道、`proteindomain.sorf.hg38.db`、RiceVarMap 数据集等）
  - `deploy/build.sh`：Node.js 20 FunctionWeb 构建脚本（官方 npm registry、better-sqlite3 兼容重建、构建与产物校验）
  - `deploy/run.sh`：运行时脚本（将 `data/tp` 复制到 `${TMPDIR:-/tmp}`，解码 `.b64` 数据，通过 `PP_SERVERCONFIG_OVERRIDES` 注入临时 `tpmasterdir/cachedir/port`）
- 同步修正仓库根 `serverconfig.json` 的 `defaultgenome` 为 `OsIRGSP1058`；同步本地运行/验证目录 `proteinpaintbrowser/serverconfig.json` 的 `whiteListPaths`，并将 `deploy/` 模板复制到 `proteinpaintbrowser/deploy/`。
- **后续约定**：每次修改部署版配置或代码后，必须将修改后的配置和代码同步回本地运行/验证目录（旧目录 `/Users/siyangming/Desktop/genomics-data/proteinpaintbrowser` 已不存在；当前本地验证在 `/Users/siyangming/GitHub/proteinpaint`，`../tp` 指向 `/Users/siyangming/Desktop/genomics-data/tp`），并提交推送到 GitHub 仓库默认开发分支（`master` / `plantomicsbrowser`）。

---

## 21. RiceVarMap 三注释补齐与代码归档（2026-12-25）

### 21.1 SnpEff 补跑

- 在 lab65 使用 SnpEff 5.4c 内置 `Oryza_sativa` 数据库直接对 `input/ricevarmap/ricevarmap.vcf`（6,984 条记录 / 8,219 个 ALT）运行 `snpEff ann -noStats Oryza_sativa`，6,984/6,984 记录全部命中。
- 生成 `output/ricevarmap_snpeff.vcf`，保留原始 `ANN`/`LOF`/`NMD` INFO，并按最高 `Annotation_Impact` 摘要为 `SNPEFF_IMPACT`、`SNPEFF_ANNOTATION`、`SNPEFF_GENE`、`SNPEFF_HGVSC`、`SNPEFF_HGVSP`。
- SnpEff IMPACT（记录级）：HIGH 26 / MODERATE 171 / LOW 156 / MODIFIER 6,631。
- 早期按坐标从 `9311_HHZ_350_annotated.vcf.gz`（文件名带不可见不换行空格）回填的方案仅匹配约 1,492/8,219 alleles，覆盖不足，已停用并仅留作 legacy 对照。

### 21.2 ANNOVAR refGene（chr1-chr2）

- 从 `chr1_2.sorted.gff3.gz` 与 `OsIRGSP1058.gz` 构建 ANNOVAR `refGene`/mRNA 库；修复 GFF 坐标排序导致首外显子/早外显子早于 mRNA 行而漏建的问题，改为两阶段解析（先收集 transcript，再挂载 exon/CDS）。
- 重建后 refGene 库包含 11,530 条转录本 / 9,550 个唯一基因条目；对 RiceVarMap 6,984 条记录运行 `table_annovar.pl -buildver OsIRGSP1058 -protocol refGene -operation g -vcfinput -nastring . -polish`，`exit 0`。
- ANNOVAR 输出会按 indel 规范化/多等位拆分（8,219 unique variants），合并时按原始 VCF ID（`Otherinfo6`）归并回原始 6,984 条记录，6,984/6,984 命中，缺失 0。
- 合并字段：`ANNOVAR_FUNC`、`ANNOVAR_GENE`、`ANNOVAR_GENE_DETAIL`、`ANNOVAR_EXONIC_FUNC`、`ANNOVAR_AA_CHANGE`；ANNOVAR 分类计数见 `out/ricevarmap_annotation_summary.tsv`（记录级含外显子注释 313 条；ANNOVAR 的 upstream/downstream 默认 1 kb 窗口，更远位点为带最近基因距离的 intergenic）。

### 21.3 BCF 合并与 dataset 配置

- 合并脚本 `04_merge_annotation_fields.py` 以原始备份 `ricevarmap.OsIRGSP1058.bcf.gz.bak.20261225`（含 VEP 字段）为底本，按 `(CHROM,POS,REF,ALT)` 合并 SnpEff，按原始 VCF ID 合并 ANNOVAR；生成 `ricevarmap.OsIRGSP1058.bcf.gz`（630KB，6,984 记录 / 8,219 ALT）及 `.csi` 索引，已替换 `/Users/siyangming/Desktop/genomics-data/tp/OsIRGSP1058/`。
- 合并后 INFO 新增 SnpEff `ANN`/`LOF`/`NMD`/`SNPEFF_*` 与 ANNOVAR `ANNOVAR_*` 字段；VEP `CSQ`/`VEP_*` 与 `RVM_CLASS`/`RiceVarMap_AF` 保持不变。
- 更新 `server/dataset/ricevarmap.OsIRGSP1058.ts`（并重新编译 `.js`）：`dsinfo` 的功能注释来源更新为 `Ensembl VEP 116.3 (GFF3, IRGSP-1.0) + SnpEff 5.4c + ANNOVAR (chr1-chr2 refGene)`；`infoFields` 新增 SnpEff 5 项（IMPACT 带 legend 分类）与 ANNOVAR 5 项（`ANNOVAR_FUNC`、`ANNOVAR_EXONIC_FUNC` 带 legend 分类，含 stopgain/startloss/stoploss）。
- 本地验证：本地服务（Node 26，`NODE_BIN` 指向 `/opt/homebrew/Cellar/node/26.12.0/bin/node`）已在端口 3456 启动；`GET /termdb/config?genome=OsIRGSP1058&dslabel=RiceVarMap` 返回全部新增 INFO 字段与 category 配置；`POST /termdb/mds3` 查询 `chr1:7000-9500` 返回 27 个变异点并包含 `SNPEFF_IMPACT`、`SNPEFF_ANNOTATION`、`ANNOVAR_FUNC`、`ANNOVAR_EXONIC_FUNC`、`ANNOVAR_AA_CHANGE` 等字段。

### 21.4 本地管理目录与仓库归档

- Obsidian 管理目录已建立：`02 萃取/variantAnnotation/`，目录结构参考 `PlanteccDNADB/02 萃取/eccAnnotation`，包含 `README.md`、`environment.yml`、`config/reference_map.tsv`、`scripts/`（`00_check_env.sh`、VEP `01_run_vep_ricevarmap.sh`、SnpEff `02_run_snpeff_ricevarmap.sh`、ANNOVAR 建库与运行 `03_*`、合并 `04_merge_annotation_fields.py`、`run_pipeline.sh`）、`legacy/`、`work/logs/`、`work/annotation_stats/merge_stats.json`、`out/ricevarmap_annotation_summary.tsv`，共 22 个文件。
- 同一份代码/配置同步保存到仓库 `scripts/variantAnnotation/`，便于 GitHub 版本管理与后续复现。

---

## 22. RiceVarMap 三注释重新部署 TraeSite（2026-12-25）

- 使用当前 `plantomicsbrowser` 提交树（`ef280bcd4`）重新准备 Node.js 20 FunctionWeb 部署源，本地重编 `client`（esbuild）与 `front`（webpack）静态 bundle，包含 `PlantOmicsBrowser` 品牌与首页标题；`/bin/`、`/cards/` 作为静态资源独立上传，服务端 ZIP 保留精简源码与部署数据。
- 部署数据准备：将最小 `data/tp` 中的 genomes/refGene/tbi、sORF/uORF 等 8 个 bed.gz/tbi、RiceVarMap BCF/CSI 编码为 `.b64`（避免嵌套压缩包预检超限），并在 `data/tp/anno/db/` 加入 `proteindomain.sorf.hg38.db`、`proteindomain.OsIRGSP1058.db`；运行时由 `run.sh` 解码到 `${TMPDIR}`。
- 部署适配修复（已回写仓库 `deploy/`）：
  - `deploy/build.sh`：补齐 `@sjcrh` 共享包运行时复制（`proteinpaint-shared`、`proteinpaint-types`、`augen`、`proteinpaint-python`、`proteinpaint-r`、`proteinpaint-rust` 的 `package.json`/`index.js`/`dist`），复制 `server/package.json`；产物检查改为逐项报出缺失文件；部署源临时锁定 `better-sqlite3@12.8.0` 并 rebuild target Node 20（13.2.0 的 prebuilt 需要 GLIBC_2.33，线上运行时 glibc 较旧）。
  - `deploy/run.sh`：解码 `.b64` 后 `touch` 所有 `.tbi`，保证 tabix 索引不早于数据文件。
  - `deploy/serverconfig.json`：最小数据集下为 hg38 关闭 `snp`/`hicenzymefragment`/`blacklists`，为 hg19 关闭 `proteindomain`/`repeatmasker`/`snp`/`hicenzymefragment`/`hicdomain`/`blacklists` 并将 tracks 限定为 RefGene，避免初始化校验读取未上传的大文件。
  - `public/index.html`：标题修正为 `PlantOmicsBrowser`。
- 成功部署：Site `37qcb7zs5hi9n5tm2wg`，Deployment `dep_6b2e3801527ba343a57e2336`，URL `https://37qcb7zs5hi9n5tm2wg.traesite.cn/`，状态 `succeeded`，当前访问策略 `public`（`access_policy=2`）；上传大小：服务端 ZIP `9,367,852` bytes（上限 `262,144,000`），静态资源 `28,125,707` bytes（上限 `1,073,741,824`）。
- 线上验证：`/healthcheck` 返回 `status=ok`、RiceVarMap `dsSummary.done=1`；`/termdb/config?genome=OsIRGSP1058&dslabel=RiceVarMap` 返回新增 `SNPEFF_IMPACT`（4 类）、`SNPEFF_ANNOTATION`、`SNPEFF_GENE`、`SNPEFF_HGVSP`、`SNPEFF_HGVSC`、`ANNOVAR_FUNC`（8 类）、`ANNOVAR_EXONIC_FUNC`（9 类）、`ANNOVAR_GENE`、`ANNOVAR_GENE_DETAIL`、`ANNOVAR_AA_CHANGE`；`POST /termdb/mds3` 查询 `chr1:7000-9500` 返回结果包含 `SNPEFF_IMPACT`、`SNPEFF_ANNOTATION`、`ANNOVAR_FUNC` 等字段；首页标题为 `PlantOmicsBrowser`。

---

## 23. 修复 RiceVarMap 水稻转录本蛋白视图与 PROTEIN 图例色彩（2026-12-25）

- **现象**：线上 RiceVarMap 的水稻转录本蛋白页（如 `SPL`）只显示 `RNA bp len` 坐标，蛋白轨道为灰色，缺少与 `PROTEIN` 图例颜色对应的结构域色块，变异标签也只显示 `c.xxx` 而缺少 `p.xxx` 氨基酸变化。
- **根因**：线上部署源使用的 `data/tp/anno/genes.OsIRGSP1058.db` 仍是 48KB 精简旧库（29 个基因），缺少 `cdslen`/`codingstart`/`codingstop`/`coding`/`utr5`/`utr3` 等 CDS 信息；前端 `block.init` 在 `model.cdslen` 为空时退回 RNA 模式，因此不绘制蛋白结构域轨道色块。本地使用完整 `genomics-data/tp` 中的 34MB 水稻基因库，故本地正常。
- **修复**：重新准备部署源时将 `data/tp/anno/genes.OsIRGSP1058.db` 替换为完整基因库（42,584 条转录本，含 CDS/coding 坐标），重新打包部署；其余注释 BCF、图例字段、`PlantOmicsBrowser` 品牌与静态资源保持不变。
- **部署**：Deployment `dep_6b2e3b7a87849b93aaf3acf5`，状态 `succeeded`，URL `https://37qcb7zs5hi9n5tm2wg.traesite.cn/`；服务端 ZIP `16,604,922` bytes（上限 `262,144,000`），静态资源 `28,125,707` bytes（上限 `1,073,741,824`）；访问策略保持 `public`（`access_policy=2`）。
- **线上验证**（无头浏览器打开 `/?genome=OsIRGSP1058&mds3=RiceVarMap&gene=SPL`）：坐标变为 `Protein length`；`PROTEIN` 图例的紫色/青色分别对应蛋白轨道上的结构域色块；变异标签恢复 `p.Leu145=`、`p.Lys148Asn`、`p.Ala180Thr`、`p.Thr400Met`、`p.Asp498=`、`p.Gly510=` 等氨基酸变化；`/healthcheck` 为 `ok`，RiceVarMap `SNPEFF_*`/`ANNOVAR_*` 字段保持正常。

---

## 24. RiceVarMap 三注释完整流程（原生结果 + PlantOmicsBrowser 格式，2026-12-25）

- **流程脚本**（仓库 `scripts/variantAnnotation/scripts/`，并同步到本地 Obsidian `variantAnnotation/` 与 lab65 `bench_chr1/variantAnnotation/`）：
  - `00_check_env.sh`：检查参考 FASTA/GFF3、输入 VCF、VEP/SnpEff/ANNOVAR 与 bcftools。
  - `01_run_vep_ricevarmap.sh`：运行 Ensembl VEP 116.3（GFF3 + IRGSP-1.0，移除不兼容的 `--database 0` 参数），输出 `output/native/vep/ricevarmap_vep.vcf` 及 summary/warnings。
  - `02_run_snpeff_ricevarmap.sh`：运行 SnpEff 5.4c `Oryza_sativa`，输出 `output/native/snpeff/ricevarmap_snpeff.vcf`（保留完整 ANN/LOF/NMD）。
  - `03_build_annovar_refgene_chr1_2.py` + `03_run_annovar_ricevarmap.sh`：构建 chr1-chr2 refGene 库（11,530 转录本 / 9,550 唯一基因条目）并运行 ANNOVAR，输出 `output/native/annovar/ricevarmap_annovar.*`（multianno.txt、multianno.vcf、exonic_variant_function、variant_function、avinput、refGene.log 等全部保留）。
  - `04_merge_annotation_fields.py`：从三个原生结果转换生成 `output/plantomicsbrowser/ricevarmap.OsIRGSP1058.annotated.vcf`、`.bcf.gz` + `.csi`、`.info_fields.tsv`；保留原生 `CSQ`、`ANN`、`LOF`、`NMD`，并输出 VEP 全部 CSQ 字段摘要（29 个 VEP_* 字段，含 VEP_ALL_CONSEQ/GENES/TRANSCRIPTS）、SnpEff 16 个 ANN 字段摘要（SNPEFF_* 16 个 + LOF/NMD 摘要）、ANNOVAR 全部 5 个 refGene 注释列（ANNOVAR_*），共 60 个 INFO 字段；VEP 摘要选择逻辑按 VEP 标准严重度排序（与既有 BCF 8 个 VEP_* 字段逐位一致）。
  - `run_pipeline.sh`：`all` 顺序执行检查、VEP、SnpEff、ANNOVAR、转换合并。
- **输出归档（两套输出各保留一份）**：
  - 本地：`/Users/siyangming/Library/Mobile Documents/iCloud~md~obsidian/Documents/Atlas/01 项目（Project）/植物基因组浏览器/02 萃取/variantAnnotation/out/{native,plantomicsbrowser}/`（共 24MB）
  - lab65：`/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1/variantAnnotation/out/{native,plantomicsbrowser}/`，与 `bench_chr1/output/{native,plantomicsbrowser}/` 一致。
  - 统计：`work/annotation_stats/annotation_stats.json`（6,984 records / 8,219 ALT alleles；VEP CSQ 6,984/6,984；SnpEff 6,984/6,984；ANNOVAR 6,984/6,984，缺失 0）；`out/ricevarmap_annotation_summary.tsv` 82 行分类统计。
- **PlantOmicsBrowser 本地配置**：`server/dataset/ricevarmap.OsIRGSP1058.ts`（并编译 `.js`）将 `infoFields` 扩展为 60 个字段，全部新增字段可在变异详情中查看；本地 RiceVarMap 数据已替换为完整注释 BCF，本地 `/termdb/config` 返回 60 个字段、`/termdb/mds3` 返回新字段；无头浏览器验证 `SPL` 蛋白视图仍正常显示 `Protein length`、结构域色块与 `p.xxx` 氨基酸变化；无页面错误。

---

## 25. 完整 60 字段 RiceVarMap 注释部署到 TraeSite（2026-12-25）

- 将完整注释 BCF（60 个 INFO 字段）与扩展后的 `ricevarmap.OsIRGSP1058.ts`/`.js` 更新到部署源并重新部署到 Site `37qcb7zs5hi9n5tm2wg`。
- Deployment `dep_6b2e5a7fa56c8ee0167b095e`，状态 `succeeded`，URL `https://37qcb7zs5hi9n5tm2wg.traesite.cn/`；服务端 ZIP `16,710,786` bytes（上限 `262,144,000`），静态资源 `28,125,707` bytes（上限 `1,073,741,824`），访问策略保持 `public`。
- 线上验证：`/termdb/config` 返回 60 个 `infoFields`，包含 `VEP_ALL_CONSEQ`、`VEP_CDS_POSITION`、`VEP_CODONS`、`SNPEFF_TRANSCRIPT`、`SNPEFF_AA_POS`、`SNPEFF_LOF`、`ANNOVAR_AA_CHANGE` 等；`POST /termdb/mds3` 查询 `chr1:7000-9500` 返回 27 个点并带新增字段；`/healthcheck` 为 `ok`、`dsSummary.done=1`；无头浏览器验证 `SPL` 仍显示 `Protein length` 与 6 个 `p.xxx` 氨基酸标签，无页面错误。

---

## 26. eQTL effect 流程并入 variantAnnotation（2026-12-25）

- **新增流程脚本**（仓库 `scripts/variantAnnotation/scripts/`，已同步本地 Obsidian `variantAnnotation/` 与 lab65 `bench_chr1/variantAnnotation/`）：
  - `05_run_matrixeqtl.R`：统一 MatrixEQTL 驱动（modelLINEAR，支持 params.tsv / CLI，输出原生 `SNP / gene / beta / t-stat / p-value / FDR`，cis/trans 双输出）。
  - `05_run_eqtl_effect.sh`：eQTL effect 计算包装脚本；输入基因型矩阵、表达矩阵、可选协变量、SNP/基因位置表；需 `RSCRIPT` 指向安装了 `MatrixEQTL` 的 R 环境。
  - `05b_extract_eqtl_effects.py`：从 HZAU 333 原生 MatrixEQTL cis 结果（`/data1/users/siyangming/PlantOmicsBrowser/rice333/osa_hzau_eQTL_cis.txt.gz`，85M 行 / 1.4GB）按 RiceVarMap `vg*` ID 提取全部 cis-eQTL effect 行，保留原生列。
  - `06_merge_eqtl_effects.py`：将 eQTL effect 表合并进 PlantOmicsBrowser BCF/VCF；最强 pair 输出 `EQTL_GENE`、`EQTL_BETA`、`EQTL_TSTAT`、`EQTL_PVALUE`、`EQTL_FDR`（如有）、`EQTL_DIRECTION`（positive/negative/zero，带图例分类），全部 pair 输出 `EQTL_PAIR_COUNT`、`EQTL_ALL_GENES`、`EQTL_ALL_BETAS`、`EQTL_ALL_TSTATS`、`EQTL_ALL_PVALUES`、`EQTL_ALL_FDRS`（按 p-value 排序、`|` 对齐）。
  - `run_pipeline.sh` 新增 `eqtl` / `extract-eqtl` / `merge-eqtl`，`all` 在无重算配置时自动执行提取 + 合并；配置见 `config/eqtl_reference.tsv`。
- **本次结果**：RiceVarMap 共有 3,501 个变异获得 HZAU 333 cis-eQTL effect（28,147 个 SNP-gene 对 / 118 个 eQTL 基因；positive 1,955、negative 1,546）；原生 effect 表保留在 `out/native/eqtl/ricevarmap_hzau333_eqtl_cis.tsv`，最终 BCF 含 72 个 INFO 字段（60 + 12 个 eQTL 字段）。解析检查：R 脚本 parse 通过，Shell `bash -n` 与 Python `py_compile` 通过。
- **PlantOmicsBrowser 配置**：`ricevarmap.OsIRGSP1058.ts`/`.js` 新增 12 个 eQTL infoFields 与 `eqltdirection` legend 分类；本地服务重启后 `/termdb/config` 返回 72 字段，`/termdb/mds3` 查询 `chr1:1000-2000` 的 `chr1:1202 T>C` 返回 `EQTL_GENE=LOC_Os01g01312`、`EQTL_BETA=-0.0364738821196129`、`EQTL_TSTAT=-18.1101108180876`、`EQTL_PVALUE=1.08453932491395e-47`、`EQTL_DIRECTION=negative`、`EQTL_PAIR_COUNT=11`。
- **线上部署**：Deployment `dep_6b2e61f40929749705eb7b81`，状态 `succeeded`，URL `https://37qcb7zs5hi9n5tm2wg.traesite.cn/`；服务端 ZIP `17,609,725` bytes（上限 `262,144,000`），静态资源 `28,125,707` bytes（上限 `1,073,741,824`），访问策略保持 `public`；线上 `/termdb/config` 返回 72 字段，`/termdb/mds3` 返回 eQTL 字段，`/healthcheck` 为 `ok`。

---

## 27. PlantOmicsBrowser 独立版本编号与发行版 Release（2026-12-25）

- 本项目已完全独立于原版上游开发，版本编号从上游 `2.x` 改为独立起始版本 **`1.0.0`**：
  - 所有工作区包（root、server、client、front、shared/types、shared/utils、container/full、container/server、container/deps、augen、python、rust、R）版本统一为 `1.0.0`，内部 `@sjcrh/*` 依赖约束与 `package-lock.json` 同步为 `1.0.0`。
  - `CHANGELOG.md` 新增 `## 1.0.0` 独立发行说明；`data-manifest.json` 的 `proteinpaint_version` 更新为 `1.0.0`。
- 先前的过渡发行标签 `v2.235.0-plantomicsbrowser.1` 已撤回并删除，重新以独立版本发布：
  - Tag：`v1.0.0`
  - Release 标题：`PlantOmicsBrowser v1.0.0`
  - URL：https://github.com/SiYangming/proteinpaint/releases/tag/v1.0.0
  - 状态：已发布正式 Release（非 draft / 非 prerelease），target branch `plantomicsbrowser`
  - 发布说明包含：PlantOmicsBrowser 品牌与水稻默认基因组、RiceVarMap 72 字段功能注释（VEP/SnpEff/ANNOVAR + eQTL effect）、完整 variantAnnotation 流程、水稻蛋白视图与部署模板。
- 使用 fork 仓库 `SiYangming/proteinpaint` 直接创建 tag/release，未触发上游 `stjude/proteinpaint` 的 npm/Docker 发布工作流；默认分支源码 ZIP/TAR 由 GitHub Release 自动生成。
- **线上 v1.0.0 部署**：`deploy/run.sh` 增加 `.csi` 索引时间戳 touch（避免 BCF 索引早于数据文件导致 `index file is older than the data file`）；Deployment `dep_6b30d9c8797613267d8bdaa0`，状态 `succeeded`；线上 `/healthcheck` 返回 `status=ok`、`pkgver=1.0.0-19700101.08:00`（基础版本 `1.0.0`，本地/线上无上游构建时间戳时使用占位后缀）、`dsSummary.done=1`；`/termdb/config` 返回 72 字段且 eQTL 字段存在；服务端 ZIP `17,609,661` bytes，静态资源 `28,125,707` bytes，访问策略保持 `public`。

---

## 28. variantAnnotation 补全 eQTL effect 计算流程（2026-12-27）

- **新增输入准备脚本** `scripts/variantAnnotation/scripts/05a_prepare_eqtl_inputs.py`（同步 lab65 `bench_chr1/variantAnnotation/scripts/` 与本地 Obsidian `variantAnnotation/scripts/`）：
  - 从 `config/eqtl_reference.tsv` 读取 HZAU 333 全基因组基因型/表达矩阵与 MSU7 基因位置表；`genes_location` 已补为 `/data1/users/siyangming/PlantOmicsBrowser/rice333/PBJ_2022_287_accession/apa_run/refer_genome/msu7.0/geneloc.txt`。
  - 自动按 RiceVarMap `vg*` ID 从 9.39M 行基因型矩阵抽取 **4,291 个变异**；对齐样本列（原生基因型 `0_C003` → 表达矩阵 `C003`，267/267 样本全部匹配）；染色体统一为 `chr1`，基因位置转为 MatrixEQTL 需要的 4 列带表头格式。
  - 输出 `work/eqtl/input/{ricevarmap_genotype.tsv,ricevarmap_expression.tsv,ricevarmap_snpsloc.tsv,ricevarmap_geneloc.tsv}`，统计 `work/annotation_stats/eqtl_input_stats.json`（15,909 个有位置的表达基因；缺失基因型按 MatrixEQTL 默认行均值策略处理）。
- **计算流程接入**：
  - `05_run_eqtl_effect.sh` 自动调用 `05a_prepare_eqtl_inputs.py`，自动解析项目本地 R 库 `work/Rlib`、Rscript 路径与 MatrixEQTL；在 lab65 将已有源码 `/data1/users/siyangming/PlantOmicsBrowser/eQTL/MatrixEQTL` 安装到 `work/Rlib`（MatrixEQTL 2.3）。
  - `run_pipeline.sh` 新增 `prepare-eqtl`，并将 `eqtl` / `extract-eqtl` / `merge-eqtl` 串入流程；`all` 默认 `EQTL_MODE=auto`：MatrixEQTL 可用时自动“准备输入 → 计算 cis/trans effect → 提取 RiceVarMap effect → 合并 BCF”，不可用时回退到已有 HZAU 333 原生 cis 结果提取；也支持 `EQTL_MODE=compute|extract` 强制选择。
  - `00_check_env.sh` 新增 eQTL compute 就绪检查；`config/eqtl_reference.tsv` 与 `README.md` 已补齐输入准备、MatrixEQTL 安装、`EQTL_MODE` 和参数说明。
- **lab65 实际运行结果**（`run_pipeline.sh prepare-eqtl` + `run_pipeline.sh eqtl`）：
  - 输入：4,291 个 RiceVarMap 变异 × 267 样本 × 15,909 基因；无协变量，`modelLINEAR`，cis p-value 阈值 `1e-4`、trans 阈值 `1e-6`、cis 距离 1 Mb。
  - 原生计算输出：`output/native/eqtl/ricevarmap_eqtl_eQTL_cis.txt`（33,903 行，含 FDR）与 `ricevarmap_eqtl_eQTL_trans.txt`（1,261,853 行，含 FDR），日志 `logs/ricevarmap_eqtl.stdout.log` / `.stderr.log`；转换后的 RiceVarMap 子集表 `output/native/eqtl/ricevarmap_matrixeqtl_eqtl_cis.tsv`（3,364 个变异 / 33,903 对 / 134 基因；统计 `work/annotation_stats/eqtl_compute_stats.json`）。
  - 与已有 HZAU 333 原生提取表（3,501 变异 / 28,147 对 / 118 基因）比较：25,653 个共同 SNP-gene pair 上 beta 相关系数 0.9967；示例 `vg0100011131-LOC_Os01g01010` 计算 beta=-0.334413、t-stat=-4.91198、p=1.57975e-6、FDR=2.83656e-5。因模型/输入配置差异，计算版与原生提取版数值不完全相同，两个原生表均保留。
  - 临时 BCF 合并验证通过：计算版成功写入 12 个 `EQTL_*` INFO 字段（含 `EQTL_FDR`），3,364 个变异 / 33,903 对 / 134 基因；当前归档/线上 `out/plantomicsbrowser/ricevarmap.OsIRGSP1058.bcf.gz` 仍保留已验证的 HZAU 333 原生提取版本，未覆盖现有部署数据。
- **同步归档**：lab65 `variantAnnotation/out/native/eqtl/` 与本地 Obsidian `variantAnnotation/out/native/eqtl/` 新增 `ricevarmap_eqtl_eQTL_cis.txt`、`ricevarmap_matrixeqtl_eqtl_cis.tsv`；`work/annotation_stats/` 新增 `eqtl_input_stats.json`、`eqtl_compute_stats.json`（计算输入与 trans 大文件仅保留 lab65 工作目录）。
