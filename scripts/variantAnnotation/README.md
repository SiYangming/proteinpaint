# variantAnnotation（RiceVarMap 功能注释流程）

## 目录职责

- 目标管理目录：`02 萃取/variantAnnotation/`
- 代码目录：`scripts/`、`environment.yml`、`legacy/`
- 数据配置：`config/reference_map.tsv`
- 工作目录：`work/`（`work/logs/` 运行日志、`work/annotation_stats/merge_stats.json` 合并统计）
- 输出汇总：`out/ricevarmap_annotation_summary.tsv`

本流程对 RiceVarMap 的 6,984 个位点（8,219 个 ALT 等位基因，chr1-chr2 subset）补齐 VEP + SnpEff + ANNOVAR 三种功能注释，并合并到 `ricevarmap.OsIRGSP1058.bcf.gz`。

## 环境与数据根

- 参考基因组：`OsIRGSP1058.gz`（IRGSP-1.0）
- 基因注释：`chr1_2.sorted.gff3.gz`（RAP2022-09-01）
- 输入 VCF：`ricevarmap.vcf`（6,984 条记录，8,219 ALT）
- 注释 BCF：`/Users/siyangming/Desktop/genomics-data/tp/OsIRGSP1058/ricevarmap.OsIRGSP1058.bcf.gz`
- 原始未合并 BCF 备份：`ricevarmap.OsIRGSP1058.bcf.gz.bak.20261225`（含 VEP 字段，作为合并输入）
- lab65 工作目录：`/data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1`
- VEP 环境：`work/env_vep2`（Ensembl VEP 116.3）
- SnpEff 环境：`/data1/users/siyangming/miniforge3/envs/snpeff`（SnpEff 5.4c，内置 `Oryza_sativa` 数据库）
- ANNOVAR 脚本：`work/annovar/table_annovar.pl`（ANNOVAR 2025-03-02）

在 cmnode/lab65 上的环境初始化参考 `environment.yml` 与 `scripts/00_check_env.sh`。

## 三个注释工具

### 1) Ensembl VEP 116.3

脚本：`scripts/01_run_vep_ricevarmap.sh`。

- 使用 GFF3 注释与 IRGSP-1.0 FASTA，对 RiceVarMap VCF 注释。
- 输出 `output/ricevarmap_vep.vcf`，含原始 `CSQ` 与摘要 INFO：`VEP_CONSEQ`、`VEP_IMPACT`、`VEP_GENE`、`VEP_TRANSCRIPT`、`VEP_HGVSC`、`VEP_HGVSP`、`VEP_PROTEIN_POSITION`、`VEP_AMINO_ACIDS`。
- 这些 VEP 字段已包含在原始 BCF 备份中；本次合并以该备份为底本保留 VEP 字段。

### 2) SnpEff 5.4c

脚本：`scripts/02_run_snpeff_ricevarmap.sh`。

- 直接对 `ricevarmap.vcf` 全量运行 SnpEff `ann -noStats Oryza_sativa`，6,984/6,984 记录命中。
- 保留原始 `ANN`、`LOF`、`NMD` INFO，并在合并时按最高 `Annotation_Impact`（HIGH > MODERATE > LOW > MODIFIER）摘要为 `SNPEFF_IMPACT`、`SNPEFF_ANNOTATION`、`SNPEFF_GENE`、`SNPEFF_HGVSC`、`SNPEFF_HGVSP`。
- 早期备选的 `02b_backfill_snpeff_from_350_vcf.py` 按坐标从 350 材料注释 VCF 回填仅匹配 1,492/8,219 alleles，覆盖不足，**未用于最终结果**，仅留作 legacy 对照。

### 3) ANNOVAR refGene

脚本：`scripts/03_build_annovar_refgene_chr1_2.py` 与 `scripts/03_run_annovar_ricevarmap.sh`。

- 从 `chr1_2.sorted.gff3.gz` + `OsIRGSP1058.gz` 构建 chr1-chr2 区域 ANNOVAR `refGene`/mRNA 库（修复了 GFF 按坐标排序导致首外显子早于 mRNA 行而漏建的问题，采用两阶段解析）。
- 得到 11,530 条转录本 / 9,550 个唯一基因条目。
- ANNOVAR `table_annovar.pl -buildver OsIRGSP1058 -protocol refGene -operation g -vcfinput -nastring . -polish` 输出 `ricevarmap_annovar.OsIRGSP1058_multianno.txt`。
- 合并字段：`ANNOVAR_FUNC`、`ANNOVAR_GENE`、`ANNOVAR_GENE_DETAIL`、`ANNOVAR_EXONIC_FUNC`、`ANNOVAR_AA_CHANGE`。
- ANNOVAR 的 indel 输入会按规范化/多等位拆分，因此合并时使用原始 VCF ID（`Otherinfo6`）归并回原始 6,984 条记录；ANNOVAR 的 `upstream/downstream` 默认窗口为 1 kb，所以更远位点显示为带最近基因距离的 `intergenic`。

