# variantAnnotation（RiceVarMap 完整功能注释流程）

将 RiceVarMap 输入 VCF 依次注释 VEP、SnpEff、ANNOVAR，保留三个软件的**原生结果**，再转换为 **PlantOmicsBrowser BCF 展示格式**。两种类型的输出各保留一份，并同步到本地 `variantAnnotation/` 与 lab65。

## 目录结构

```text
variantAnnotation/
  README.md
  environment.yml
  config/reference_map.tsv
  config/eqtl_reference.tsv
  scripts/
    00_check_env.sh
    01_run_vep_ricevarmap.sh
    02_run_snpeff_ricevarmap.sh
    03_build_annovar_refgene_chr1_2.py
    03_run_annovar_ricevarmap.sh
    04_merge_annotation_fields.py
    05a_prepare_eqtl_inputs.py  准备 RiceVarMap 子集基因型/表达矩阵与位置表
    05_run_matrixeqtl.R        MatrixEQTL 统一驱动（计算 beta / t-stat / p-value / FDR）
    05_run_eqtl_effect.sh      eQTL effect 计算包装脚本（自动准备输入 + MatrixEQTL）
    05b_extract_eqtl_effects.py 从 MatrixEQTL 原生 cis 结果提取 RiceVarMap effect
    06_merge_eqtl_effects.py   将 eQTL effect 合并进 PlantOmicsBrowser BCF
    run_pipeline.sh
  legacy/
  out/
    native/
      vep/          VEP 原生 VCF + summary HTML + warnings
      snpeff/       SnpEff 原生 VCF（ANN / LOF / NMD）
      annovar/      ANNOVAR 原生 multianno.txt / multianno.vcf / exonic_variant_function / variant_function / avinput 等
      eqtl/         MatrixEQTL 原生 cis/trans 结果 + HZAU 333 提取表 + RiceVarMap 计算子集表
    plantomicsbrowser/
      ricevarmap.OsIRGSP1058.annotated.vcf
      ricevarmap.OsIRGSP1058.bcf.gz (+ .csi)
      ricevarmap.OsIRGSP1058.info_fields.tsv
    ricevarmap_annotation_summary.tsv
  work/
    annotation_stats/annotation_stats.json, eqtl_extract_stats.json, eqtl_input_stats.json, eqtl_compute_stats.json, merge_stats.json
    eqtl/input/   MatrixEQTL 实际读取的 RiceVarMap 子集矩阵与位置表
    logs/
```

## 环境与路径

- 输入 VCF：`/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1/input/ricevarmap/ricevarmap.vcf`（6,984 records / 8,219 ALT alleles）
- 参考 FASTA：`input/ref/OsIRGSP1058.gz`
- 基因注释：`input/ref/chr1_2.sorted.gff3.gz`
- VEP 环境：`work/env_vep2`（Ensembl VEP 116.3）
- SnpEff 环境：`/data1/users/siyangming/miniforge3/envs/snpeff`（SnpEff 5.4c，内置 `Oryza_sativa`）
- ANNOVAR：`work/annovar/table_annovar.pl` + `work/annovar_db_chr1_2/OsIRGSP1058_refGene.txt` / `_refGeneMrna.fa`
- bcftools：`/data1/users/siyangming/miniforge3/envs/bcftools/bin/bcftools`
- PlantOmicsBrowser 数据集配置：`proteinpaint/server/dataset/ricevarmap.OsIRGSP1058.ts`

所有脚本支持 `RICEVARMAP_BASE` 覆盖工作根目录；输入、输出和临时路径也可用环境变量覆盖。

## 一步运行

在 lab65 上：

```bash
cd /data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1
RICEVARMAP_BASE="$PWD" bash variantAnnotation/scripts/run_pipeline.sh all
```

分步运行：

```bash
bash variantAnnotation/scripts/run_pipeline.sh check
bash variantAnnotation/scripts/run_pipeline.sh vep
bash variantAnnotation/scripts/run_pipeline.sh snpeff
bash variantAnnotation/scripts/run_pipeline.sh annovar
bash variantAnnotation/scripts/run_pipeline.sh convert
bash variantAnnotation/scripts/run_pipeline.sh prepare-eqtl    # 生成 RiceVarMap 子集矩阵/位置表
bash variantAnnotation/scripts/run_pipeline.sh eqtl            # MatrixEQTL 计算 cis/trans effect
bash variantAnnotation/scripts/run_pipeline.sh extract-eqtl    # 提取原生 MatrixEQTL 结果（默认 HZAU 333）
bash variantAnnotation/scripts/run_pipeline.sh merge-eqtl      # 合并 eQTL effect 到 BCF
```

