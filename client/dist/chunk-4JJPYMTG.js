import {
  make_table_2col
} from "./chunk-WUBUTTA3.js";

// src/block.mds.expressionstat.js
var color_noinfo = "#858585";
function init_config(cfg) {
  if (!cfg.datatype) cfg.datatype = "FPKM";
  if (!cfg.itemcolor) cfg.itemcolor = "green";
  if (!cfg.ase) cfg.ase = {};
  if (cfg.ase.qvalue == void 0) cfg.ase.qvalue = 0.05;
  if (cfg.ase.meandelta_monoallelic == void 0) cfg.ase.meandelta_monoallelic = 0.3;
  if (cfg.ase.asemarkernumber_biallelic == void 0) cfg.ase.asemarkernumber_biallelic = 0;
  if (!cfg.ase.color_noinfo) cfg.ase.color_noinfo = color_noinfo;
  if (!cfg.ase.color_uncertain) cfg.ase.color_uncertain = "#A8E0B5";
  if (!cfg.ase.color_biallelic) cfg.ase.color_biallelic = "#40859C";
  if (!cfg.ase.color_monoallelic) cfg.ase.color_monoallelic = "#d95f02";
  if (!cfg.outlier) cfg.outlier = {};
  if (cfg.outlier.pvalue_cutoff == void 0) cfg.outlier.pvalue_cutoff = 0.05;
  if (cfg.outlier.rank_asehigh_cutoff == void 0) cfg.outlier.rank_asehigh_cutoff = 0.1;
  if (!cfg.outlier.color_outlier) cfg.outlier.color_outlier = "#FF8875";
  if (!cfg.outlier.color_outlier_asehigh) cfg.outlier.color_outlier_asehigh = "blue";
}
function measure(v, cfg) {
  if (!cfg) return;
  v.estat = {};
  if (v.ase && cfg.ase) {
    const qvalue = v.ase.qvalue || v.ase.geometricmean;
    if (qvalue == void 0) {
      v.estat.ase_noinfo = true;
    } else if (qvalue <= cfg.ase.qvalue) {
      if (v.ase.mean_delta >= cfg.ase.meandelta_monoallelic) {
        v.estat.ase_monoallelic = true;
      } else {
        v.estat.ase_uncertain = true;
      }
    } else {
      if (v.ase.ase_markers == cfg.ase.asemarkernumber_biallelic) {
        v.estat.ase_biallelic = true;
      } else {
        v.estat.ase_uncertain = true;
      }
    }
  } else {
    v.estat.ase_noinfo = true;
  }
  if (v.outlier && cfg.outlier) {
    if (v.outlier.test_whitelist) {
      if (v.outlier.test_whitelist.pvalue <= cfg.outlier.pvalue_cutoff) {
        v.estat.outlier = true;
      } else {
        if (v.estat.ase_monoallelic) {
          if (Number.isInteger(v.outlier.test_whitelist.rank) && Number.isInteger(v.outlier.test_whitelist.size) && v.outlier.test_whitelist.rank / v.outlier.test_whitelist.size <= cfg.outlier.rank_asehigh_cutoff) {
            v.estat.outlier_asehigh = true;
            v.outlier.test_whitelist.asehigh = true;
          }
        }
      }
    } else if (v.outlier.test_biallelic) {
      if (v.outlier.test_biallelic.pvalue <= cfg.outlier.pvalue_cutoff) {
        v.estat.outlier = true;
      } else {
        if (v.estat.ase_monoallelic) {
          if (Number.isInteger(v.outlier.test_biallelic.rank) && Number.isInteger(v.outlier.test_biallelic.size) && v.outlier.test_biallelic.rank / v.outlier.test_biallelic.size <= cfg.outlier.rank_asehigh_cutoff) {
            v.estat.outlier_asehigh = true;
            v.outlier.test_biallelic.asehigh = true;
          }
        }
      }
    } else if (v.outlier.test_entirecohort) {
      if (v.outlier.test_entirecohort.pvalue <= cfg.outlier.pvalue_cutoff) {
        v.estat.outlier = true;
      } else {
        if (v.estat.ase_monoallelic) {
          if (Number.isInteger(v.outlier.test_entirecohort.rank) && Number.isInteger(v.outlier.test_entirecohort.size) && v.outlier.test_entirecohort.rank / v.outlier.test_entirecohort.size <= cfg.outlier.rank_asehigh_cutoff) {
            v.estat.outlier_asehigh = true;
            v.outlier.test_entirecohort.asehigh = true;
          }
        }
      }
    }
  }
}
function showsingleitem_table(v, cfg, table) {
  if (!v.estat) return;
  if (cfg.no_ase) return;
  if (v.ase) {
    const tr = table.append("tr");
    tr.append("td").attr("colspan", 2).style("background", ase_color(v, cfg)).style("color", "white").html(
      (v.estat.ase_monoallelic ? "Mono-allelic" : v.estat.ase_biallelic ? "Bi-allelic" : "ASE uncertain") + "<br>(allele-specific expression)"
    );
    const lst = [
      {
        k: "#SNPs heterozygous in DNA",
        v: v.ase.markers
      },
      {
        k: "#SNPs showing ASE in RNA",
        v: v.ase.ase_markers
      },
      {
        k: "Mean delta of ASE SNPs",
        v: v.ase.mean_delta
      }
    ];
    if (v.ase.qvalue) {
      lst.push({
        k: "Q-value",
        v: v.ase.qvalue
      });
    } else if (v.ase.geometricmean) {
      lst.push({
        k: "Geometric mean of binomial P-values of ASE SNPs",
        v: v.ase.geometricmean
      });
    }
    const td = tr.append("td");
    make_table_2col(td, lst);
  } else {
    const tr = table.append("tr");
    tr.append("td").attr("colspan", 3).style("background", cfg.ase.color_noinfo).style("color", "white").text("No info on allele-specific expression");
  }
  if (v.outlier) {
    if (v.outlier.test_whitelist) {
      const tr = table.append("tr");
      tr.append("td").attr("colspan", 2).text("Outlier (white list)");
      const lst = [];
      for (const k in v.outlier.test_whitelist) {
        lst.push({ k, v: v.outlier.test_whitelist[k] });
      }
      const td = tr.append("td");
      make_table_2col(td, lst);
      if (v.outlier.test_whitelist.asehigh) {
        td.append("div").style("background", cfg.outlier.color_outlier_asehigh).style("padding", "2px 10px").style("color", "white").text("ASE high");
      }
    }
    if (v.outlier.test_biallelic) {
      const tr = table.append("tr");
      tr.append("td").attr("colspan", 2).text("Outlier (biallelic)");
      const lst = [];
      for (const k in v.outlier.test_biallelic) {
        lst.push({ k, v: v.outlier.test_biallelic[k] });
      }
      const td = tr.append("td");
      make_table_2col(td, lst);
      if (v.outlier.test_biallelic.asehigh) {
        td.append("div").style("background", cfg.outlier.color_outlier_asehigh).style("padding", "2px 10px").style("color", "white").text("ASE high");
      }
    }
    if (v.outlier.test_entirecohort) {
      const tr = table.append("tr");
      tr.append("td").attr("colspan", 2).text("Outlier (all samples)");
      const lst = [];
      for (const k in v.outlier.test_entirecohort) {
        lst.push({ k, v: v.outlier.test_entirecohort[k] });
      }
      const td = tr.append("td");
      make_table_2col(td, lst);
      if (v.outlier.test_entirecohort.asehigh) {
        td.append("div").style("background", cfg.outlier.color_outlier_asehigh).style("padding", "2px 10px").style("color", "white").text("ASE high");
      }
    }
  }
}
function ase_color(v, cfg) {
  if (cfg.no_ase) return color_noinfo;
  if (!cfg.ase) return color_noinfo;
  if (!v.estat) return cfg.ase.color_noinfo;
  if (v.estat.ase_monoallelic) return cfg.ase.color_monoallelic;
  if (v.estat.ase_biallelic) return cfg.ase.color_biallelic;
  if (v.estat.ase_uncertain) return cfg.ase.color_uncertain;
  return cfg.ase.color_noinfo;
}
function ui_config(holder, cfg, tk, call) {
  const indent = 30;
  {
    const row = holder.append("div").style("margin-bottom", "5px");
    row.append("span").html("If Q-VALUE &le;&nbsp;");
    row.append("input").attr("type", "number").style("width", "50px").property("value", cfg.ase.qvalue).on("keyup", (event) => {
      if (event.code != "Enter" && event.code != "NumpadEnter") return;
      let v = Number.parseFloat(event.target.value);
      if (!v || v <= 0) {
        return;
      }
      if (cfg.ase.qvalue == v) {
        return;
      }
      cfg.ase.qvalue = v;
      call();
    });
    row.append("span").html("&nbsp;:");
  }
  {
    const row = holder.append("div").style("margin", "0px 5px 5px " + indent + "px");
    row.append("span").html("If MEAN_DELTA &ge;&nbsp;");
    row.append("input").attr("type", "number").style("width", "50px").property("value", cfg.ase.meandelta_monoallelic).on("keyup", (event) => {
      if (event.code != "Enter" && event.code != "NumpadEnter") return;
      let v = Number.parseFloat(event.target.value);
      if (!v || v <= 0) {
        return;
      }
      if (cfg.ase.meandelta_monoallelic == v) {
        return;
      }
      cfg.ase.meandelta_monoallelic = v;
      call();
    });
    row.append("span").html("&nbsp;:&nbsp;");
  }
  holder.append("div").style("margin", "0px 5px 5px " + indent * 2 + "px").html(
    'Is <span style="background:' + cfg.ase.color_monoallelic + ';padding:1px 5px;color:white;">mono-allelic expression</span>'
  );
  holder.append("div").style("margin", "0px 5px 5px " + indent + "px").html("Else:");
  holder.append("div").style("margin", "0px 5px 5px " + indent * 2 + "px").html(
    'Is <span style="background:' + cfg.ase.color_uncertain + ';padding:1px 5px;color:white;">ASE uncertain</span>'
  );
  holder.append("div").style("margin", "0px 5px 5px 0px").html("Else:");
  {
    const row = holder.append("div").style("margin", "0px 5px 5px " + indent + "px");
    row.append("span").html("If number of ASE markers &le;&nbsp;");
    row.append("input").attr("type", "number").style("width", "50px").property("value", cfg.ase.asemarkernumber_biallelic).on("keyup", (event) => {
      if (event.code != "Enter" && event.code != "NumpadEnter") return;
      let v = Number.parseInt(event.target.value);
      if (v < 0) {
        return;
      }
      if (cfg.ase.asemarkernumber_biallelic == v) {
        return;
      }
      cfg.ase.asemarkernumber_biallelic = v;
      call();
    });
    row.append("span").html("&nbsp;:&nbsp;");
  }
  holder.append("div").style("margin", "0px 5px 5px " + indent * 2 + "px").html(
    'Is <span style="background:' + cfg.ase.color_biallelic + ';padding:1px 5px;color:white;">bi-allelic expression</span>'
  );
  holder.append("div").style("margin", "0px 5px 5px " + indent + "px").html("Else:");
  holder.append("div").style("margin", "0px 5px 5px " + indent * 2 + "px").html(
    'Is <span style="background:' + cfg.ase.color_uncertain + ';padding:1px 5px;color:white;">ASE uncertain</span>'
  );
  holder.append("div").style("margin", "10px").append("button").text("Default ASE parameters").on("click", () => {
    cfg.ase.qvalue = 0.05;
    cfg.ase.meandelta_monoallelic = 0.3;
    cfg.ase.asemarkernumber_biallelic = 0;
    call();
  });
}

export {
  init_config,
  measure,
  showsingleitem_table,
  ase_color,
  ui_config
};
//# sourceMappingURL=chunk-4JJPYMTG.js.map