### 4) 合并与输出

脚本：`scripts/04_merge_annotation_fields.py`。

- 输入未合并的 VEP BCF 备份（可用 `RICEVARMAP_BCF` 覆盖）、SnpEff VCF（`RICEVARMAP_SNPEFF_VCF`）与 ANNOVAR multianno（`RICEVARMAP_ANNOVAR_TXT`）。
- SnpEff 按 `(CHROM, POS, REF, ALT)` 匹配；ANNOVAR 优先按原始 VCF ID 匹配；多等位/多转录本注释用 `|` 拼接并去重。
- 本次匹配：6,984/6,984 记录命中 SnpEff，6,984/6,984 命中 ANNOVAR，缺失 0。
- 生成 BCF 后需建立 `.csi` 索引。

## 运行

在 lab65 上：

```bash
cd /data1/users/siyangming/PlantOmicsBrowser/rice350_9311_HHZ/bench_chr1
bash scripts/00_check_env.sh
bash scripts/01_run_vep_ricevarmap.sh
bash scripts/02_run_snpeff_ricevarmap.sh
bash scripts/03_run_annovar_ricevarmap.sh
```

本地合并（先把 SnpEff VCF 与 ANNOVAR multianno 下载到本地）：

```bash
export RICEVARMAP_BCF=/Users/siyangming/Desktop/genomics-data/tp/OsIRGSP1058/ricevarmap.OsIRGSP1058.bcf.gz.bak.20261225
export RICEVARMAP_SNPEFF_VCF=/tmp/ricevarmap_annot/ricevarmap_snpeff.vcf
export RICEVARMAP_ANNOVAR_TXT=/tmp/ricevarmap_annot/ricevarmap_annovar.OsIRGSP1058_multianno.txt
python3 scripts/04_merge_annotation_fields.py
bcftools view -Ob -o /tmp/ricevarmap_annot/ricevarmap.OsIRGSP1058.bcf.gz /tmp/ricevarmap_annot/ricevarmap.OsIRGSP1058.all_annotated.vcf
bcftools index -f -c /tmp/ricevarmap_annot/ricevarmap.OsIRGSP1058.bcf.gz
cp /tmp/ricevarmap_annot/ricevarmap.OsIRGSP1058.bcf.gz /Users/siyangming/Desktop/genomics-data/tp/OsIRGSP1058/ricevarmap.OsIRGSP1058.bcf.gz
cp /tmp/ricevarmap_annot/ricevarmap.OsIRGSP1058.bcf.gz.csi /Users/siyangming/Desktop/genomics-data/tp/OsIRGSP1058/ricevarmap.OsIRGSP1058.bcf.gz.csi
```

## 当前结果

- BCF 总记录数：6,984；ALT 等位基因数：8,219（保持原多等位结构，未拆分记录）。
- INFO 字段：原有 `RVM_CLASS`、`RiceVarMap_AF`、VEP `CSQ`/`VEP_*` + 新增 SnpEff `ANN`/`LOF`/`NMD`/`SNPEFF_*` + ANNOVAR `ANNOVAR_*`。
- SnpEff IMPACT（记录级）：HIGH 26 / MODERATE 171 / LOW 156 / MODIFIER 6,631。
- ANNOVAR 功能：记录级含外显子注释 313 条，含 AAChange 313 条；其余以 intergenic、upstream/downstream、intronic、UTR 为主（`ANNOVAR_FUNC` 支持 `|` 拼接多注释）。
- 合并统计见 `work/annotation_stats/merge_stats.json`；分类计数见 `out/ricevarmap_annotation_summary.tsv`。
- 前端字段与 legend 配置在 `proteinpaint/server/dataset/ricevarmap.OsIRGSP1058.ts`（`infoFields`）。

## legacy

- `legacy/summarize_chr1.py`、`legacy/build_annovar_refgene_chr1.py`、`legacy/extract_chr1.sh`：早期 chr1 benchmark 脚本，保留供追溯，不作为主流程入口。
- `scripts/02b_backfill_snpeff_from_350_vcf.py`：早期低覆盖坐标回填方案，未用于最终结果。