`run_pipeline.sh all` 依次执行：环境检查 → VEP → SnpEff → ANNOVAR → 转换合并 → eQTL。eQTL 阶段由 `EQTL_MODE` 控制：

- `EQTL_MODE=auto`（默认）：R + MatrixEQTL 可用时自动执行 `05a_prepare_eqtl_inputs.py` + `05_run_eqtl_effect.sh` 重算 effect，再按 RiceVarMap 变异提取并合并；不可用时回退到已有 HZAU 333 原生 cis 结果提取 + 合并。
- `EQTL_MODE=compute`：强制用 MatrixEQTL 从基因型+表达矩阵计算，缺失环境则报错。
- `EQTL_MODE=extract`：只使用 `EQTL_SOURCE_TSV`（默认 HZAU 333 原生 cis 结果）提取并合并。

## 流程步骤与输出

### 1) VEP（`01_run_vep_ricevarmap.sh`）

使用 GFF3 + IRGSP-1.0 FASTA 注释输入 VCF，保留完整原生 CSQ 字段（Allele、Consequence、IMPACT、SYMBOL、Gene、Feature_type、Feature、BIOTYPE、EXON、INTRON、HGVSc、HGVSp、cDNA_position、CDS_position、Protein_position、Amino_acids、Codons、Existing_variation、DISTANCE、STRAND、FLAGS、SYMBOL_SOURCE、HGNC_ID、SOURCE、HGVS_OFFSET 等）。

原生输出：`output/native/vep/ricevarmap_vep.vcf`（及 `_summary.html`、`_warnings.txt`）。

### 2) SnpEff（`02_run_snpeff_ricevarmap.sh`）

使用内置 `Oryza_sativa` 数据库运行 `snpEff ann -noStats`，保留完整原生 `ANN`（16 列）、`LOF`、`NMD`。

原生输出：`output/native/snpeff/ricevarmap_snpeff.vcf`。

### 3) ANNOVAR（`03_run_annovar_ricevarmap.sh`）

先用 `03_build_annovar_refgene_chr1_2.py` 从 GFF3 + FASTA 构建 chr1-chr2 refGene/mRNA 库（两阶段解析，避免 GFF 按坐标排序导致首外显子早于 mRNA 行而漏建；11,530 transcripts / 9,550 unique gene entries），再运行 `table_annovar.pl -buildver OsIRGSP1058 -protocol refGene -operation g -vcfinput -nastring . -polish`。

原生输出：`output/native/annovar/ricevarmap_annovar.OsIRGSP1058_multianno.txt`、`.OsIRGSP1058_multianno.vcf`、`.avinput`、`.refGene.exonic_variant_function`、`.refGene.exonic_variant_function.orig`、`.refGene.variant_function`、`.refGene.fa`、`.refGene.log`。多等位/indel 在原文件中按 ANNOVAR 规范化拆分，原始 VCF ID 保存在 `Otherinfo6`。

### 4) 转换为 PlantOmicsBrowser 展示格式（`04_merge_annotation_fields.py`）

脚本从三个原生结果构建 PlantOmicsBrowser BCF，并同时保留所有原生字段：

- VEP：保留原始 `CSQ`，按 VEP 标准严重度排序选择最严重 CSQ 条目后输出全部摘要字段：`VEP_CONSEQ`、`VEP_IMPACT`、`VEP_GENE`、`VEP_TRANSCRIPT`、`VEP_HGVSC`、`VEP_HGVSP`、`VEP_PROTEIN_POSITION`、`VEP_AMINO_ACIDS`、`VEP_ALLELE`、`VEP_SYMBOL`、`VEP_GENE_ID`、`VEP_FEATURE_TYPE`、`VEP_BIOTYPE`、`VEP_EXON`、`VEP_INTRON`、`VEP_CDNA_POSITION`、`VEP_CDS_POSITION`、`VEP_CODONS`、`VEP_EXISTING_VARIATION`、`VEP_DISTANCE`、`VEP_STRAND`、`VEP_FLAGS`、`VEP_SYMBOL_SOURCE`、`VEP_HGNC_ID`、`VEP_SOURCE`、`VEP_HGVS_OFFSET`、`VEP_ALL_CONSEQ`、`VEP_ALL_GENES`、`VEP_ALL_TRANSCRIPTS`（以及未知 CSQ 扩展字段）。
- SnpEff：保留原始 `ANN`/`LOF`/`NMD`，输出全部 16 个 ANN 字段摘要：`SNPEFF_ALLELE`、`SNPEFF_ANNOTATION`、`SNPEFF_IMPACT`、`SNPEFF_GENE`、`SNPEFF_GENE_ID`、`SNPEFF_FEATURE_TYPE`、`SNPEFF_TRANSCRIPT`、`SNPEFF_BIOTYPE`、`SNPEFF_RANK`、`SNPEFF_HGVSC`、`SNPEFF_HGVSP`、`SNPEFF_CDNA_POS`、`SNPEFF_CDS_POS`、`SNPEFF_AA_POS`、`SNPEFF_DISTANCE`、`SNPEFF_ERROR`，以及 `SNPEFF_LOF`/`SNPEFF_NMD` 摘要。
- ANNOVAR：输出全部 refGene 注释列摘要：`ANNOVAR_FUNC`、`ANNOVAR_GENE`、`ANNOVAR_GENE_DETAIL`、`ANNOVAR_EXONIC_FUNC`、`ANNOVAR_AA_CHANGE`；完整原始列（含 `Otherinfo1-11`）保留在原生 multianno.txt 中。
- 输出：`output/plantomicsbrowser/ricevarmap.OsIRGSP1058.annotated.vcf`、`ricevarmap.OsIRGSP1058.bcf.gz` + `.csi`、`ricevarmap.OsIRGSP1058.info_fields.tsv`、`work/annotation_stats/annotation_stats.json`。

预期：6,984 records / 8,219 ALT alleles；VEP CSQ 6,984/6,984；SnpEff 6,984/6,984；ANNOVAR 6,984/6,984，缺失 0。

### 5) eQTL effect 计算与转换（`05_*` + `06_*`）

eQTL effect 计算采用 MatrixEQTL `modelLINEAR`（`expression ~ genotype + covariates`），输出标准列 `SNP / gene / beta / t-stat / p-value`（若输入含 FDR 则保留 `FDR`）：

- `05a_prepare_eqtl_inputs.py`：从 `config/eqtl_reference.tsv` 指定的 HZAU 333 全基因组基因型/表达矩阵准备 RiceVarMap 子集输入：
  - 按 RiceVarMap `vg*` ID 从 9.39M 行基因型矩阵中抽取 6,984 个变异；
  - 自动对齐样本列（原生基因型 `0_C003` → 表达矩阵 `C003`）；
  - 生成直接供 MatrixEQTL 使用的 `work/eqtl/input/ricevarmap_genotype.tsv`、`ricevarmap_expression.tsv`、`ricevarmap_snpsloc.tsv`、`ricevarmap_geneloc.tsv`（染色体统一为 `chr1`，基因位置转为 `geneid chr left right` 4 列带表头），可选 `ricevarmap_covariates.tsv`；
  - 统计写入 `work/annotation_stats/eqtl_input_stats.json`；MatrixEQTL 对缺失基因型按默认行均值填补。
- `05_run_matrixeqtl.R`：统一 MatrixEQTL 驱动（支持 `params.tsv` 与 `--SNP-file ...` 两种调用方式；自动 BLAS/线程调优、cis/trans 双输出）。参数示例见 `config/eqtl_reference.tsv`：
  - HZAU 333：`/data1/users/siyangming/PlantOmicsBrowser/rice333/osa_hzau_snp_genotype.txt`（基因型）、`osa_hzau_GE.txt`（表达）、`osa_hzau_snp_location.txt`（SNP 位置）、`PBJ_2022_287_accession/apa_run/refer_genome/msu7.0/geneloc.txt`（基因位置）。
- `05_run_eqtl_effect.sh`：计算模式包装脚本。默认自动调用 `05a_prepare_eqtl_inputs.py` 生成子集输入，再运行 MatrixEQTL；输出原生 `output/native/eqtl/ricevarmap_eqtl_eQTL_cis.txt` 与 `ricevarmap_eqtl_eQTL_trans.txt`（按 `EQTL_CIS_P=1e-4`、`EQTL_TRANS_P=1e-6` 阈值，可覆盖）。需可用的 `RSCRIPT` 与 `MatrixEQTL`；项目本地库目录为 `work/Rlib`，可从已有源码安装：
  ```bash
  R CMD INSTALL -l work/Rlib /data1/users/siyangming/PlantOmicsBrowser/eQTL/MatrixEQTL
  ```
  也支持通过 `EQTL_SNP_FILE` / `EQTL_EXP_FILE` / `EQTL_COV_FILE` / `EQTL_SNP_LOC` / `EQTL_GENE_LOC` 直接指定输入（`EQTL_AUTO_PREPARE=0` 关闭自动准备）。
- `05b_extract_eqtl_effects.py`：从 MatrixEQTL 原生 cis 结果按 RiceVarMap 的 `vg*` ID 提取所有 cis-eQTL effect 行，保留原生列。默认源为已有 HZAU 333 原生 cis 结果（`/data1/users/siyangming/PlantOmicsBrowser/rice333/osa_hzau_eQTL_cis.txt.gz`，1.4GB / 85M 行），输出 `output/native/eqtl/ricevarmap_hzau333_eqtl_cis.tsv`；本次提取 3,501 个变异 / 28,147 对 / 118 基因。使用 `EQTL_SOURCE_TSV` 可改为新计算的 `ricevarmap_eqtl_eQTL_cis.txt`，输出 `ricevarmap_matrixeqtl_eqtl_cis.tsv`。
- `06_merge_eqtl_effects.py`：将 eQTL effect 表合并进 `ricevarmap.OsIRGSP1058.bcf.gz`（追加 12 个 INFO 字段，同时更新 `annotated.vcf`、`info_fields.tsv` 与 `annotation_stats.json`）：
  - 最强 pair（最小 p-value）：`EQTL_GENE`、`EQTL_BETA`、`EQTL_TSTAT`、`EQTL_PVALUE`、`EQTL_FDR`（如有）、`EQTL_DIRECTION`（positive/negative/zero，带 legend 分类）
  - 全部 pair：`EQTL_PAIR_COUNT`、`EQTL_ALL_GENES`、`EQTL_ALL_BETAS`、`EQTL_ALL_TSTATS`、`EQTL_ALL_PVALUES`、`EQTL_ALL_FDRS`（如有）
  - 多对效应按 p-value 升序以 `|` 对齐拼接，原生表保留完整精度。
  - 效应定义：`beta` 为每增加一个效应等位基因剂量时目标基因表达量的线性模型效应大小（回归斜率），`t-stat` 为斜率显著性统计量，`p-value` 为对应显著性。

## 已同步输出与验证

- 本地归档：`/Users/siyangming/Library/Mobile Documents/iCloud~md~obsidian/Documents/Atlas/01 项目（Project）/植物基因组浏览器/02 萃取/variantAnnotation/out/`
- lab65 归档：`/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1/variantAnnotation/out/`
- eQTL 已保留两类原生输出：
  - HZAU 333 原生 cis 提取表：`out/native/eqtl/ricevarmap_hzau333_eqtl_cis.tsv`（3,501 个变异 / 28,147 对 / 118 基因，当前归档 PlantOmicsBrowser BCF 使用此版本）；
  - MatrixEQTL 从 HZAU 333 基因型/表达矩阵重算的本流程输出：`out/native/eqtl/ricevarmap_eqtl_eQTL_cis.txt`（含 FDR）、`out/native/eqtl/ricevarmap_eqtl_eQTL_trans.txt`，以及 RiceVarMap 子集转换表 `out/native/eqtl/ricevarmap_matrixeqtl_eqtl_cis.tsv`（3,364 个变异 / 33,903 对 / 134 基因）；准备输入统计 `work/annotation_stats/eqtl_input_stats.json`、提取统计 `work/annotation_stats/eqtl_compute_stats.json`。
  - 计算模式输入（保留在 lab65 工作目录）：`work/eqtl/input/`（4,291 个 RiceVarMap 变异 × 267 样本，15,909 个有位置信息的表达基因）。
- 本地 PlantOmicsBrowser 数据已更新为完整注释 BCF，`ricevarmap.OsIRGSP1058.ts` 已加入全部新增 INFO 字段配置；本地 `/termdb/config` 返回 72 个字段（60 个功能注释 + 12 个 eQTL 字段），`/termdb/mds3` 返回新字段，水稻 `SPL` 蛋白视图正常显示 `Protein length`、结构域色块与 `p.xxx` 氨基酸变化。

## legacy

- `legacy/summarize_chr1.py`、`legacy/build_annovar_refgene_chr1.py`、`legacy/extract_chr1.sh`：早期 chr1 benchmark 脚本。
- `scripts/02b_backfill_snpeff_from_350_vcf.py`：早期低覆盖坐标回填方案，仅作对照，不在主流程中。
