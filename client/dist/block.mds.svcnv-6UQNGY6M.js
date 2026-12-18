import {
  ase_color,
  init_config,
  measure,
  showsingleitem_table,
  ui_config
} from "./chunk-4JJPYMTG.js";
import {
  legend_newrow
} from "./chunk-TWAXFI6R.js";
import {
  schemeCategory20
} from "./chunk-V2OJLJSK.js";
import {
  gene_searchbox
} from "./chunk-JTH2EKXZ.js";
import {
  getsjcharts
} from "./chunk-MKAF2BHB.js";
import "./chunk-CHZW26V2.js";
import {
  appear2 as appear,
  axisstyle,
  client_exports,
  disappear2 as disappear,
  fillbar,
  first_genetrack_tolist,
  flyindi,
  font,
  make_table_2col,
  may_findmatchingsnp,
  newpane,
  ranksays,
  require_debounce,
  sayerror,
  snp_printhtml,
  tab2box,
  tab_wait,
  textlensf,
  tkt as tkt2
} from "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import {
  Menu
} from "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import {
  escapeHtml
} from "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import {
  dofetch,
  dofetch2,
  dofetch3,
  vcfparsemeta
} from "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import {
  axisRight,
  axisTop,
  bplen,
  common_exports,
  dt2label,
  dtcnv,
  dtfusionrna,
  dtitd,
  dtloh,
  dtsnvindel,
  dtsv,
  getMax_byiqr,
  gmmode,
  invalidcoord,
  mclass,
  mclassitd,
  string2pos,
  tkt,
  vcfcopymclass
} from "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import {
  linear,
  log,
  ordinal
} from "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import {
  select_default
} from "./chunk-I6Y4O3RR.js";
import {
  rgb
} from "./chunk-BD2KF65J.js";
import {
  __toESM
} from "./chunk-HS5PO5ZQ.js";

// src/block.mds.svcnv.samplematrix.js
var customkey_svcnv = "svcnv";
var customkey_vcf = "vcf";
var customkey_expression = "expression";
async function createnewmatrix_withafeature(_p) {
  const { feature, tk, block, limitsamplebyeitherannotation, limitbysamplesetgroup } = _p;
  const pane = newpane({
    x: 100,
    y: 100,
    close: () => {
      flyindi(pane.pane, tk.config_handle);
      pane.pane.style("display", "none");
    }
  });
  if (limitsamplebyeitherannotation) {
    const a = limitsamplebyeitherannotation[0];
    if (a) {
      pane.header.html(
        '<span style="font-size:.8em;opacity:.5">' + escapeHtml(tk.name) + "</span> " + escapeHtml(a.value)
      );
    }
  } else if (limitbysamplesetgroup) {
    pane.header.html(
      '<span style="font-size:.8em;opacity:.5">' + escapeHtml(tk.name) + "</span> " + escapeHtml(limitbysamplesetgroup.name)
    );
  } else {
    pane.header.text(tk.name);
  }
  const arg = {
    debugmode: block.debugmode,
    genome: block.genome,
    features: [feature],
    hostURL: block.hostURL,
    limitsamplebyeitherannotation,
    limitbysamplesetgroup,
    holder: pane.body.append("div").style("margin", "20px")
  };
  if (tk.iscustom) {
    arg.iscustom = 1;
    arg.querykey2tracks = {};
    arg.querykey2tracks[customkey_svcnv] = {
      type: tkt.mdssvcnv,
      file: tk.file,
      url: tk.url,
      indexURL: tk.indexURL
    };
    if (tk.checkexpressionrank) {
      arg.querykey2tracks[customkey_expression] = {
        type: tkt.mdsexpressionrank
      };
      for (const k in tk.checkexpressionrank) {
        arg.querykey2tracks[customkey_expression][k] = tk.checkexpressionrank[k];
      }
    }
    if (tk.checkvcf) {
      arg.querykey2tracks[customkey_vcf] = {
        type: tkt.mdsvcf
      };
      for (const k in tk.checkvcf) {
        if (k == "stringifiedObj") continue;
        arg.querykey2tracks[customkey_vcf][k] = tk.checkvcf[k];
      }
    }
  } else {
    arg.dslabel = tk.mds.label;
  }
  if (window.location.search.includes("smx=3")) {
    arg.client = client_exports;
    arg.common = common_exports;
    arg.string2pos = string2pos;
    arg.invalidcoord = invalidcoord;
    arg.block = import("./block-6L77HXPY.js");
    const sjcharts = await getsjcharts();
    sjcharts.dthm(arg).then((m) => {
      m._pane = pane;
      tk.samplematrices.push(m);
    });
  } else {
    import("./samplematrix-NSAZCGWK.js").then((_) => {
      const m = new _.Samplematrix(arg);
      m._pane = pane;
      tk.samplematrices.push(m);
    });
  }
}
function may_show_samplematrix_button(tk, block) {
  if (!tk.samplematrices || tk.samplematrices.length == 0) return;
  const table = tk.tkconfigtip.d.append("table").style("margin-bottom", "5px");
  for (const m of tk.samplematrices) {
    const tr = table.append("tr");
    {
      const words = [];
      if (m.limitsamplebyeitherannotation) {
        const a = m.limitsamplebyeitherannotation[0];
        words.push(a.value);
      } else if (m.limitbysamplesetgroup) {
        words.push(m.limitbysamplesetgroup.name);
      } else {
        words.push("Any sample");
      }
      const c = m.features.length;
      words.push(c + " feature" + (c > 1 ? "s" : ""));
      words.push(m.samples.length + " samples");
      const div = tr.append("td").append("div").attr("class", "sja_menuoption").style("border", "solid 1px #ededed").text(words.join(", "));
      if (m._pane.pane.style("display") == "none") {
        div.style("border-color", "black");
      }
      div.on("click", () => {
        if (m._pane.pane.style("display") == "none") {
          appear(m._pane.pane);
          flyindi(div, m._pane.pane);
          div.style("border-color", "#ededed");
        } else {
          flyindi(m._pane.pane, div);
          disappear(m._pane.pane);
          div.style("border-color", "black");
        }
      });
    }
    {
      tr.append("td").attr("class", "sja_menuoption").html("&times;").on("click", () => {
        tr.remove();
        m._pane.pane.remove();
        for (const [i, m2] of tk.samplematrices.entries()) {
          if (m.limitsamplebyeitherannotation) {
            if (m2.limitsamplebyeitherannotation) {
              const a = m.limitsamplebyeitherannotation[0];
              const b = m2.limitsamplebyeitherannotation[0];
              if (a.key == b.key && a.value == b.value) {
                tk.samplematrices.splice(i, 1);
                return;
              }
            }
          } else {
            if (!m2.limitsamplebyeitherannotation) {
              tk.samplematrices.splice(i, 1);
              return;
            }
          }
        }
      });
    }
  }
}

// src/block.mds.svcnv.clickitem.js
var import_debounce = __toESM(require_debounce(), 1);
async function may_allow_samplesearch(tk, block) {
  if (tk.iscustom) return;
  if (tk.singlesample) return;
  const row = tk.tkconfigtip.d.append("div").style("margin-bottom", "15px");
  const input = row.append("input").attr("size", 20).attr("placeholder", "Find sample");
  const showdiv = row.append("div").style("margin-top", "10px");
  input.on("keyup", (0, import_debounce.debounce)(samplesearch, 300));
  async function samplesearch() {
    showdiv.selectAll("*").remove();
    const str = input.property("value").trim();
    if (!str) return;
    const par = {
      genome: block.genome.name,
      dslabel: tk.mds.label,
      querykey: tk.querykey,
      findsamplename: str
    };
    try {
      const data = await dofetch("mdssvcnv", par);
      if (data.error) throw data.error;
      if (!data.result) return;
      for (const sample of data.result) {
        const cell = showdiv.append("div");
        cell.append("span").text(sample.name);
        if (sample.grouplabel) {
          cell.append("span").style("margin-left", "10px").style("font-size", ".7em").text(sample.grouplabel);
        }
        if (sample.num_assay_tracks) {
          cell.append("span").style("font-size", ".7em").style("padding", "1px 5px").style("margin-left", "10px").style("background", "#bbb").style("color", "white").style("border-radius", "3px").text(sample.num_assay_tracks + " track" + (sample.num_assay_tracks > 1 ? "s" : ""));
        }
        if (sample.disco) {
          cell.append("span").style("font-size", ".7em").style("padding", "1px 5px").style("margin-left", "10px").style("background", "#bbb").style("color", "white").style("border-radius", "3px").text("Genome view");
        }
        if (sample.mutation_signature) {
          cell.append("span").style("font-size", ".7em").style("padding", "1px 5px").style("margin-left", "10px").style("background", "#bbb").style("color", "white").style("border-radius", "3px").text("Mutation signature");
        }
        cell.attr("class", "sja_menuoption").on("click", () => {
          tk.tkconfigtip.hide();
          const tabs = [];
          addtab_sampleview(tabs, {
            tk,
            block,
            sample: {
              samplename: sample.name
            },
            samplegroup: { attributes: sample.attributes }
          });
          mayaddtab_disco(tabs, {
            tk,
            block,
            sample: {
              samplename: sample.name
            }
            //samplegroup: {attributes: sample.attributes}
          });
          mayaddtab_genome(tabs, {
            tk,
            block,
            sample: {
              samplename: sample.name
            }
            //samplegroup: {attributes: sample.attributes}
          });
          mayaddtab_mutationsignature(tabs, sample.name, tk, block);
          if (sample.attr && tk.sampleAttribute && tk.sampleAttribute.attributes) {
            tabs.push({
              label: "Attributes",
              callback: (div) => {
                for (const attr of sample.attr) {
                  const a = tk.sampleAttribute.attributes[attr.k];
                  if (a) attr.k = a.label;
                }
                make_table_2col(div, sample.attr);
              }
            });
          }
          const pane = newpane({ x: 100, y: 100 });
          pane.header.text(sample.name);
          tab2box(pane.body.style("padding-top", "10px"), tabs);
        });
      }
    } catch (e) {
      sayerror(showdiv, err.message || err);
      if (err.stack) console.log(err.stack);
    }
  }
}
function click_samplegroup_showmenu(samplegroup, tk, block) {
  if (tk.sampleset) return sampleset_showgrpmenu(samplegroup, tk, block);
  if (tk.iscustom) return;
  if (!samplegroup.attributes) {
    return;
  }
  const printerror = (msg) => sayerror(tk.tip2.d, msg);
  if (!tk.sampleAttribute) return printerror("tk.sampleAttribute missing");
  if (!tk.sampleAttribute.attributes) return printerror("tk.sampleAttribute.attributes{} missing");
  tk.tip2.d.append("div").style("margin", "4px 10px").style("font-size", ".7em").text(samplegroup.name);
  tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Hide").on("click", () => {
    tk.tip2.clear();
    const err2 = samplegroup_setShowhide(samplegroup, tk, true);
    if (err2) {
    }
    tk.tip2.hide();
    loadTk(tk, block);
  });
  tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Show only").on("click", () => {
    tk.tip2.clear();
    for (const g of tk._data) {
      const err2 = samplegroup_setShowhide(g, tk, true);
      if (err2) {
      }
    }
    samplegroup_setShowhide(samplegroup, tk, false);
    tk.tip2.hide();
    loadTk(tk, block);
  });
  {
    const [err2, attr, attrR] = samplegroup_getdriverattribute(samplegroup, tk);
    if (err2) {
    } else if (attrR.hiddenvalues.size > 0) {
      tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Show all").on("click", () => {
        tk.tip2.hide();
        attrR.hiddenvalues.clear();
        loadTk(tk, block);
      });
    }
  }
  tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Table view").on("click", () => {
    tk.tip2.hide();
    click_samplegroup_showtable(samplegroup, tk, block);
  });
  tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Matrix view").on("click", () => {
    tk.tip2.hide();
    matrix_view(tk, block, samplegroup);
  });
  may_show_matrixbutton(samplegroup, tk, block);
  may_createbutton_survival_grouplab({
    tk,
    block,
    samplegroup,
    holder: tk.tip2.d
  });
  may_createbutton_assayAvailability(tk, block, tk.tip2.d, samplegroup);
}
function sampleset_showgrpmenu(grp, tk, block) {
  tk.tip2.d.append("div").style("margin", "4px 10px").style("font-size", ".7em").text(grp.name);
  tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Table view").on("click", () => {
    tk.tip2.hide();
    click_samplegroup_showtable(grp, tk, block);
  });
  tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Matrix view").on("click", () => {
    tk.tip2.hide();
    matrix_view(tk, block, grp);
  });
}
function matrix_view(tk, block, samplegroup) {
  const r = block.rglst[block.startidx];
  const feature = {
    ismutation: 1,
    width: 60,
    chr: r.chr,
    start: r.start,
    stop: r.stop,
    cnv: {
      valuecutoff: tk.valueCutoff,
      focalsizelimit: tk.bplengthUpperLimit
    },
    loh: {
      valuecutoff: tk.segmeanValueCutoff,
      focalsizelimit: tk.lohLengthUpperLimit
    },
    itd: {},
    sv: {},
    fusion: {},
    snvindel: {
      excludeclasses: {}
    }
  };
  if (tk.legend_mclass && tk.legend_mclass.hiddenvalues) {
    for (const v of tk.legend_mclass.hiddenvalues) {
      if (typeof v == "string") {
        feature.snvindel.excludeclasses[v] = 1;
      } else {
        if (v == dtcnv) {
          feature.cnv.hidden = 1;
        } else if (v == dtloh) {
          feature.loh.hidden = 1;
        } else if (v == dtitd) {
          feature.itd.hidden = 1;
        } else if (v == dtsv) {
          feature.sv.hidden = 1;
        } else if (v == dtfusionrna) {
          feature.fusion.hidden = 1;
        } else {
          console.error("unknown hidden dt?? " + v);
        }
      }
    }
  }
  if (tk.showinggene) {
    feature.label = tk.showinggene;
  } else {
    feature.label = r.chr + ":" + r.start + "-" + r.stop;
  }
  const smat_arg = { tk, block, feature };
  feature.querykeylst = [];
  if (tk.iscustom) {
    if (tk.file || tk.url) feature.querykeylst.push(customkey_svcnv);
    if (tk.checkvcf) feature.querykeylst.push(customkey_vcf);
  } else if (tk.querykey) {
    feature.querykeylst.push(tk.querykey);
    if (tk.checkvcf) feature.querykeylst.push(tk.checkvcf.querykey);
  }
  if (tk.sampleset) {
    for (const m of tk.samplematrices) {
      if (m.limitbysamplesetgroup && m.limitbysamplesetgroup.name == samplegroup.name) {
        appear(m._pane.pane);
        m.addnewfeature_update(feature);
        return;
      }
    }
    smat_arg.limitbysamplesetgroup = {
      name: samplegroup.name,
      samples: JSON.parse(JSON.stringify(tk.sampleset.find((i) => i.name == samplegroup.name).samples))
    };
  } else if (samplegroup.attributes) {
    const attr = samplegroup.attributes[samplegroup.attributes.length - 1];
    for (const m of tk.samplematrices) {
      if (m.limitsamplebyeitherannotation) {
        const a = m.limitsamplebyeitherannotation[0];
        if (a && a.key == attr.k && a.value == attr.kvalue) {
          appear(m._pane.pane);
          m.addnewfeature_update(feature);
          return;
        }
      }
    }
    smat_arg.limitsamplebyeitherannotation = [
      {
        key: attr.k,
        value: attr.kvalue
      }
    ];
  }
  createnewmatrix_withafeature(smat_arg);
}
function samplegroup_getdriverattribute(g, tk) {
  if (!g.attributes) return [".attributes[] missing for group " + g.name];
  if (g.attributes.length == 0) return [".attributes[] zero length for group " + g.name];
  const attribute = g.attributes[g.attributes.length - 1];
  const attrRegister = tk.sampleAttribute.attributes[attribute.k];
  if (!attrRegister) return ['"' + attribute.k + '" not registered in sampleAttribute for group ' + g.name];
  return [null, attribute, attrRegister];
}
function samplegroup_setShowhide(g, tk, tohide) {
  const [err2, attr, attrR] = samplegroup_getdriverattribute(g, tk);
  if (err2) return err2;
  if (tohide) {
    attrR.hiddenvalues.add(attr.kvalue);
  } else {
    attrR.hiddenvalues.delete(attr.kvalue);
  }
  return null;
}
function tooltip_samplegroup(g, tk) {
  const d = tk.tktip.clear().d.append("div");
  if (g.attributes) {
    for (const a of g.attributes) {
      d.append("div").html(
        escapeHtml(a.kvalue) + (a.fullvalue ? ' <span style="opacity:.5;font-size:.8em;">' + escapeHtml(a.fullvalue) + "</span>" : "")
      );
    }
  } else if (g.name) {
    d.append("div").text(g.name);
  }
  const html = [g.samples.length + " sample" + (g.samples.length > 1 ? "s" : "")];
  if (g.sampletotalnum)
    html.push(g.sampletotalnum + " samples total, " + Math.ceil(100 * g.samples.length / g.sampletotalnum) + "%");
  if (tk.sampleset) {
    const s = tk.sampleset.find((i) => i.name == g.name);
    if (s) {
      html.push(s.samples.length + " samples total, " + Math.ceil(100 * g.samples.length / s.samples.length) + "%");
    }
  }
  tk.tktip.d.append("div").style("margin-top", "10px").style("color", "#858585").html(html.join("<br>"));
  tk.tktip.show(event.clientX, event.clientY);
}
function click_samplegroup_showtable(samplegroup, tk, block) {
  const pane = newpane({ x: event.clientX + 100, y: Math.max(100, event.clientY - 100) });
  pane.header.html(escapeHtml(samplegroup.name) + ' <span style="font-size:.7em">' + escapeHtml(tk.name) + "</span>");
  if (samplegroup.samples.length == 1) {
    const sample = samplegroup.samples[0];
    const table2 = pane.body.append("table").style("margin", "10px").style("border-spacing", "4px");
    {
      const tr2 = table2.append("tr");
      tr2.append("td").text("Sample").style("opacity", 0.5);
      tr2.append("td").text(sample.samplename);
    }
    if (sample.sampletype) {
      const tr2 = table2.append("tr");
      tr2.append("td").text("Sample type").style("opacity", 0.5);
      tr2.append("td").text(sample.sampletype);
    }
    const [cnvlst, svlst, lohlst, itdlst, vcflst, cnvlst0, svlst0, lohlst0, itdlst0, vcflst0] = sortitemsbytype_onesample(sample.samplename, sample.items, tk);
    if (cnvlst.length) {
      const tr2 = table2.append("tr");
      tr2.append("td").text("CNV").style("opacity", 0.5);
      const td = tr2.append("td");
      for (let i = 0; i < cnvlst.length; i++) {
        td.append("div").html(cnvlst[i]).attr("class", "sja_clbtext").on("mouseover", () => {
          tooltip_singleitem({
            item: cnvlst0[i],
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item: cnvlst0[i],
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
    }
    if (svlst.length) {
      const tr2 = table2.append("tr");
      tr2.append("td").text("SV").style("opacity", 0.5);
      const td = tr2.append("td");
      for (let i = 0; i < svlst.length; i++) {
        td.append("div").html(svlst[i]).attr("class", "sja_clbtext").on("mouseover", () => {
          tooltip_singleitem({
            item: svlst0[i],
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item: svlst0[i],
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
    }
    if (lohlst.length) {
      const tr2 = table2.append("tr");
      tr2.append("td").text("LOH").style("opacity", 0.5);
      const td = tr2.append("td");
      for (let i = 0; i < lohlst.length; i++) {
        td.append("div").html(lohlst[i]).attr("class", "sja_clbtext").on("mouseover", () => {
          tooltip_singleitem({
            item: lohlst0[i],
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item: lohlst0[i],
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
    }
    if (itdlst.length) {
      const tr2 = table2.append("tr");
      tr2.append("td").text("ITD").style("opacity", 0.5);
      const td = tr2.append("td");
      for (let i = 0; i < itdlst.length; i++) {
        td.append("div").html(itdlst[i]).attr("class", "sja_clbtext").on("mouseover", () => {
          tooltip_singleitem({
            item: itdlst0[i],
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item: itdlst0[i],
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
    }
    if (vcflst.length) {
      const tr2 = table2.append("tr");
      tr2.append("td").text("SNV/indel").style("opacity", 0.5);
      const td = tr2.append("td");
      for (let i = 0; i < vcflst.length; i++) {
        const ms = vcflst0[i].sampledata.find((j) => j.sampleobj.name == sample.samplename);
        td.append("div").html(vcflst[i]).attr("class", "sja_clbtext").on("mouseover", () => {
          tooltip_singleitem({
            item: vcflst0[i],
            m_sample: ms,
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item: vcflst0[i],
            sample,
            m_sample: ms,
            samplegroup,
            tk,
            block
          });
        });
      }
    }
    return;
  }
  const table = pane.body.append("table").style("border-spacing", "2px").style("margin", "20px");
  const hassampletype = samplegroup.samples.find((i) => i.sampletype);
  const tr = table.append("tr");
  tr.append("td").text("Sample").style("opacity", 0.5);
  if (hassampletype) {
    tr.append("td").text("Sample type").style("opacity", 0.5);
  }
  tr.append("td").text("CNV").style("opacity", 0.5);
  tr.append("td").text("SV").style("opacity", 0.5);
  tr.append("td").text("LOH").style("opacity", 0.5);
  tr.append("td").text("ITD").style("opacity", 0.5);
  if (tk.data_vcf) {
    tr.append("td").text("SNV/indel").style("opacity", 0.5);
  }
  for (const [i, sample] of samplegroup.samples.entries()) {
    const tr2 = table.append("tr");
    if (!(i % 2)) {
      tr2.style("background", "#f1f1f1");
    }
    tr2.append("td").text(sample.samplename);
    if (hassampletype) {
      tr2.append("td").text(sample.sampletype || "");
    }
    const [cnvlst, svlst, lohlst, itdlst, vcflst, cnvlst0, svlst0, lohlst0, itdlst0, vcflst0] = sortitemsbytype_onesample(sample.samplename, sample.items, tk);
    {
      const td = tr2.append("td");
      for (let j = 0; j < cnvlst.length; j++) {
        td.append("div").html(cnvlst[j]).attr("class", "sja_clbtext").on("mouseover", () => {
          tooltip_singleitem({
            item: cnvlst0[j],
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item: cnvlst0[j],
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
    }
    {
      const td = tr2.append("td");
      for (let j = 0; j < svlst.length; j++) {
        td.append("div").html(svlst[j]).attr("class", "sja_clbtext").on("mouseover", () => {
          tooltip_singleitem({
            item: svlst0[j],
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item: svlst0[j],
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
    }
    {
      const td = tr2.append("td");
      for (let j = 0; j < lohlst.length; j++) {
        td.append("div").html(lohlst[j]).attr("class", "sja_clbtext").on("mouseover", () => {
          tooltip_singleitem({
            item: lohlst0[j],
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item: lohlst0[j],
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
    }
    {
      const td = tr2.append("td");
      for (let j = 0; j < itdlst.length; j++) {
        td.append("div").html(itdlst[j]).attr("class", "sja_clbtext").on("mouseover", () => {
          tooltip_singleitem({
            item: itdlst0[j],
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item: itdlst0[j],
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
    }
    if (tk.data_vcf) {
      const td = tr2.append("td");
      for (let j = 0; j < vcflst.length; j++) {
        const ms = vcflst0[j].sampledata.find((k) => k.sampleobj.name == sample.samplename);
        td.append("div").html(vcflst[j]).attr("class", "sja_clbtext").on("mouseover", () => {
          tooltip_singleitem({
            item: vcflst0[j],
            m_sample: ms,
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item: vcflst0[j],
            m_sample: ms,
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
    }
  }
}
function tooltip_multi_svdense(g, tk, block) {
  if (g.items.length == 1) {
    const sv = g.items[0];
    tooltip_singleitem({
      item: sv,
      sample: sv._sample,
      samplegroup: sv._samplegroup,
      tk,
      block
    });
    return;
  }
  tk.tktip.clear();
  let grouplabel = "Group";
  if (tk.groupsamplebyattr && tk.groupsamplebyattr.attrlst) {
    grouplabel = tk.groupsamplebyattr.attrlst[tk.groupsamplebyattr.attrlst.length - 1].label;
  }
  const lst = [
    {
      k: grouplabel,
      v: g.name
    }
  ];
  let svnum = 0, fusionnum = 0;
  for (const i of g.items) {
    if (i.dt == dtsv) svnum++;
    else if (i.dt == dtfusionrna) fusionnum++;
  }
  if (svnum) lst.push({ k: "# of SV", v: svnum });
  if (fusionnum) lst.push({ k: "# of fusion", v: fusionnum });
  make_table_2col(tk.tktip.d, lst);
  tk.tktip.show(event.clientX, event.clientY);
}
function click_multi_svdense(g, tk, block) {
  if (g.items.length == 1) {
    const sv = g.items[0];
    click_multi_singleitem({
      item: sv,
      sample: sv._sample,
      samplegroup: sv._samplegroup,
      tk,
      block
    });
    return;
  }
  const pane = newpane({ x: event.clientX, y: event.clientY });
  pane.header.html(escapeHtml(g.name) + ' <span style="font-size:.8em">' + escapeHtml(tk.name) + "</span>");
  const sample2lst = /* @__PURE__ */ new Map();
  for (const i of g.items) {
    if (!sample2lst.has(i.sample)) {
      sample2lst.set(i.sample, {
        sv: [],
        fusion: []
      });
    }
    if (i.dt == dtsv) {
      sample2lst.get(i.sample).sv.push(i);
    } else if (i.dt == dtfusionrna) {
      sample2lst.get(i.sample).fusion.push(i);
    }
  }
  const table = pane.body.append("table").style("border-spacing", "2px").style("margin", "10px");
  const tr = table.append("tr");
  tr.append("td").text("Sample").style("font-size", ".8em").style("opacity", 0.5);
  tr.append("td").text("SV").style("font-size", ".8em").style("opacity", 0.5);
  tr.append("td").text("RNA fusion").style("font-size", ".8em").style("opacity", 0.5);
  let j = 0;
  for (const [sample, so] of sample2lst) {
    const tr2 = table.append("tr");
    if (!(j++ % 2)) {
      tr2.style("background", "#f1f1f1");
    }
    tr2.append("td").text(sample);
    const td1 = tr2.append("td");
    for (const i of so.sv) {
      const breakpoint = svcoord2html(i, tk);
      td1.append("div").attr("class", "sja_clbtext").html(
        i.cytogeneticname ? escapeHtml(i.cytogeneticname) + ' <span style="font-size:.7em">' + breakpoint + "</span>" : breakpoint
      ).on("mouseover", () => {
        tooltip_singleitem({
          item: i,
          sample: i._sample,
          samplegroup: i._samplegroup,
          tk
        });
      }).on("mouseout", () => {
        tk.tktip.hide();
        multi_sample_removehighlight(i._sample);
      }).on("click", () => {
        click_multi_singleitem({
          item: i,
          sample: i._sample,
          samplegroup: i._samplegroup,
          tk,
          block
        });
      });
    }
    const td2 = tr2.append("td");
    for (const i of so.fusion) {
      td2.append("div").attr("class", "sja_clbtext").html(escapeHtml(itemname_svfusion(i)) + ' <span style="font-size:.7em">' + svcoord2html(i, tk) + "</span>").on("mouseover", () => {
        tooltip_singleitem({
          item: i,
          sample: i._sample,
          samplegroup: i._samplegroup,
          tk
        });
      }).on("mouseout", () => {
        tk.tktip.hide();
        multi_sample_removehighlight(i._sample);
      }).on("click", () => {
        click_multi_singleitem({
          item: i,
          sample: i._sample,
          samplegroup: i._samplegroup,
          tk,
          block
        });
      });
    }
  }
}
function click_multi_vcfdense(g, tk, block) {
  const pane = newpane({ x: event.clientX, y: event.clientY });
  pane.header.text(tk.name);
  if (g.items.length == 1) {
    const m = g.items[0];
    const butrow = pane.body.append("div").style("margin", "10px");
    if (m.dt == dtsnvindel) {
      if (m.sampledata.length == 1) {
        pane.pane.remove();
        const [sample, samplegroup] = findsamplegroup_byvcf({
          m,
          m_sample: m.sampledata[0],
          tk
        });
        const ms = m.sampledata[0];
        click_multi_singleitem({
          item: m,
          m_sample: m.sampledata[0],
          sample,
          samplegroup,
          tk,
          block
        });
        return;
      }
      const lst = printer_snvindel(m, tk);
      const table2 = make_table_2col(pane.body, lst);
      const tr = table2.append("tr");
      tr.append("td").text("Samples").style("opacity", 0.5).attr("colspan", 2);
      const td = tr.append("td");
      for (const sm of m.sampledata) {
        const [sample, samplegroup] = findsamplegroup_byvcf({
          m,
          m_sample: sm,
          tk
        });
        td.append("div").text(sm.sampleobj.name).attr("class", "sja_clbtext").on("mouseover", () => {
          tooltip_singleitem({
            item: m,
            m_sample: sm,
            sample,
            samplegroup,
            tk,
            block
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item: m,
            m_sample: sm,
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
      may_findmatchingsnp_printintable(m, block, table2);
    } else {
      throw "Unknown dt: " + m.dt;
    }
    return;
  }
  const table = pane.body.append("table").style("margin-top", "10px").style("border-spacing", "4px");
  for (const m of g.items) {
    const tr = table.append("tr");
    tr.append("td").text(m.mname).style("color", mclass[m.class].color).style("font-weight", "bold").style("vertical-align", "top");
    {
      const td = tr.append("td");
      if (m.dt == dtsnvindel) {
        td.style("opacity", ".5").text(m.ref + " > " + m.alt).style("vertical-align", "top");
      }
    }
    {
      const td = tr.append("td");
      if (m.dt == dtsnvindel) {
        for (const m_sample of m.sampledata) {
          const [s, sg] = findsamplegroup_byvcf({
            m,
            m_sample,
            tk
          });
          td.append("div").text(m_sample.sampleobj.name).attr("class", "sja_clbtext").on("mouseover", () => {
            tooltip_singleitem({
              item: m,
              m_sample,
              sample: s,
              samplegroup: sg,
              tk,
              block
            });
          }).on("mouseout", () => {
            tk.tktip.hide();
            multi_sample_removehighlight(s);
          }).on("click", () => {
            click_multi_singleitem({
              item: m,
              m_sample,
              sample: s,
              samplegroup: sg,
              tk,
              block
            });
          });
        }
      } else {
        console.error("unknown dt: " + m.dt);
      }
    }
  }
}
function tooltip_multi_vcfdense(g, tk, block) {
  tk.tktip.clear();
  if (g.items.length == 1) {
    const m = g.items[0];
    if (m.dt == dtsnvindel) {
      if (m.sampledata.length == 1) {
        const [sample, samplegroup] = findsamplegroup_byvcf({
          m,
          m_sample: m.sampledata[0],
          tk
        });
        tooltip_singleitem({
          item: m,
          m_sample: m.sampledata[0],
          sample,
          samplegroup,
          tk,
          block
        });
        return;
      }
      const lst = printer_snvindel(m, tk);
      lst.push({
        k: "Samples",
        v: m.sampledata.length > 10 ? m.sampledata.slice(0, 6).map((i) => i.sampleobj.name).join("<br>") + "<br><i>... and " + (m.sampledata.length - 6) + " more samples</i>" : m.sampledata.map((i) => i.sampleobj.name).join("<br>")
      });
      const table2 = make_table_2col(tk.tktip.d, lst);
      may_findmatchingsnp_printintable(m, block, table2);
      tk.tktip.show(event.clientX, event.clientY);
    } else {
      throw "unknown dt: " + m.dt;
    }
    return;
  }
  tk.tktip.d.append("div").style("font-size", ".7em").style("margin-bottom", "5px").text(g.items.length + " " + mclass[g.items[0].class].label + " mutations, " + g.samplecount + " samples");
  const table = tk.tktip.d.append("table").style("border-spacing", "3px");
  for (const m of g.items) {
    const tr = table.append("tr");
    tr.append("td").style("color", mclass[m.class].color).style("font-weight", "bold").text(m.mname);
    tr.append("td").style("font-size", ".7em").style("opacity", ".5").text(m.ref + " > " + m.alt);
    const td = tr.append("td").style("font-size", ".7em");
    if (m.dt == dtsnvindel) {
      td.text(m.sampledata.length == 1 ? m.sampledata[0].sampleobj.name : "(" + m.sampledata.length + " samples)");
    } else {
      td.text("unknown dt: " + m.dt);
    }
  }
  tk.tktip.show(event.clientX, event.clientY);
}
async function click_multi_singleitem(p) {
  const pane = newpane({ x: event.clientX, y: event.clientY });
  pane.header.text(p.tk.name);
  const tabs = [];
  tabs.push({
    label: "Details",
    callback: (div) => {
      p.holder = div;
      detailtable_singlesample(p);
    }
  });
  addtab_sampleview(tabs, p);
  mayaddtab_svgraph(tabs, p);
  mayaddtab_disco(tabs, p);
  mayaddtab_genome(tabs, p);
  mayaddtab_mutationsignature(tabs, p.sample.samplename, p.tk, p.block);
  mayaddtab_survival_onemutation(tabs, {
    tk: p.tk,
    block: p.block,
    m: p.item,
    sample: p.sample
  });
  tab2box(pane.body.style("padding-top", "10px"), tabs);
}
function tooltip_singleitem(p) {
  multi_sample_addhighlight(p.sample);
  p.holder = p.tk.tktip.clear().d;
  detailtable_singlesample(p);
  p.tk.tktip.show(event.clientX, event.clientY);
}
function detailtable_singlesample(p) {
  const lst = [];
  if (p.sample) {
    lst.push({
      k: "Sample",
      v: p.sample.samplename
    });
    may_add_sampleannotation(p.sample.samplename, p.tk, lst);
  } else {
  }
  const m = p.item;
  let mattr;
  if (m.dt == dtitd) {
    lst.push({
      k: "ITD",
      v: m.chr + ":" + (m.start + 1) + "-" + (m.stop + 1)
    });
    if (m.gene || m.isoform) {
      const t = [];
      if (m.gene) t.push(m.gene);
      if (m.isoform) t.push(m.isoform);
      lst.push({ k: "Gene", v: t.join(", ") });
    }
    if (m.rnaduplength) {
      lst.push({ k: "RNA duplicated", v: m.rnaduplength + " bp" });
    }
    if (m.aaduplength) {
      lst.push({ k: "AA duplicated", v: m.aaduplength + " aa" });
    }
    mattr = m.mattr;
  } else if (m.dt == dtcnv || m.dt == dtloh) {
    if (m.dt == dtloh) {
      lst.push({
        k: "LOH seg.mean",
        v: m.segmean.toFixed(2)
      });
    } else {
      lst.push({
        k: "CNV log2(ratio)",
        v: '<span style="padding:0px 4px;background:' + (m.value > 0 ? p.tk.cnvcolor.gain.str : p.tk.cnvcolor.loss.str) + ';color:white;">' + m.value.toFixed(2) + "</span>"
      });
      lst.push({
        k: "Copy number",
        v: (2 * Math.pow(2, m.value)).toFixed(2)
      });
    }
    lst.push({
      k: "Position",
      v: m.chr + ":" + (m.start + 1) + "-" + (m.stop + 1) + ' <span style="font-size:.7em">' + bplen(m.stop - m.start) + "</span>"
    });
    mattr = m.mattr;
  } else if (m.dt == dtsv || m.dt == dtfusionrna) {
    {
      lst.push({
        k: m.dt == dtsv ? "SV" : "RNA fusion",
        v: escapeHtml(itemname_svfusion(m)) + ' <span style="font-size:.7em">' + svcoord2html(m, p.tk) + "</span>"
      });
    }
    if (m.clipreadA || m.clipreadB) {
      lst.push({
        k: "# clip reads",
        v: '<span style="font-size:.7em;opacity:.7">A CLIP / TOTAL</span> ' + (Number.isInteger(m.clipreadA) ? m.clipreadA : "?") + " / " + (Number.isInteger(m.totalreadA) ? m.totalreadA : "?") + '<br><span style="font-size:.7em;opacity:.7">B CLIP / TOTAL</span> ' + (Number.isInteger(m.clipreadB) ? m.clipreadB : "?") + " / " + (Number.isInteger(m.totalreadB) ? m.totalreadB : "?")
      });
    }
    mattr = m.mattr;
  } else if (m.dt == dtsnvindel) {
    const tmp = printer_snvindel(m, p.tk);
    for (const l of tmp) lst.push(l);
    if (p.m_sample) {
      mattr = {};
      const formats = p.tk.checkvcf ? p.tk.checkvcf.format : null;
      for (const formatfield in p.m_sample) {
        if (formatfield == "sampleobj") {
          continue;
        }
        if (p.tk.mds && p.tk.mds.mutation_signature) {
          const sigset = p.tk.mds.mutation_signature.sets[formatfield];
          if (sigset) {
            const key = p.m_sample[formatfield];
            const v = sigset.signatures[key];
            if (!v.nodata) {
              const label = v ? v.name : "Unknown (" + key + ")";
              const color = v ? v.color : "black";
              lst.push({
                k: sigset.name,
                v: '<span style="background:' + color + '">&nbsp;&nbsp;&nbsp;</span> ' + label
              });
            }
            continue;
          }
        }
        if (p.tk.mutationAttribute && p.tk.mutationAttribute.attributes) {
          if (p.tk.mutationAttribute.attributes[formatfield]) {
            mattr[formatfield] = p.m_sample[formatfield];
            continue;
          }
        }
        const formatdesc = formats ? formats[formatfield] : null;
        if (formatdesc) {
          let isperallelevalue = formatdesc.Number == "R" || formatdesc.Number == "A";
          if (!isperallelevalue) {
            if (formatfield == "AD") {
              isperallelevalue = true;
            }
          }
          if (isperallelevalue) {
            const alleles = [];
            const values = [];
            let altvalue;
            for (const ale in p.m_sample[formatfield]) {
              if (ale == m.ref) continue;
              alleles.push(ale);
              altvalue = p.m_sample[formatfield][ale];
              values.push(altvalue);
            }
            const refvalue = p.m_sample[formatfield][m.ref];
            if (refvalue != void 0) {
              alleles.push(m.ref);
              values.push(refvalue);
            }
            let barsvg;
            if (refvalue + altvalue > 0) {
              barsvg = fillbar(null, { f: altvalue / (altvalue + refvalue) });
            }
            lst.push({
              k: formatfield,
              v: (barsvg ? barsvg + " " : "") + '<span style="font-size:.8em;opacity:.5">' + alleles.join(" / ") + "</span> " + values.join(" / ") + (formatdesc.Description ? ' <span style="font-size:.7em;opacity:.5">' + formatdesc.Description + "</span>" : "")
            });
            continue;
          }
        }
        lst.push({
          k: formatfield,
          v: p.m_sample[formatfield]
        });
      }
    }
  } else {
    lst.push({ k: "Unknown dt!!", v: m.dt });
  }
  if (mattr) {
    for (const key in mattr) {
      const attr = p.tk.mutationAttribute ? p.tk.mutationAttribute.attributes[key] : null;
      const vstr = mattr[key];
      if (attr) {
        if (attr.appendto_link) {
          if (!vstr) {
            continue;
          }
          lst.push({
            k: attr.label,
            v: vstr.split(",").map((id) => "<a target=_blank href=" + attr.appendto_link + id + ">" + id + "</a>").join(" ")
          });
          continue;
        }
        if (attr.values) {
          const vv = attr.values[vstr];
          if (vv) {
            lst.push({
              k: attr.label,
              v: escapeHtml(vv.name) + (vv.label ? ' <span style="font-size:.7em;opacity:.5">' + escapeHtml(vv.label) + "</span>" : "")
            });
            continue;
          }
        }
        lst.push({
          k: attr.label,
          v: vstr
        });
      } else {
        lst.push({
          k: key,
          v: vstr
        });
      }
    }
  }
  mayaddexpressionrank(p, lst);
  const table = make_table_2col(p.holder, lst);
  if (m.dt == dtsnvindel) {
    may_findmatchingsnp_printintable(m, p.block, table);
  }
}
function mayaddexpressionrank(p, lines) {
  const tk = p.tk;
  if (!tk) return;
  const sample = p.sample;
  if (!sample) return;
  if (!sample.expressionrank) return;
  const rows = [];
  for (const genename in sample.expressionrank) {
    const v = sample.expressionrank[genename];
    const lst = [
      "<tr><td><b>" + genename + '</b></td><td>&nbsp;<span style="font-size:.7em">RANK</span> ' + ranksays(v.rank) + '</td><td>&nbsp;<span style="font-size:.7em">' + tk.gecfg.datatype + "</span> " + v.value + "</td><td>"
    ];
    if (v.estat) {
      if (v.estat.ase_uncertain) {
        lst.push(
          '<span style="padding:0px 5px;background:' + tk.gecfg.ase.color_uncertain + ';color:white">ASE uncertain</span>'
        );
      } else if (v.estat.ase_biallelic) {
        lst.push(
          '<span style="padding:0px 5px;background:' + tk.gecfg.ase.color_biallelic + ';color:white">Bi-allelic</span>'
        );
      } else if (v.estat.ase_monoallelic) {
        lst.push(
          '<span style="padding:0px 5px;background:' + tk.gecfg.ase.color_monoallelic + ';color:white">Mono-allelic</span>'
        );
      }
      if (v.estat.outlier) {
        lst.push(
          '<span style="padding:0px 5px;background:' + tk.gecfg.outlier.color_outlier + ';color:white">Outlier HIGH</span>'
        );
      } else if (v.estat.outlier_asehigh) {
        lst.push(
          '<span style="padding:0px 5px;background:' + tk.gecfg.outlier.color_outlier_asehigh + ';color:white">ASE HIGH</span>'
        );
      }
    }
    lst.push("</td></tr>");
    rows.push(lst.join(""));
  }
  if (tk.gecfg && tk.gecfg.fixed) {
    for (const fgene of tk.gecfg.fixed) {
      if (fgene.sample2rank && fgene.sample2rank[sample.samplename]) {
        const v = fgene.sample2rank[sample.samplename];
        const lst = [
          "<tr><td><b>" + fgene.gene + '</b></td><td>&nbsp;<span style="font-size:.7em">RANK</span> ' + ranksays(v.rank) + '</td><td>&nbsp;<span style="font-size:.7em">' + tk.gecfg.datatype + "</span> " + v.value + "</td><td>"
        ];
        if (v.estat) {
          if (v.estat.ase_uncertain) {
            lst.push(
              '<span style="padding:0px 5px;background:' + tk.gecfg.ase.color_uncertain + ';color:white">ASE uncertain</span>'
            );
          } else if (v.estat.ase_biallelic) {
            lst.push(
              '<span style="padding:0px 5px;background:' + tk.gecfg.ase.color_biallelic + ';color:white">Bi-allelic</span>'
            );
          } else if (v.estat.ase_monoallelic) {
            lst.push(
              '<span style="padding:0px 5px;background:' + tk.gecfg.ase.color_monoallelic + ';color:white">Mono-allelic</span>'
            );
          }
          if (v.estat.outlier) {
            lst.push(
              '<span style="padding:0px 5px;background:' + tk.gecfg.outlier.color_outlier + ';color:white">Outlier HIGH</span>'
            );
          } else if (v.estat.outlier_asehigh) {
            lst.push(
              '<span style="padding:0px 5px;background:' + tk.gecfg.outlier.color_outlier_asehigh + ';color:white">ASE HIGH</span>'
            );
          }
        }
        lst.push("</td></tr>");
        rows.push(lst.join(""));
      }
    }
  }
  if (rows.length) {
    lines.push({
      k: "Expression",
      v: '<table style="font-size:.9em">' + rows.join("") + "</table>"
    });
  }
}
function printer_snvindel(m, tk) {
  const lst = [];
  {
    const _c = mclass[m.class];
    lst.push({
      k: "Mutation",
      v: (m.mname ? '<span style="color:' + _c.color + '">' + m.mname + "</span>" : "") + ' <span style="font-size:.7em">' + _c.label + "</span>"
    });
  }
  {
    const phrases = [];
    if (m.gene) phrases.push(m.gene);
    if (m.isoform) phrases.push(m.isoform);
    if (phrases.length) {
      lst.push({
        k: "Gene",
        v: phrases.join(" ")
      });
    }
  }
  lst.push({
    k: "Position",
    v: m.chr + ":" + (m.pos + 1)
  });
  lst.push({
    k: "Alleles",
    v: '<span style="font-size:.8em;opacity:.5">REF/ALT</span> ' + m.ref + " / " + m.alt
  });
  if (tk && tk.alleleAttribute && tk.alleleAttribute.attributes) {
    for (const key in tk.alleleAttribute.attributes) {
      const attr = tk.alleleAttribute.attributes[key];
      lst.push({
        k: attr.label,
        v: m.altinfo ? m.altinfo[key] : ""
      });
    }
  }
  if (tk && tk.locusAttribute && tk.locusAttribute.attributes) {
    for (const key in tk.locusAttribute.attributes) {
      const attr = tk.locusAttribute.attributes[key];
      const vstr = m.info ? m.info[key] : "";
      if (attr.appendto_link) {
        if (!vstr) {
          continue;
        }
        lst.push({
          k: attr.label,
          v: vstr.split(",").map((id) => "<a target=_blank href=" + attr.appendto_link + id + ">" + id + "</a>").join(" ")
        });
        continue;
      }
      lst.push({
        k: attr.label,
        v: m.info ? m.info[key] : ""
      });
    }
  }
  return lst;
}
function findsamplegroup_byvcf(p) {
  let samplename;
  if (p.m.dt == dtsnvindel) {
    if (!p.m_sample) throw "m_sample missing";
    samplename = p.m_sample.sampleobj.name;
  } else {
    throw "unknown dt";
  }
  for (const g of p.tk._data) {
    for (const sample of g.samples) {
      if (sample.samplename == samplename) {
        return [sample, g];
      }
    }
  }
  return [-1, -1];
}
function svchr2html(chr, tk) {
  if (tk.legend_svchrcolor.interchrs.has(chr)) {
    return '<span style="background:' + tk.legend_svchrcolor.colorfunc(chr) + ';font-weight:bold;padding:0px 5px;color:white">' + escapeHtml(chr) + "</span>";
  }
  return escapeHtml(chr);
}
function svcoord2html(i, tk) {
  return svchr2html(i.chrA, tk) + ":" + escapeHtml(i.posA) + (i.strandA ? ":" + escapeHtml(i.strandA) : "") + " &raquo; " + svchr2html(i.chrB, tk) + ":" + escapeHtml(i.posB) + (i.strandB ? ":" + escapeHtml(i.strandB) : "");
}
function sortitemsbytype_onesample(samplename, lst, tk) {
  const cnvlst = [], svlst = [], lohlst = [], itdlst = [], vcflst = [], cnvlst0 = [], svlst0 = [], lohlst0 = [], itdlst0 = [], vcflst0 = [];
  {
    const breakends = lst.filter((i) => i.dt == dtsv || i.dt == dtfusionrna);
    const deduped = dedup_sv(breakends);
    for (const i of deduped) {
      svlst.push(
        '<div style="white-space:nowrap">' + escapeHtml(itemname_svfusion(i)) + ' <span style="font-size:.7em">' + svcoord2html(i, tk) + "</span>" + (i.dt == dtfusionrna ? ' <span style="font-size:.7em">(RNA fusion)</span>' : "") + "</div>"
      );
      svlst0.push(i);
    }
  }
  for (const i of lst) {
    if (i.dt == dtsv || i.dt == dtfusionrna) continue;
    if (i.dt == dtloh) {
      lohlst.push(
        '<div style="white-space:nowrap">' + escapeHtml(i.chr) + ":" + (i.start + 1) + "-" + (i.stop + 1) + ' <span style="font-size:.8em">' + bplen(i.stop - i.start) + " seg.mean: " + escapeHtml(i.segmean) + "</span>"
      );
      lohlst0.push(i);
    } else if (i.dt == dtcnv) {
      cnvlst.push(
        '<div style="white-space:nowrap">' + escapeHtml(i.chr) + ":" + (i.start + 1) + "-" + (i.stop + 1) + ' <span style="font-size:.8em">' + bplen(i.stop - i.start) + '</span> <span style="background:' + (i.value > 0 ? tk.cnvcolor.gain.str : tk.cnvcolor.loss.str) + ';font-size:.8em;color:white">&nbsp;' + escapeHtml(i.value) + "&nbsp;</span></div>"
      );
      cnvlst0.push(i);
    } else if (i.dt == dtitd) {
      itdlst.push(
        '<div style="white-space:nowrap">' + escapeHtml(i.chr) + ":" + (i.start + 1) + "-" + (i.stop + 1) + (i.rnaduplength ? ", " + escapeHtml(i.rnaduplength) + " bp duplicated in RNA" : "") + (i.aaduplength ? ", " + escapeHtml(i.aaduplength) + " AA duplicated" : "") + "</div>"
      );
      itdlst0.push(i);
    } else {
      throw "unknown dt: " + i.dt;
    }
  }
  if (tk.data_vcf) {
    for (const m of tk.data_vcf) {
      if (m.dt == dtsnvindel) {
        if (m.sampledata.find((s) => s.sampleobj.name == samplename)) {
          const c = mclass[m.class];
          vcflst.push(
            '<div style="white-space:nowrap"><span style="color:' + c.color + ';font-weight:bold">' + escapeHtml(m.mname) + '</span> <span style="font-size:.7em">' + c.label + "</span></div>"
          );
          vcflst0.push(m);
        }
      } else {
        throw "unknown dt: " + m.dt;
      }
    }
  }
  return [cnvlst, svlst, lohlst, itdlst, vcflst, cnvlst0, svlst0, lohlst0, itdlst0, vcflst0];
}
function may_show_matrixbutton(samplegroup, tk, block) {
  if (!tk.mds || !tk.mds.annotationsampleset2matrix) return;
  if (!samplegroup.attributes) return;
  const attr = samplegroup.attributes.find((i) => i.k == tk.mds.annotationsampleset2matrix.key);
  if (!attr) return;
  const valueitem = tk.mds.annotationsampleset2matrix.groups[attr.kvalue];
  if (!valueitem) return;
  if (!valueitem.groups) return;
  for (const group of valueitem.groups) {
    if (!group.name || !group.matrixconfig) continue;
    tk.tip2.d.append("div").html(escapeHtml(group.name) + ' <span style="font-size:.8em;opacity:.5">SUMMARY</span>').attr("class", "sja_menuoption").on("click", () => {
      tk.tip2.hide();
      const pane = newpane({ x: 100, y: 100 });
      pane.header.text(group.name + " summary");
      const arg = {
        dslabel: tk.mds.label,
        debugmode: block.debugmode,
        genome: block.genome,
        hostURL: block.hostURL,
        holder: pane.body.append("div").style("margin", "20px")
      };
      for (const k in group.matrixconfig) {
        arg[k] = group.matrixconfig[k];
      }
      import("./samplematrix-NSAZCGWK.js").then((_) => {
        new _.Samplematrix(arg);
      });
    });
  }
}
function may_add_sampleannotation(samplename, tk, lst) {
  if (!tk.sampleAttribute) return;
  if (!tk.sampleAttribute.attributes || !tk.sampleAttribute.samples) return;
  const anno = tk.sampleAttribute.samples[samplename];
  if (!anno) return;
  for (const key in anno) {
    const keycfg = tk.sampleAttribute.attributes[key] || {};
    const value = anno[key];
    if (value == void 0) continue;
    let printvalue = value;
    if (keycfg.values) {
      const o = keycfg.values[value];
      if (o && o.name) {
        printvalue = o.name;
      }
    }
    lst.push({
      k: keycfg.label || key,
      v: printvalue
    });
  }
}
function mayaddtab_svgraph(tabs, p) {
  if (!p.item) return;
  if (p.item.dt != dtsv && p.item.dt != dtfusionrna) return;
  tabs.push({
    label: "Fusion graph",
    callback: async (div) => {
      const wait = tab_wait(div);
      await make_svgraph(p, div);
      wait.remove();
    }
  });
}
async function make_svgraph(p, holder) {
  const svpair = {
    a: {
      chr: p.item.chrA,
      position: p.item.posA,
      strand: p.item.strandA
    },
    b: {
      chr: p.item.chrB,
      position: p.item.posB,
      strand: p.item.strandB
    }
  };
  const wait = holder.append("div");
  try {
    {
      wait.text("Loading gene at " + svpair.a.chr + ":" + svpair.a.position + " ...");
      const lst = await getisoform(p, svpair.a.chr, svpair.a.position);
      const useone = lst.find((i) => i.isdefault) || lst[0];
      if (useone) {
        svpair.a.name = useone.name;
        svpair.a.gm = { isoform: useone.isoform };
      }
    }
    {
      wait.text("Loading gene at " + svpair.b.chr + ":" + svpair.b.position + " ...");
      const lst = await getisoform(p, svpair.b.chr, svpair.b.position);
      const useone = lst.find((i) => i.isdefault) || lst[0];
      if (useone) {
        svpair.b.name = useone.name;
        svpair.b.gm = { isoform: useone.isoform };
      }
    }
    wait.remove();
    const svarg = {
      //hostURL: p.block.hostURL,
      pairlst: [svpair],
      genome: p.block.genome,
      holder
    };
    import("./svgraph-57M3IFU4.js").then((_) => {
      _.default(svarg);
    });
  } catch (e) {
    if (e.stack) console.log(e.stack);
    wait.text("Error: " + (e.message || e));
  }
}
function getisoform(p, chr, pos) {
  return dofetch3(`isoformbycoord?genome=${p.block.genome.name}&chr=${chr}&pos=${pos}`).then((data) => {
    if (data.error) throw data.error;
    return data.lst;
  });
}
async function may_findmatchingsnp_printintable(m, block, table) {
  if (!block || !block.genome || !block.genome.hasSNP) return;
  const tr = table.append("tr");
  tr.append("td").attr("colspan", 2).text("dbSNP").style("opacity", 0.4).style("padding", "3px");
  const td = tr.append("td");
  const wait = td.append("div").text("Loading...");
  try {
    const hits = await may_findmatchingsnp(m.chr, [m.pos], block.genome, [m.ref, m.altstr]);
    if (!hits || hits.length == 0) {
      wait.text("No match");
      return;
    }
    wait.remove();
    for (const s of hits) {
      const row = td.append("div");
      snp_printhtml(s, row);
    }
  } catch (e) {
    wait.text(e.message || e);
  }
}
function addtab_sampleview(tabs, p) {
  tabs.push({
    label: "Sample View",
    callback: (div) => {
      focus_singlesample({
        holder: div,
        m: p.item,
        sample: p.sample,
        samplegroup: p.samplegroup,
        tk: p.tk,
        block: p.block
      });
    }
  });
}
function mayaddtab_genome(tabs, p) {
  if (!p.tk.mds) return;
  tabs.push({
    label: "Genome",
    callback: async (div) => {
      const wait = tab_wait(div);
      try {
        const data = await dofetch("mdssvcnv", {
          genome: p.block.genome.name,
          dslabel: p.tk.mds.label,
          querykey: p.tk.mds.querykey,
          ifsamplehasvcf: p.sample.samplename
        });
        if (data.no) return;
        let maxbp = 0;
        for (const chr in p.block.genome.majorchr) {
          maxbp = Math.max(maxbp, p.block.genome.majorchr[chr]);
        }
        for (const chr in p.block.genome.majorchr) {
          const chrdiv = div.append("div").style("display", "inline-block");
          const t = {};
          if (p.tk.iscustom) {
          } else {
            t.fixname = chr.toUpperCase();
            t.mds = p.tk.mds;
            t.querykey = p.tk.querykey;
            t.singlesample = {
              name: p.sample.samplename,
              waterfall: { inuse: 1 }
            };
            for (const k in p.tk.mds.queries[p.tk.querykey]) {
              if (k == "bplengthUpperLimit" || k == "valueCutoff") {
                continue;
              }
              t[k] = p.tk.mds.queries[p.tk.querykey][k];
            }
          }
          p.block.newblock({
            foldlegend: true,
            hide_mdsHandleHolder: 1,
            width: Math.ceil(900 * p.block.genome.majorchr[chr] / maxbp),
            holder: chrdiv,
            block: 1,
            chr,
            start: 0,
            stop: p.block.genome.majorchr[chr],
            tklst: [t]
          });
        }
        wait.remove();
      } catch (e) {
        wait.text("Error: " + (e.message || e));
        if (e.stack) console.log(e.stack);
      }
    }
  });
}
function mayaddtab_disco(tabs, p) {
  if (!p.tk.mds || !p.tk.mds.singlesamplemutationjson) return;
  tabs.push({
    label: "Disco plot",
    callback: async (div) => {
      const wait = tab_wait(div);
      try {
        const sjcharts = await getsjcharts();
        const arg = {
          genome: p.block.genome.name,
          dslabel: p.tk.mds.label,
          querykey: p.tk.querykey,
          getsample4disco: p.sample.samplename
        };
        const data = await dofetch("/mdssvcnv", arg);
        if (data.error) throw data.error;
        if (!data.text) throw ".text missing";
        const disco_arg = {
          sampleName: p.sample.samplename,
          data: JSON.parse(data.text)
        };
        if (p.tk.mds.mutation_signature) {
          let hassig = false;
          for (const k in p.tk.mds.mutation_signature.sets) {
            for (const m of disco_arg.data) {
              if (m[k]) {
                hassig = k;
                break;
              }
            }
            if (hassig) break;
          }
          if (hassig) {
            const o = p.tk.mds.mutation_signature.sets[hassig];
            disco_arg.mutation_signature = {
              key: hassig,
              name: o.name,
              signatures: o.signatures
            };
          }
        }
        const renderer = await sjcharts.dtDisco({
          chromosomeType: p.block.genome.name,
          majorchr: p.block.genome.majorchr,
          holderSelector: div,
          settings: {
            showControls: false,
            selectedSamples: []
          },
          callbacks: {
            geneLabelClick: {
              type: "genomepaint",
              hostURL: p.block.hostURL,
              genome: p.block.genome.name,
              dslabel: p.tk.mds.label,
              sample: p.sample.samplename
            }
          }
        });
        renderer.main(disco_arg);
        wait.remove();
      } catch (e) {
        wait.text("Error: " + (e.message || e));
        if (e.stack) console.log(e.stack);
      }
    }
  });
}
function mayaddtab_mutationsignature(tabs, samplename, tk, block) {
  if (tk.iscustom || !tk.mds || !tk.mds.mutation_signature) return;
  tabs.push({
    label: "Mutation signature",
    callback: async (div) => {
      const wait = tab_wait(div);
      try {
        const data = await dofetch("mdssamplesignature", {
          sample: samplename,
          genome: block.genome.name,
          dslabel: tk.mds.label
        });
        if (data.error) throw data.error;
        if (!data.lst) throw ".lst[] missing";
        if (data.lst.length == 0) {
          wait.text("No mutation signature for this sample.");
          return;
        }
        for (const s of data.lst) {
          const ss = tk.mds.mutation_signature.sets[s.key];
          const d2 = div.append("div").style("margin-bottom", "20px");
          d2.append("div").text(ss.name);
          d2.append("div").text(s.valuename);
          const svg = d2.append("svg");
          const fontsize2 = 14, rowh = 16, barw = 250, pad = 20, rowspace = 2, labelspace2 = 6, axish = 5;
          const maxv = s.annotation[0].v;
          const minv = 0;
          const scale = linear().domain([minv, maxv]).range([0, barw]);
          let labelw = 0;
          for (const i of s.annotation) {
            svg.append("text").attr("font-family", font).attr("font-size", fontsize2).text(ss.signatures[i.k].name).each(function() {
              labelw = Math.max(labelw, this.getBBox().width);
            }).remove();
          }
          const g = svg.append("g").attr("transform", "translate(" + (pad + labelw + labelspace2) + "," + (pad + axish + rowspace) + ")");
          for (const [i, a] of s.annotation.entries()) {
            const row = g.append("g").attr("transform", "translate(0," + (rowh + rowspace) * i + ")");
            row.append("text").attr("font-family", font).attr("font-size", fontsize2).attr("x", -labelspace2).attr("text-anchor", "end").attr("y", rowh / 2).text(ss.signatures[a.k].name).attr("dominant-baseline", "central");
            row.append("rect").attr("width", Math.max(1, scale(a.v))).attr("height", rowh).attr("shape-rendering", "crispEdges").attr("fill", ss.signatures[a.k].color);
          }
          axisstyle({
            axis: g.append("g").attr("transform", "translate(0,-" + rowspace + ")").call(axisTop().scale(scale).ticks(4)),
            showline: 1,
            fontsize: fontsize2 - 2
          });
          svg.attr("width", pad + labelw + labelspace2 + barw + pad).attr("height", pad + axish + rowspace + (rowh + rowspace) * s.annotation.length + pad);
        }
        wait.remove();
      } catch (e) {
        wait.text("Error: " + (e.message || e));
        if (e.stack) console.log(e.stack);
      }
    }
  });
}
function mayaddtab_survival_onemutation(tabs, arg) {
  if (!arg.tk.mds || !arg.tk.mds.survivalplot) return;
  tabs.push({
    label: "Survival",
    callback: async (div) => {
      const wait = tab_wait(div);
      try {
        const m = arg.m;
        const st = {
          mutation: 1
        };
        if (m.dt == dtsnvindel) {
          st.chr = m.chr;
          st.start = m.pos;
          st.stop = m.pos;
          st.snvindel = {
            name: (m.gene ? m.gene + " " : "") + m.mname,
            ref: m.ref,
            alt: m.alt
          };
        } else if (m.dt == dtcnv) {
          st.chr = m.chr;
          st.start = m.start;
          st.stop = m.stop;
          st.cnv = {
            focalsizelimit: arg.tk.bplengthUpperLimit,
            valuecutoff: arg.tk.valueCutoff
          };
        } else if (m.dt == dtloh) {
          st.chr = m.chr;
          st.start = m.start;
          st.stop = m.stop;
          st.loh = {
            focalsizelimit: arg.tk.lohLengthUpperLimit,
            valuecutoff: arg.tk.segmeanValueCutoff
          };
        } else if (m.dt == dtsv) {
          st.chr = m._chr;
          st.start = m._pos;
          st.stop = m._pos;
          st.sv = {};
        } else if (m.dt == dtfusionrna) {
          st.chr = m._chr;
          st.start = m._pos;
          st.stop = m._pos;
          st.fusion = {};
        } else if (m.dt == dtitd) {
          st.chr = m.chr;
          st.start = m.start;
          st.stop = m.stop;
          st.itd = {};
        }
        const plot = {
          renderplot: 1,
          // instruct the plot to be rendered, no wait
          samplerule: {
            full: {},
            set: st
          }
        };
        if (arg.tk.mds.survivalplot.samplegroupattrlst && arg.sample) {
          const attr = arg.tk.mds.survivalplot.samplegroupattrlst[0];
          const sampleanno = arg.tk.sampleAttribute ? arg.tk.sampleAttribute.samples[arg.sample.samplename] : null;
          if (sampleanno) {
            const v = sampleanno[attr.key];
            if (v) {
              plot.samplerule.full.byattr = 1;
              plot.samplerule.full.key = attr.key;
              plot.samplerule.full.value = v;
            }
          }
        } else {
        }
        const _ = await import("./mds.survivalplot-UPLGWVQH.js");
        await _.init(
          {
            genome: arg.block.genome,
            mds: arg.tk.mds,
            plotlist: [plot]
          },
          div,
          arg.block.debugmode
        );
        wait.remove();
      } catch (e) {
        wait.text("Error: " + (e.message || e));
        if (e.stack) console.log(e.stack);
      }
    }
  });
}
function may_createbutton_survival_grouplab(arg) {
  if (!arg.tk.mds || !arg.tk.mds.survivalplot) {
    return;
  }
  arg.holder.append("div").text("Survival plot").attr("class", "sja_menuoption").on("click", () => {
    arg.tk.tip2.hide();
    const m = arg.m;
    const st = {
      mutation: 1
    };
    {
      const lst = arg.block.rglst;
      st.chr = lst[arg.block.startidx].chr;
      const a = lst[arg.block.startidx].start;
      const b = lst[arg.block.stopidx].stop;
      st.start = Math.min(a, b);
      st.stop = Math.max(a, b);
    }
    st.snvindel = {
      hiddenclass: {}
    };
    {
      let hashiddensnv = false;
      for (const c of arg.tk.legend_mclass.hiddenvalues) {
        if (typeof c == "string") {
          st.snvindel.hiddenclass[c] = 1;
          hashiddensnv = true;
        }
      }
      if (!hashiddensnv) {
        delete st.snvindel.hiddenclass;
      }
    }
    if (!arg.tk.legend_mclass.hiddenvalues.has(dtcnv)) {
      st.cnv = {
        focalsizelimit: arg.tk.bplengthUpperLimit,
        valuecutoff: arg.tk.valueCutoff
      };
    }
    if (!arg.tk.legend_mclass.hiddenvalues.has(dtloh)) {
      st.loh = {
        focalsizelimit: arg.tk.lohLengthUpperLimit,
        valuecutoff: arg.tk.segmeanValueCutoff
      };
    }
    if (!arg.tk.legend_mclass.hiddenvalues.has(dtsv)) {
      st.sv = {};
    }
    if (!arg.tk.legend_mclass.hiddenvalues.has(dtfusionrna)) {
      st.fusion = {};
    }
    if (!arg.tk.legend_mclass.hiddenvalues.has(dtitd)) {
      st.itd = {};
    }
    const plot = {
      renderplot: 1,
      // instruct the plot to be rendered, no wait
      samplerule: {
        full: {},
        set: st
      }
    };
    const attr = arg.samplegroup.attributes[arg.samplegroup.attributes.length - 1];
    plot.samplerule.full = {
      byattr: 1,
      key: attr.k,
      value: attr.kvalue
    };
    const pane = newpane({ x: 100, y: 100 });
    pane.header.text("Survival plot");
    import("./mds.survivalplot-UPLGWVQH.js").then((_) => {
      _.init(
        {
          genome: arg.block.genome,
          mds: arg.tk.mds,
          plotlist: [plot]
        },
        pane.body,
        arg.block.debugmode
      );
    });
  });
}
function may_createbutton_assayAvailability(tk, block, holder, samplegroup) {
  if (!tk.mds || !tk.mds.assayAvailability) return;
  holder.append("div").text("Assay summary").attr("class", "sja_menuoption").on("click", async () => {
    tk.tip2.clear();
    const wait = tk.tip2.d.append("div").style("margin", "10px").text("Loading...");
    const par = {
      genome: block.genome.name,
      dslabel: tk.mds.label,
      querykey: tk.querykey,
      assaymap: 1
    };
    if (samplegroup.attributes) {
      const k = samplegroup.attributes[samplegroup.attributes.length - 1];
      par.key = k.k;
      par.value = k.kvalue;
    }
    const data = await dofetch("mdssvcnv", par);
    if (data.error) {
      wait.text("Error: " + data.error);
      return;
    }
    wait.remove();
    initui_partition({
      data,
      par,
      div: tk.tip2.d.append("div").style("margin", "10px"),
      boxtip: tk.tktip,
      headlabel: samplegroup.name
    });
    tk.tip2.d.append("div").style("font-size", ".7em").style("margin", "10px").text("Drag and move a sequencing type label up/down to change order.");
    if (samplegroup.attributes) {
      const d = tk.tip2.d.append("div").style("margin", "20px 10px 10px 10px").style("opacity", 0.7);
      for (const a of samplegroup.attributes) {
        d.append("div").text(a.kvalue + (a.fullvalue ? ": " + a.fullvalue : ""));
      }
    }
  });
}
function initui_partition(opts2) {
  const plot = {
    headlabel: opts2.headlabel,
    par: opts2.par,
    rows: [],
    // for moving rows
    hidetermid: /* @__PURE__ */ new Set(),
    svg: opts2.div.append("svg")
  };
  plot_partition(plot, opts2.data);
  const div = opts2.div.append("div").append("div").style("display", "inline");
  for (const term of opts2.data.terms) {
    const cell = div.append("div").style("display", "inline-block").style("margin-right", "15px").style("white-space", "nowrap");
    const label = cell.append("label");
    label.append("input").attr("type", "checkbox").property("checked", true).on("change", async (event2) => {
      if (event2.target.checked) {
        plot.hidetermid.delete(term.id);
        if (plot.par.termidorder && !plot.par.termidorder.includes(term.id)) {
          plot.par.termidorder.push(term.id);
        }
      } else {
        plot.hidetermid.add(term.id);
      }
      plot.par.skip_termids = [...plot.hidetermid];
      const data = await dofetch("mdssvcnv", plot.par);
      plot_partition(plot, data);
    });
    label.append("span").text(term.name).style("padding-left", "5px");
  }
}
function plot_partition(plot, data) {
  const toppad = 20, bottompad = 5, hpad = 5, rowheight = 25, fontsize2 = 16, rowspace = 1, labxspace = 10, symbolpxwidth = 15;
  plot.rows = [];
  plot.svg.selectAll("*").remove();
  let maxsymbolcount = 0;
  for (const t of data.terms) {
    const b = t.blocks[t.blocks.length - 1];
    maxsymbolcount = Math.max(maxsymbolcount, b.x + b.symbolwidth);
  }
  const termwidth = symbolpxwidth * maxsymbolcount;
  const graphg = plot.svg.append("g");
  graphg.append("rect").attr("width", termwidth).attr("height", data.terms.length * (rowheight + rowspace) - rowspace).attr("stroke", "#858585").attr("fill", "none");
  {
    let headlabw;
    const text = graphg.append("text").attr("text-anchor", "middle").attr("font-size", fontsize2 - 2).attr("y", -5).text((plot.headlabel ? plot.headlabel + ", " : "") + "n=" + data.totalsample).each(function() {
      headlabw = this.getBBox().width;
    });
    text.attr("x", termwidth / 2 - (headlabw > termwidth ? (headlabw - termwidth) / 2 : 0));
  }
  let maxlabelw = 0;
  let y = 0;
  for (const term of data.terms) {
    const rowg = graphg.append("g").attr("transform", "translate(0," + y + ")");
    rowg.append("line").attr("stroke", "#858585").attr("x1", -6).attr("y1", rowheight / 2).attr("y2", rowheight / 2);
    const thisrow = {
      id: term.id,
      y,
      rowg
    };
    plot.rows.push(thisrow);
    thisrow.svglabel = rowg.append("text").text(term.name + ", n=" + term.samplecount).attr("font-size", fontsize2).attr("x", -labxspace).attr("y", rowheight / 2).attr("dominant-baseline", "middle").attr("text-anchor", "end").each(function() {
      maxlabelw = Math.max(maxlabelw, this.getBBox().width);
    }).on("mousedown", (event2) => {
      event2.preventDefault();
      thisrow.moving = true;
      const b = select_default(document.body);
      let my0 = event2.clientY;
      let deltay;
      let nochange = true;
      b.on("mousemove", (event3) => {
        const my = event3.clientY;
        deltay = my - my0;
        const rowidx = plot.rows.findIndex((i) => i.id == thisrow.id);
        if (deltay < 0) {
          if (rowidx > 0 && -deltay >= rowheight - 2) {
            plot.rows.splice(rowidx, 1);
            plot.rows.splice(rowidx - 1, 0, thisrow);
            reorderRows();
            deltay = 0;
            my0 = my;
            nochange = false;
          }
        } else {
          if (rowidx < plot.rows.length - 1 && deltay >= rowheight - 2) {
            plot.rows.splice(rowidx, 1);
            plot.rows.splice(rowidx + 1, 0, thisrow);
            reorderRows();
            deltay = 0;
            my0 = my;
            nochange = false;
          }
        }
        rowg.attr("transform", "translate(0," + (thisrow.y + deltay) + ")");
      });
      b.on("mouseup", async () => {
        b.on("mousemove", null).on("mouseup", null);
        delete thisrow.moving;
        reorderRows();
        if (nochange) return;
        thisrow.svglabel.text("Loading...");
        plot.par.termidorder = plot.rows.map((i) => i.id);
        plot.par.skip_termids = [...plot.hidetermid];
        const data2 = await dofetch("mdssvcnv", plot.par);
        plot_partition(plot, data2);
      });
    });
    let x = 0;
    for (const b of term.blocks) {
      if (0) {
        const w = b.samplecount * sf;
        if (b.value) {
          const box = rowg.append("rect").attr("fill", b.color).attr("x", x).attr("width", Math.max(1, w)).attr("height", rowheight);
          let numwidth;
          const text = rowg.append("text").text(b.samplecount).attr("font-size", fontsize2 - 2).each(function() {
            numwidth = this.getBBox().width;
          });
          if (numwidth < w) {
            text.attr("fill", "white").attr("x", x + w / 2).attr("y", rowheight / 2).attr("dominant-baseline", "middle").attr("text-anchor", "middle");
          } else {
            text.remove();
            box.on("mouseover", (event2) => {
              box.attr("fill", "black");
              opts.boxtip.clear().showunder(event2.target).d.append("div").html(b.samplecount + ' <span style="font-size:.7em">' + escapeHtml(term.name) + "</span>");
            }).on("mouseout", () => {
              box.attr("fill", b.color);
              opts.boxtip.hide();
            });
          }
        }
        x += w;
      } else {
        const w = b.symbolwidth * symbolpxwidth;
        const x2 = b.x * symbolpxwidth;
        if (!b.isgap) {
          const box = rowg.append("rect").attr("fill", b.color).attr("x", x2).attr("width", w).attr("height", rowheight);
          rowg.append("text").text(b.samplecount).attr("font-size", fontsize2 - 2).attr("fill", "white").attr("x", x2 + w / 2).attr("y", rowheight / 2).attr("dominant-baseline", "middle").attr("text-anchor", "middle");
        }
      }
    }
    y += rowheight + rowspace;
  }
  graphg.attr("transform", "translate(" + (hpad + maxlabelw + labxspace) + "," + toppad + ")");
  plot.svg.attr("width", hpad * 2 + maxlabelw + labxspace + termwidth).attr("height", toppad + (rowheight + rowspace) * data.terms.length + bottompad);
  function reorderRows() {
    let y2 = 0;
    for (const t of plot.rows) {
      if (!t.moving) t.rowg.transition().attr("transform", "translate(0," + y2 + ")");
      t.y = y2;
      y2 += rowheight + rowspace;
    }
  }
}

// src/block.mds.svcnv.legend.js
var fontsize = 14;
var barh = 20;
function makeTk_legend(block, tk) {
  const [tr, td] = legend_newrow(block, tk.name);
  tk.tr_legend = tr;
  tk.td_legend = td;
  const table = td.append("table").style("border-spacing", "5px");
  tk.legend_table = table;
  tk.legend_hideable = [];
  create_mclass(tk);
  if (!tk.nocnvlohsv) {
    create_cnv(tk, block);
    create_loh(tk);
    create_svchrcolor(tk);
  }
  create_mutationsignature_single(tk);
  create_sampleAttribute(tk);
  create_mutationAttribute(tk);
  if (tk.alleleAttribute) create_vcfAttribute(tk.alleleAttribute, tk, block);
  if (tk.locusAttribute) create_vcfAttribute(tk.locusAttribute, tk, block);
  tk.legend_more_row = table.append("tr");
  tk.legend_more_label = tk.legend_more_row.append("td").style("text-align", "right").append("span");
  tk.legend_more_row.append("td");
}
function update_legend(tk, block) {
  may_legend_svchr(tk);
  may_legend_mclass(tk, block);
  if (tk.singlesample) {
    may_legend_signature_singlesample(tk, block);
    return;
  }
  may_legend_attribute(tk, block);
}
function create_mclass(tk) {
  if (!tk.legend_mclass) tk.legend_mclass = {};
  if (!tk.legend_mclass.hiddenvalues) tk.legend_mclass.hiddenvalues = /* @__PURE__ */ new Set();
  tk.legend_mclass.hidden = false;
  tk.legend_mclass.row = tk.legend_table.append("tr");
  tk.legend_mclass.row.append("td").style("text-align", "right").style("opacity", 0.5).text("Mutation");
  tk.legend_mclass.holder = tk.legend_mclass.row.append("td");
  tk.legend_hideable.push(tk.legend_mclass);
}
function create_cnv(tk, block) {
  const leftpad = 50;
  tk.cnvcolor.cnvlegend = {
    axistickh: 4,
    barw: 55
  };
  tk.cnvcolor.cnvlegend.row = tk.legend_table.append("tr");
  tk.cnvcolor.cnvlegend.row.append("td").style("text-align", "right").style("opacity", 0.5).text("CNV log2(ratio)");
  tk.legend_hideable.push(tk.cnvcolor.cnvlegend);
  const btn = tk.cnvcolor.cnvlegend.row.append("td").append("div").style("display", "inline-block").attr("class", "sja_clb").style("padding", "0px").on("click", () => {
    tk.tkconfigtip.clear().showunder(btn.node());
    {
      const lab = tk.tkconfigtip.d.append("div").append("label");
      lab.append("input").attr("type", "checkbox").property("checked", !tk.hide_cnvgain).on("change", () => {
        tk.hide_cnvgain = !tk.hide_cnvgain;
        loadTk(tk, block);
      });
      lab.append("span").html("&nbsp;Show copy number gain");
    }
    {
      const lab = tk.tkconfigtip.d.append("div").style("margin-top", "10px").append("label");
      lab.append("input").attr("type", "checkbox").property("checked", !tk.hide_cnvloss).on("change", () => {
        tk.hide_cnvloss = !tk.hide_cnvloss;
        loadTk(tk, block);
      });
      lab.append("span").html("&nbsp;Show copy number loss");
    }
  });
  const svg = btn.append("svg").attr("width", (leftpad + tk.cnvcolor.cnvlegend.barw) * 2).attr("height", fontsize + tk.cnvcolor.cnvlegend.axistickh + barh);
  tk.cnvcolor.cnvlegend.svg = svg;
  tk.cnvcolor.cnvlegend.nodatadiv = btn.append("div").text("no data").style("opacity", 0.3).style("padding-left", "10px");
  tk.cnvcolor.cnvlegend.axisg = svg.append("g").attr("transform", "translate(" + leftpad + "," + (fontsize + tk.cnvcolor.cnvlegend.axistickh) + ")");
  const gain_id = Math.random().toString();
  const loss_id = Math.random().toString();
  const defs = svg.append("defs");
  {
    const grad = defs.append("linearGradient").attr("id", loss_id);
    tk.cnvcolor.cnvlegend.loss_stop = grad.append("stop").attr("offset", "0%").attr("stop-color", tk.cnvcolor.loss.str);
    grad.append("stop").attr("offset", "100%").attr("stop-color", "white");
  }
  {
    const grad = defs.append("linearGradient").attr("id", gain_id);
    grad.append("stop").attr("offset", "0%").attr("stop-color", "white");
    tk.cnvcolor.cnvlegend.gain_stop = grad.append("stop").attr("offset", "100%").attr("stop-color", tk.cnvcolor.gain.str);
  }
  svg.append("rect").attr("x", leftpad).attr("y", fontsize + tk.cnvcolor.cnvlegend.axistickh).attr("width", tk.cnvcolor.cnvlegend.barw).attr("height", barh).attr("fill", "url(#" + loss_id + ")");
  svg.append("rect").attr("x", leftpad + tk.cnvcolor.cnvlegend.barw).attr("y", fontsize + tk.cnvcolor.cnvlegend.axistickh).attr("width", tk.cnvcolor.cnvlegend.barw).attr("height", barh).attr("fill", "url(#" + gain_id + ")");
  svg.append("text").attr("x", leftpad - 5).attr("y", fontsize + tk.cnvcolor.cnvlegend.axistickh + barh / 2).attr("font-family", font).attr("font-size", fontsize).attr("text-anchor", "end").attr("dominant-baseline", "central").attr("fill", "black").text("Loss");
  svg.append("text").attr("x", leftpad + tk.cnvcolor.cnvlegend.barw * 2 + 5).attr("y", fontsize + tk.cnvcolor.cnvlegend.axistickh + barh / 2).attr("font-family", font).attr("font-size", fontsize).attr("dominant-baseline", "central").attr("fill", "black").text("Gain");
}
function create_loh(tk) {
  if (tk.mds && tk.mds.queries && tk.mds.queries[tk.querykey] && tk.mds.queries[tk.querykey].no_loh) {
    return;
  }
  const leftpad = 20;
  tk.cnvcolor.lohlegend = {
    axistickh: 4,
    barw: 55
  };
  tk.cnvcolor.lohlegend.row = tk.legend_table.append("tr");
  tk.cnvcolor.lohlegend.row.append("td").style("text-align", "right").style("opacity", 0.5).text("LOH seg.mean");
  tk.legend_hideable.push(tk.cnvcolor.lohlegend);
  const td = tk.cnvcolor.lohlegend.row.append("td");
  const svg = td.append("svg").attr("width", (leftpad + tk.cnvcolor.lohlegend.barw) * 2).attr("height", fontsize + tk.cnvcolor.lohlegend.axistickh + barh);
  tk.cnvcolor.lohlegend.svg = svg;
  tk.cnvcolor.lohlegend.nodatadiv = td.append("div").text("no data").style("opacity", 0.3).style("padding-left", "10px");
  tk.cnvcolor.lohlegend.axisg = svg.append("g").attr("transform", "translate(" + leftpad + "," + (fontsize + tk.cnvcolor.lohlegend.axistickh) + ")");
  const loh_id = Math.random().toString();
  const defs = svg.append("defs");
  {
    const grad = defs.append("linearGradient").attr("id", loh_id);
    grad.append("stop").attr("offset", "0%").attr("stop-color", "white");
    tk.cnvcolor.lohlegend.loh_stop = grad.append("stop").attr("offset", "100%").attr("stop-color", tk.cnvcolor.loh.str);
  }
  svg.append("rect").attr("x", leftpad).attr("y", fontsize + tk.cnvcolor.lohlegend.axistickh).attr("width", tk.cnvcolor.lohlegend.barw).attr("height", barh).attr("fill", "url(#" + loh_id + ")");
}
function create_svchrcolor(tk) {
  const row = tk.legend_table.append("tr").style("display", "none");
  tk.legend_svchrcolor = {
    row,
    interchrs: /* @__PURE__ */ new Set(),
    colorfunc: ordinal(schemeCategory20),
    hidden: true
  };
  row.append("td").style("text-align", "right").style("opacity", 0.5).text("SV chromosome");
  tk.legend_svchrcolor.holder = row.append("td");
  tk.legend_hideable.push(tk.legend_svchrcolor);
}
function create_sampleAttribute(tk) {
  if (tk.singlesample) return;
  if (!tk.sampleAttribute) return;
  for (const key in tk.sampleAttribute.attributes) {
    const attr = tk.sampleAttribute.attributes[key];
    if (!attr.filter) {
      continue;
    }
    if (!attr.hiddenvalues || !(attr.hiddenvalues instanceof Set)) {
      attr.hiddenvalues = /* @__PURE__ */ new Set();
    }
    attr.value2count = /* @__PURE__ */ new Map();
    attr.legendrow = tk.legend_table.append("tr");
    attr.legendcell = attr.legendrow.append("td").style("text-align", "right").style("opacity", 0.5).text(attr.label);
    attr.legendholder = attr.legendrow.append("td");
  }
}
function create_mutationsignature_single(tk) {
  if (!tk.singlesample) return;
  if (!tk.mds || !tk.mds.mutation_signature) return;
  tk.mutation_signature_legend = {
    sets: {}
  };
  for (const k in tk.mds.mutation_signature.sets) {
    const tr = tk.legend_table.append("tr").style("display", "none");
    tr.append("td").text(tk.mds.mutation_signature.sets[k].name).style("text-align", "right").style("opacity", 0.5);
    const td = tr.append("td");
    const table = td.append("table").style("border-spacing", "0px").style("margin", "10px");
    tk.mutation_signature_legend.sets[k] = {
      tr,
      td,
      table
    };
  }
}
function create_mutationAttribute(tk) {
  if (tk.singlesample) return;
  if (!tk.mutationAttribute) return;
  for (const key in tk.mutationAttribute.attributes) {
    const attr = tk.mutationAttribute.attributes[key];
    if (!attr.filter) {
      continue;
    }
    attr.hiddenvalues = /* @__PURE__ */ new Set();
    attr.value2count = /* @__PURE__ */ new Map();
    attr.legendrow = tk.legend_table.append("tr");
    attr.legendcell = attr.legendrow.append("td").style("text-align", "right").style("opacity", 0.5).text(attr.label);
    attr.legendholder = attr.legendrow.append("td");
  }
}
function create_vcfAttribute(attrSet, tk, block) {
  for (const key in attrSet.attributes) {
    const attr = attrSet.attributes[key];
    if (!attr.filter) {
      continue;
    }
    attr.legendrow = tk.legend_table.append("tr");
    attr.legendcell = attr.legendrow.append("td").style("text-align", "right").style("opacity", 0.5).text(attr.label);
    attr.legendholder = attr.legendrow.append("td");
    if (attr.isnumeric) {
      const select = attr.legendholder.append("select").style("margin", "0px 10px 0px 10px").on("change", () => {
        const value = select.property("value");
        if (value == "x") {
          attr.disable = true;
        } else {
          delete attr.disable;
          attr.keeplowerthan = value == "<";
        }
        loadTk(tk, block);
      });
      const lowerthan = select.append("option").attr("value", "<").property("text", "\u2264");
      const higherthan = select.append("option").attr("value", ">").property("text", "\u2265");
      const disable = select.append("option").attr("value", "x").property("text", "X");
      if (attr.disable) {
        disable.property("selected", 1);
      } else if (attr.keeplowerthan) {
        lowerthan.property("selected", 1);
      } else {
        higherthan.property("selected", 1);
      }
      attr.legendholder.append("input").attr("type", "number").style("width", "50px").property("value", attr.cutoffvalue).on("keyup", (event2) => {
        if (event2.key != "Enter") return;
        attr.cutoffvalue = event2.target.valueAsNumber;
        loadTk(tk, block);
      });
    } else {
      attr.hiddenvalues = /* @__PURE__ */ new Set();
      attr.value2count = /* @__PURE__ */ new Map();
      attr.legendrow = tk.legend_table.append("tr");
      attr.legendcell = attr.legendrow.append("td").style("text-align", "right").style("opacity", 0.5).text(attr.label);
      attr.legendholder = attr.legendrow.append("td");
    }
  }
}
function may_legend_svchr(tk) {
  if (!tk.legend_svchrcolor) {
    return;
  }
  tk.legend_svchrcolor.holder.selectAll("*").remove();
  if (tk.legend_svchrcolor.interchrs.size == 0) return;
  tk.legend_svchrcolor.row.style("display", "table-row");
  for (const chr of tk.legend_svchrcolor.interchrs) {
    const color = tk.legend_svchrcolor.colorfunc(chr);
    const d = tk.legend_svchrcolor.holder.append("div").style("display", "inline-block").style("margin", "3px 10px 3px 0px");
    d.append("div").style("display", "inline-block").style("border-radius", "10px").style("padding", "0px 10px").style("border", "solid 1px " + color).style("color", color).style("font-size", ".9em").text(chr);
  }
}
function may_legend_mclass(tk, block) {
  if (!tk.legend_mclass || !tk.legend_mclass.holder) return;
  tk.legend_mclass.holder.selectAll("*").remove();
  const classes = /* @__PURE__ */ new Map();
  if (tk.data_vcf) {
    for (const m of tk.data_vcf) {
      if (!classes.has(m.class)) {
        classes.set(m.class, {
          isvcf: 1,
          cname: m.class,
          count: 0
        });
      }
      classes.get(m.class).count++;
    }
  }
  if (tk.singlesample) {
    if (tk.data) {
      for (const i of tk.data) {
        if (!classes.has(i.dt)) {
          classes.set(i.dt, {
            dt: i.dt,
            count: 0
          });
        }
        classes.get(i.dt).count++;
      }
    }
  } else if (tk._data) {
    for (const g of tk._data) {
      for (const s of g.samples) {
        for (const i of s.items) {
          if (!classes.has(i.dt)) {
            classes.set(i.dt, {
              dt: i.dt,
              count: 0
            });
          }
          classes.get(i.dt).count++;
        }
      }
    }
  }
  const classlst = [...classes.values()];
  classlst.sort((i, j) => j.count - i.count);
  tk.legend_mclass.total_count = classlst.reduce((a, b) => a + b.count, 0);
  for (const c of classlst) {
    let key, label, desc, color = "#858585";
    if (c.dt) {
      key = c.dt;
      label = dt2label[c.dt];
      if (c.dt == dtcnv) desc = "Copy number variation.";
      else if (c.dt == dtloh) desc = "Loss of heterozygosity.";
      else if (c.dt == dtitd) {
        color = mclass[mclassitd].color;
        desc = "Internal tandem duplication.";
      } else if (c.dt == dtsv) desc = "Structural variation of DNA.";
      else if (c.dt == dtfusionrna) desc = "Fusion gene from RNA-seq.";
    } else {
      key = c.cname;
      label = mclass[c.cname].label;
      color = mclass[c.cname].color;
      desc = mclass[c.cname].desc;
    }
    const cell = tk.legend_mclass.holder.append("div").attr("class", "sja_clb").style("display", "inline-block").on("click", () => {
      tk.tip2.clear().d.append("div").attr("class", "sja_menuoption").text("Hide").on("click", () => {
        tk.legend_mclass.hiddenvalues.add(key);
        applychange();
      });
      tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Show only").on("click", () => {
        for (const c2 of classes.keys()) {
          tk.legend_mclass.hiddenvalues.add(c2);
        }
        tk.legend_mclass.hiddenvalues.delete(key);
        applychange();
      });
      if (tk.legend_mclass.hiddenvalues.size) {
        tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Show all").on("click", () => {
          tk.legend_mclass.hiddenvalues.clear();
          applychange();
        });
      }
      tk.tip2.d.append("div").style("padding", "10px").style("font-size", ".8em").style("width", "150px").text(desc);
      tk.tip2.showunder(cell.node());
    });
    cell.append("div").style("display", "inline-block").attr("class", "sja_mcdot").style("background", color).html(c.count > 1 ? c.count : "&nbsp;");
    cell.append("div").style("display", "inline-block").style("color", color).html("&nbsp;" + label);
  }
  for (const key of tk.legend_mclass.hiddenvalues) {
    tk.legend_mclass.holder.append("div").style("display", "inline-block").attr("class", "sja_clb").style("text-decoration", "line-through").text(Number.isInteger(key) ? dt2label[key] : mclass[key].label).on("click", () => {
      tk.legend_mclass.hiddenvalues.delete(key);
      applychange();
    });
  }
  if (tk.vcfrangelimit) {
    tk.legend_mclass.holder.append("div").style("display", "inline-block").text("Zoom in under " + bplen(tk.vcfrangelimit) + " to view SNV/indel data").style("white-space", "nowrap").style("margin", "10px");
  }
  const applychange = () => {
    tk.tip2.hide();
    loadTk(tk, block);
  };
}
function may_legend_signature_singlesample(tk, block) {
  if (!tk.mds || !tk.mds.mutation_signature) return;
  for (const k in tk.mutation_signature_legend.sets) {
    tk.mutation_signature_legend.sets[k].tr.style("display", "none");
  }
  if (!tk.data_vcf) {
    return;
  }
  const set2signatures = /* @__PURE__ */ new Map();
  for (const m of tk.data_vcf) {
    if (m.x == void 0) continue;
    if (!m.sampledata || !m.sampledata[0]) continue;
    for (const k in tk.mds.mutation_signature.sets) {
      const v = m.sampledata[0][k];
      if (v == void 0) continue;
      const obj = tk.mds.mutation_signature.sets[k].signatures[v];
      if (obj) {
        if (obj.nodata) continue;
        if (!set2signatures.has(k)) set2signatures.set(k, /* @__PURE__ */ new Map());
        set2signatures.get(k).set(v, 1 + (set2signatures.get(k).get(v) || 0));
      }
    }
  }
  for (const [k, o1] of set2signatures) {
    const leg = tk.mutation_signature_legend.sets[k];
    leg.tr.style("display", "table-row");
    leg.table.selectAll("*").remove();
    const lst = [...o1].sort((i, j) => j[1] - i[1]);
    for (const [v, count] of lst) {
      const obj = tk.mds.mutation_signature.sets[k].signatures[v];
      const tr = leg.table.append("tr");
      tr.append("td").style("background", obj.color).style("padding", "0px 4px").style("color", "white").style("text-align", "right").html(count > 1 ? count : "");
      const c = rgb(obj.color);
      tr.append("td").html("&nbsp;" + obj.name).style("background", "rgba(" + c.r + "," + c.g + "," + c.b + ",.2)").style("opacity", 0.6);
    }
  }
}
function may_legend_attribute(tk, block) {
  if (tk.singlesample) {
    return;
  }
  const hiddenAttributes = [];
  for (const attrGrp of ["sampleAttribute", "mutationAttribute", "locusAttribute"]) {
    if (!tk[attrGrp]) continue;
    for (const key in tk[attrGrp].attributes) {
      const attr = tk[attrGrp].attributes[key];
      if (!attr.filter) continue;
      attr.value2count.clear();
    }
    if (attrGrp == "sampleAttribute") {
      for (const key in tk.sampleAttribute.attributes) {
        for (const sample in tk.sampleAttribute.samples) {
          count_sampleAttribute(key, tk.sampleAttribute.attributes[key], tk.sampleAttribute.samples[sample]);
        }
      }
    } else {
      if (tk._data) {
        for (const g of tk._data) {
          for (const s of g.samples) {
            for (const i of s.items) {
              count_mutationAttribute(i.mattr, tk, i.dt);
            }
          }
        }
      }
      if (tk.data_vcf) {
        for (const m of tk.data_vcf) {
          if (m.dt == dtsnvindel) {
            if (m.sampledata) {
              for (const s of m.sampledata) {
                count_mutationAttribute(s, tk, m.dt);
              }
            }
            if (m.info) {
              count_locusAttribute(tk, m);
            }
          } else {
            console.error("unknown dt: " + m.dt);
          }
        }
      }
    }
    for (const key in tk[attrGrp].attributes) {
      const attr = tk[attrGrp].attributes[key];
      if (!attr.filter) continue;
      attr.legendcell.classed("sja_hideable_legend", true).on("click", () => {
        tk.tip2.hide();
        attr.hidden = 1;
        tk.legend_more_row.style("display", "table-row");
        flyindi(attr.legendcell, tk.legend_more_label);
        attr.legendrow.transition().delay(500).style("display", "none");
        setTimeout(() => {
          may_legend_attribute(tk, block);
        }, 500);
      });
      if (attr.hidden) {
        attr.legendrow.style("display", "none");
        hiddenAttributes.push(attr);
        continue;
      }
      if (attr.value2count.size + attr.hiddenvalues.size == 0) {
        attr.legendrow.style("display", "none");
        continue;
      }
      attr.legendrow.style("display", "table-row");
      attr.legendholder.selectAll("*").remove();
      const lst = [...attr.value2count];
      lst.sort((i, j) => j[1].totalitems - i[1].totalitems);
      for (const [valuestr, _o] of lst) {
        const printstr = attr.values[valuestr] ? attr.values[valuestr].name : valuestr;
        const cell = attr.legendholder.append("div").style("display", "inline-block").attr("class", "sja_clb").on("click", () => {
          tk.tip2.clear();
          if (attr.hiddenvalues.has(valuestr)) {
            tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Show").on("click", () => {
              tk.tip2.hide();
              attr.hiddenvalues.delete(valuestr);
              loadTk(tk, block);
            });
          } else {
            tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Hide").on("click", () => {
              tk.tip2.hide();
              attr.hiddenvalues.add(valuestr);
              loadTk(tk, block);
            });
          }
          tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Show only").on("click", () => {
            tk.tip2.hide();
            for (const [vstr, c] of lst) {
              attr.hiddenvalues.add(vstr);
            }
            attr.hiddenvalues.delete(valuestr);
            loadTk(tk, block);
          });
          if (attr.hiddenvalues.size) {
            tk.tip2.d.append("div").attr("class", "sja_menuoption").text("Show all").on("click", () => {
              tk.tip2.hide();
              attr.hiddenvalues.clear();
              loadTk(tk, block);
            });
          }
          if (attr.values[valuestr] && attr.values[valuestr].label) {
            tk.tip2.d.append("div").text(attr.values[valuestr].label).style("opacity", 0.5).style("font-size", ".7em").style("margin", "10px");
          }
          if (_o.dt2count) {
            const lst2 = [..._o.dt2count];
            lst2.sort((i, j) => j[1] - i[1]);
            const table = tk.tip2.d.append("div").style("margin", "5px").style("font-size", ".7em").style("opacity", 0.8).style("border-spacing", "4px");
            for (const [dt, count] of lst2) {
              const tr = table.append("tr");
              tr.append("td").text(dt2label[dt]);
              tr.append("td").text(count);
            }
          }
          tk.tip2.showunder(cell.node());
        });
        const color = attrGrp == "sampleAttribute" && tk.legend_samplegroups && tk.legend_samplegroups.color(valuestr) ? tk.legend_samplegroups.color(valuestr) : "#858585";
        cell.append("div").style("display", "inline-block").attr("class", "sja_mcdot").style("background", color).text(_o.totalitems);
        cell.append("span").html("&nbsp;" + printstr);
      }
      if (attr.hiddenvalues.size) {
        for (const valuestr of attr.hiddenvalues) {
          const printstr = attr.values[valuestr] && attr.values[valuestr].name ? attr.values[valuestr].name : valuestr;
          attr.legendholder.append("div").style("display", "inline-block").attr("class", "sja_clb").style("text-decoration", "line-through").text(printstr).on("click", () => {
            attr.hiddenvalues.delete(valuestr);
            loadTk(tk, block);
          });
        }
      }
    }
  }
  may_process_hideable_rows(tk, block, hiddenAttributes);
}
function may_process_hideable_rows(tk, block, hiddenAttributes) {
  let numHiddenRows = 0;
  for (const hideable of tk.legend_hideable) {
    hideable.row.select("td").classed("sja_hideable_legend", true).on("click", () => {
      tk.tip2.hide();
      hideable.hidden = 1;
      tk.legend_more_row.style("display", "table-row");
      flyindi(hideable.row.select("td"), tk.legend_more_label);
      hideable.row.transition().delay(500).style("display", "none");
      setTimeout(() => {
        may_legend_attribute(tk, block);
      }, 500);
    });
    hideable.row.style("display", hideable.hidden ? "none" : "table-row");
    if (hideable.hidden) {
      numHiddenRows++;
    }
  }
  if (!hiddenAttributes.length && !numHiddenRows) {
    tk.legend_more_row.style("display", "none");
  } else {
    tk.legend_more_row.style("display", "table-row");
    tk.legend_more_label.selectAll("*").remove();
    const btn = tk.legend_more_label.attr("class", "sja_legend_more_btn").html("MORE...").on("click", () => {
      tk.tip2.clear();
      for (const hideable of tk.legend_hideable) {
        if (!hideable.hidden) continue;
        const div = tk.tip2.d.append("div").attr("class", "sja_menuoption").on("click", () => {
          tk.tip2.hide();
          hideable.hidden = 0;
          may_legend_attribute(tk, block);
        });
        if (hideable.hidden && hideable.total_count) {
          div.append("div").style("display", "inline-block").attr("class", "sja_mcdot").style("background", "#858585").text(hideable.total_count);
        }
        div.append("span").html("&nbsp;" + hideable.row.node().firstChild.innerHTML);
      }
      for (const attr of hiddenAttributes) {
        if (!attr.hidden) continue;
        const total = [...attr.value2count.values()].reduce((a, b) => a + b.totalitems, 0);
        const div = tk.tip2.d.append("div").attr("class", "sja_menuoption").on("click", () => {
          tk.tip2.hide();
          attr.hidden = 0;
          may_legend_attribute(tk, block);
        });
        div.append("div").style("display", "inline-block").attr("class", "sja_mcdot").style("background", "#858585").text(total);
        div.append("span").html("&nbsp;" + attr.label);
      }
      tk.tip2.showunder(btn.node());
    });
  }
}
function count_sampleAttribute(key, attr, sample) {
  if (!(key in sample)) return;
  if (!attr.filter) return;
  const value = sample[key];
  if (!attr.value2count.has(value)) {
    attr.value2count.set(value, {
      totalitems: 0
    });
  }
  attr.value2count.get(value).totalitems++;
  if (!attr.values) {
    attr.values = {};
  }
  if (!attr.values[value]) {
    attr.values[value] = {
      name: value,
      label: value
    };
  }
}
function count_mutationAttribute(mattr, tk, itemdt) {
  if (!mattr) {
    return;
  }
  if (!tk.mutationAttribute) return;
  for (const key in tk.mutationAttribute.attributes) {
    const attr = tk.mutationAttribute.attributes[key];
    if (!attr.filter) continue;
    const value = mattr[key];
    if (value == void 0) {
      continue;
    }
    if (!attr.value2count.has(value)) {
      attr.value2count.set(value, {
        totalitems: 0,
        dt2count: /* @__PURE__ */ new Map()
      });
    }
    attr.value2count.get(value).totalitems++;
    if (!attr.value2count.get(value).dt2count.has(itemdt)) {
      attr.value2count.get(value).dt2count.set(itemdt, 0);
    }
    attr.value2count.get(value).dt2count.set(itemdt, attr.value2count.get(value).dt2count.get(itemdt) + 1);
  }
}
function count_locusAttribute(tk, m) {
  if (!tk.locusAttribute) return;
  for (const key in tk.locusAttribute.attributes) {
    const attr = tk.locusAttribute.attributes[key];
    if (!attr.filter) continue;
    const _value = m.info[key];
    if (_value == void 0) continue;
    let value;
    if (Array.isArray(_value)) {
      value = _value[0];
      if (value == ".") continue;
    } else {
      value = _value;
    }
    if (attr.hiddenvalues.has(value)) continue;
    if (!attr.value2count.has(value)) {
      attr.value2count.set(value, {
        totalitems: 0,
        dt2count: /* @__PURE__ */ new Map()
      });
    }
    attr.value2count.get(value).totalitems++;
    if (!attr.value2count.get(value).dt2count.has(m.dt)) {
      attr.value2count.get(value).dt2count.set(m.dt, 0);
    }
    attr.value2count.get(value).dt2count.set(m.dt, attr.value2count.get(value).dt2count.get(m.dt) + 1);
  }
}

// src/block.mds.svcnv.single.js
function render_singlesample(tk, block) {
  trackclear(tk);
  const svlst = [];
  const cnvlst = [];
  const lohlst = [];
  const itdlst = [];
  const id2sv = {};
  const usecopynumber = false;
  let gainmaxvalue = 0, lossmaxvalue = 0, copynumbermax = 0, segmeanmax = 0;
  if (tk.data) {
    for (const item of tk.data) {
      if (item.dt == dtfusionrna || item.dt == dtsv) {
        const id = item.chrA + "." + item.posA + "." + item.chrB + "." + item.posB + "." + item.dt;
        if (!id2sv[id]) {
          map_sv(item, block);
          if (item.x0 || item.x1) {
            id2sv[id] = 1;
            svlst.push(item);
            if (item.chrA != item._chr) {
              tk.legend_svchrcolor.interchrs.add(item.chrA);
              tk.legend_svchrcolor.colorfunc(item.chrA);
            }
            if (item.chrB != item._chr) {
              tk.legend_svchrcolor.interchrs.add(item.chrB);
              tk.legend_svchrcolor.colorfunc(item.chrB);
            }
          }
        }
        continue;
      }
      map_cnv(item, tk, block);
      if (item.x1 == void 0 || item.x2 == void 0) {
        console.log("unmappable: " + item.chr + " " + item.start + " " + item.stop);
        continue;
      }
      if (item.dt == dtloh) {
        segmeanmax = Math.max(segmeanmax, item.segmean);
        lohlst.push(item);
      } else if (item.dt == dtcnv) {
        if (usecopynumber) {
          const v = 2 * Math.pow(2, item.value);
          copynumbermax = Math.max(copynumbermax, v);
        } else {
          if (item.value > 0) {
            gainmaxvalue = Math.max(gainmaxvalue, item.value);
          } else {
            lossmaxvalue = Math.min(lossmaxvalue, item.value);
          }
        }
        cnvlst.push(item);
      } else if (item.dt == dtitd) {
        itdlst.push(item);
      }
    }
    if (cnvlst.length) {
      tk.cnvcolor.cnvmax = Math.max(gainmaxvalue, -lossmaxvalue);
      draw_colorscale_cnv(tk);
    }
    if (lohlst.length) {
      tk.cnvcolor.segmeanmax = segmeanmax;
      draw_colorscale_loh(tk);
    }
  }
  const svheight = render_singlesample_sv(group_sv(svlst), tk, block);
  tk.cnv_g.attr("transform", "translate(0," + svheight + ")");
  tk.waterfall.axisgg.attr("transform", "translate(0," + svheight + ")");
  const items = [...cnvlst, ...lohlst, ...itdlst];
  if (tk.data_vcf) {
    for (const m of tk.data_vcf) {
      if (m.x != void 0) {
        items.push(m);
      }
    }
  }
  const stackploth = render_singlesample_stack(items, tk, block);
  tk.height_main = tk.toppad + svheight + stackploth + tk.bottompad;
  update_legend(tk, block);
}
function group_sv(lst) {
  const newlst = [];
  const pxbinsize = 8;
  for (let i = 0; i < lst.length; i++) {
    const si = lst[i];
    if (si.__claimed) continue;
    const thisgroup = {
      x0: si.x0,
      x1: si.x1,
      _chr: si._chr,
      chrA: si.chrA,
      chrB: si.chrB,
      posA: si.posA,
      posB: si.posB,
      lst: [si]
    };
    for (let j = i + 1; j < lst.length; j++) {
      const sj = lst[j];
      if (sj.__claimed) continue;
      const isoneend = sj.x0 == void 0 || sj.x1 == void 0;
      if (si.x0 != void 0 && si.x1 != void 0) {
        if (isoneend) continue;
        if (Math.abs(sj.x0 - si.x0) <= pxbinsize && Math.abs(sj.x1 - si.x1) <= pxbinsize) {
          thisgroup.lst.push(sj);
          sj.__claimed = true;
        }
      } else {
        if (!isoneend) continue;
        const end_i = si.x0 == void 0 ? si.x1 : si.x0;
        const end_j = sj.x0 == void 0 ? sj.x1 : sj.x0;
        if (Math.abs(end_i - end_j) <= pxbinsize) {
          thisgroup.lst.push(sj);
          sj.__claimed = true;
        }
      }
    }
    newlst.push(thisgroup);
  }
  for (const s of lst) delete s.__claimed;
  return newlst;
}
function getcolor_snvindel(m, tk) {
  if (tk.mds && tk.mds.mutation_signature) {
    if (m.sampledata && m.sampledata[0]) {
      for (const setkey in tk.mds.mutation_signature.sets) {
        const v = m.sampledata[0][setkey];
        if (v) {
          return tk.mds.mutation_signature.sets[setkey].signatures[v].color;
        }
      }
    }
  }
  return mclass[m.class].color;
}
function render_singlesample_stack(items, tk, block, svheight) {
  if (items.length == 0) return 0;
  const stackheight = 12;
  const stackspace = 1;
  let waterfall_shown = false;
  if (tk.waterfall.inuse) {
    const snvindels = items.filter((m) => m.dt == dtsnvindel);
    if (snvindels.length > 1) {
      if (plot_waterfall(snvindels, tk, block)) {
        waterfall_shown = true;
      }
    }
  }
  if (!waterfall_shown) {
    tk.waterfall.axisg.selectAll("*").remove();
    tk.waterfall.lab1.text("");
    tk.waterfall.lab2.text("");
    tk.waterfall.lab3.text("");
    for (const m of items) {
      if (m.dt != dtsnvindel) continue;
      const g = tk.cnv_g.append("g");
      m._p = {
        g
      };
      const color = getcolor_snvindel(m, tk);
      const lab = g.append("text").attr("font-size", stackheight).attr("font-family", font).attr("fill", color).attr("dominant-baseline", "central").text(m.mname);
      let labelw;
      lab.each(function() {
        labelw = this.getBBox().width;
      });
      const bgbox = g.append("rect").attr("x", -stackheight / 2).attr("y", -stackheight / 2).attr("width", stackheight).attr("height", stackheight).attr("fill", color).attr("fill-opacity", 0);
      let fgline1, fgline2;
      if (m.sampledata && vcfvariantisgermline(m.sampledata[0], tk)) {
        fgline1 = g.append("line").attr("stroke", color).attr("stroke-width", 2).attr("y1", 1 - stackheight / 2).attr("y2", stackheight / 2 - 1);
        fgline2 = g.append("line").attr("stroke", color).attr("stroke-width", 2).attr("x1", 1 - stackheight / 2).attr("x2", stackheight / 2 - 1);
      } else {
        fgline1 = g.append("line").attr("stroke", color).attr("stroke-width", 2).attr("x1", 1 - stackheight / 2).attr("x2", stackheight / 2 - 1).attr("y1", 1 - stackheight / 2).attr("y2", stackheight / 2 - 1);
        fgline2 = g.append("line").attr("stroke", color).attr("stroke-width", 2).attr("x1", 1 - stackheight / 2).attr("x2", stackheight / 2 - 1).attr("y1", stackheight / 2 - 1).attr("y2", 1 - stackheight / 2);
      }
      m._p.cover = g.append("rect").attr("y", -stackheight / 2).attr("width", stackheight + labelspace + labelw).attr("height", stackheight).attr("fill", "white").attr("fill-opacity", 0).on("mouseover", () => {
        bgbox.attr("fill-opacity", 1);
        fgline1.attr("stroke", "white");
        fgline2.attr("stroke", "white");
        tooltip_singleitem({
          item: m,
          m_sample: m.sampledata[0],
          tk,
          block
        });
      }).on("mouseout", () => {
        tk.tktip.hide();
        bgbox.attr("fill-opacity", 0);
        fgline1.attr("stroke", color);
        fgline2.attr("stroke", color);
      });
      m._p.stackw = stackheight + 5 + labelw;
      if (block.width - m.x > labelw + labelspace + stackheight / 2) {
        m._p.stackx = m.x - stackheight / 2;
        m._p.g_x = stackheight / 2;
        lab.attr("x", stackheight / 2 + labelspace);
        m._p.cover.attr("x", -stackheight / 2);
      } else {
        m._p.stackx = m.x - stackheight / 2 - labelspace - labelw;
        m._p.g_x = stackheight / 2 + labelspace + labelw;
        lab.attr("x", -stackheight / 2 - labelspace).attr("text-anchor", "end");
        m._p.cover.attr("x", -labelw - labelspace - stackheight / 2);
      }
    }
  }
  items.sort((i, j) => {
    const xi = i._p ? i._p.stackx : Math.min(i.x1, i.x2);
    const xj = j._p ? j._p.stackx : Math.min(j.x1, j.x2);
    return xi - xj;
  });
  const stacks = [0];
  for (const item of items) {
    if (waterfall_shown && item.dt == dtsnvindel) continue;
    delete item.stack;
    const itemstart = item._p ? item._p.stackx : Math.min(item.x1, item.x2);
    const itemwidth = item._p ? item._p.stackw : Math.abs(item.x1 - item.x2);
    for (let i = 0; i < stacks.length; i++) {
      if (stacks[i] <= itemstart) {
        stacks[i] = itemstart + itemwidth;
        item.stack = i;
        break;
      }
    }
    if (item.stack == void 0) {
      item.stack = stacks.length;
      stacks.push(itemstart + itemwidth);
    }
  }
  const yoff = waterfall_shown ? tk.waterfall.axisheight + tk.waterfall.bottompad : 0;
  for (const item of items) {
    if (item.dt == dtloh || item.dt == dtcnv || item.dt == dtitd) {
      let color;
      if (item.dt == dtloh) {
        color = "rgba(" + tk.cnvcolor.loh.r + "," + tk.cnvcolor.loh.g + "," + tk.cnvcolor.loh.b + "," + item.segmean / tk.cnvcolor.segmeanmax + ")";
      } else if (item.dt == dtcnv) {
        if (item.value > 0) {
          color = "rgba(" + tk.cnvcolor.gain.r + "," + tk.cnvcolor.gain.g + "," + tk.cnvcolor.gain.b + "," + item.value / tk.cnvcolor.cnvmax + ")";
        } else {
          color = "rgba(" + tk.cnvcolor.loss.r + "," + tk.cnvcolor.loss.g + "," + tk.cnvcolor.loss.b + "," + -item.value / tk.cnvcolor.cnvmax + ")";
        }
      } else if (item.dt == dtitd) {
        color = mclass[mclassitd].color;
      }
      tk.cnv_g.append("rect").attr("x", Math.min(item.x1, item.x2)).attr("y", yoff + (stackheight + stackspace) * item.stack).attr("width", Math.max(1, Math.abs(item.x2 - item.x1))).attr("height", stackheight).attr("fill", color).attr("shape-rendering", "crispEdges").attr("stroke", "none").attr("class", "sja_aa_skkick").on("mouseover", () => {
        tooltip_singleitem({
          item,
          tk
        });
      }).on("mouseout", () => {
        tk.tktip.hide();
      });
      continue;
    }
    if (item.dt == dtsnvindel && !waterfall_shown) {
      item._p.g.attr(
        "transform",
        "translate(" + (item._p.stackx + item._p.g_x) + "," + (stackheight / 2 + (stackheight + stackspace) * item.stack) + ")"
      );
      continue;
    }
  }
  return yoff + stacks.length * (stackheight + stackspace) - stackspace;
}
function plot_waterfall(snvindels, tk, block) {
  snvindels[0].water = {
    h: tk.waterfall.axisheight
  };
  let maxdist = 0;
  for (let i = 1; i < snvindels.length; i++) {
    const m = snvindels[i];
    if (m.chr != snvindels[i - 1].chr) {
      m.water = {
        h: tk.waterfall.axisheight
      };
      continue;
    }
    m.water = {
      bpdist: m.pos - snvindels[i - 1].pos
    };
    maxdist = Math.max(maxdist, m.water.bpdist);
  }
  if (maxdist < 2) {
    return false;
  }
  axisstyle({
    axis: tk.waterfall.axisg.call(
      axisRight().ticks(3, ".0f").scale(log().domain([1, maxdist]).range([tk.waterfall.axisheight, 0]))
    ),
    color: "black",
    showline: 1
  });
  tk.waterfall.lab1.text("Log10").attr("y", tk.waterfall.axisheight / 2 - 14);
  tk.waterfall.lab2.text("intermutation").attr("y", tk.waterfall.axisheight / 2);
  tk.waterfall.lab3.text("distance").attr("y", tk.waterfall.axisheight / 2 + 14);
  for (let i = 1; i < snvindels.length; i++) {
    const m = snvindels[i];
    if (m.water.h) {
      continue;
    }
    if (m.water.bpdist == 0) {
      m.water.h = 0;
    } else {
      m.water.h = Math.log10(m.water.bpdist) * tk.waterfall.axisheight / Math.log10(maxdist);
    }
  }
  const stackheight = 12;
  const stackspace = 1;
  for (const m of snvindels) {
    const g = tk.cnv_g.append("g").attr("transform", "translate(" + m.x + "," + (tk.waterfall.axisheight - m.water.h) + ")");
    const color = getcolor_snvindel(m, tk);
    const bgbox = g.append("rect").attr("x", -stackheight / 2).attr("y", -stackheight / 2).attr("width", stackheight).attr("height", stackheight).attr("fill", color).attr("fill-opacity", 0);
    let fgline1, fgline2;
    if (m.sampledata && vcfvariantisgermline(m.sampledata[0], tk)) {
      fgline1 = g.append("line").attr("stroke", color).attr("stroke-width", 2).attr("y1", 1 - stackheight / 2).attr("y2", stackheight / 2 - 1);
      fgline2 = g.append("line").attr("stroke", color).attr("stroke-width", 2).attr("x1", 1 - stackheight / 2).attr("x2", stackheight / 2 - 1);
    } else {
      fgline1 = g.append("line").attr("stroke", color).attr("stroke-width", 2).attr("x1", 1 - stackheight / 2).attr("x2", stackheight / 2 - 1).attr("y1", 1 - stackheight / 2).attr("y2", stackheight / 2 - 1);
      fgline2 = g.append("line").attr("stroke", color).attr("stroke-width", 2).attr("x1", 1 - stackheight / 2).attr("x2", stackheight / 2 - 1).attr("y1", stackheight / 2 - 1).attr("y2", 1 - stackheight / 2);
    }
    g.append("rect").attr("y", -stackheight / 2).attr("x", -stackheight / 2).attr("width", stackheight).attr("height", stackheight).attr("fill", "white").attr("fill-opacity", 0).on("mouseover", () => {
      bgbox.attr("fill-opacity", 1);
      fgline1.attr("stroke", "white");
      fgline2.attr("stroke", "white");
      tooltip_singleitem({
        item: m,
        m_sample: m.sampledata[0],
        tk,
        block
      });
    }).on("mouseout", () => {
      tk.tktip.hide();
      bgbox.attr("fill-opacity", 0);
      fgline1.attr("stroke", color);
      fgline2.attr("stroke", color);
    });
    delete m.water;
  }
  return true;
}
function render_singlesample_sv(svlst, tk, block) {
  if (svlst.length == 0) return 0;
  let sf_discradius;
  {
    let maxcount = 1;
    for (const j of svlst) maxcount = Math.max(maxcount, j.lst.length);
    let mrd = 0;
    const w = Math.pow(tk.discradius, 2) * Math.PI;
    const s = linear();
    if (maxcount == 1) {
      s.domain([1, 1]).range([w, w]);
    } else if (maxcount == 2) {
      s.domain([1, 2]).range([w, w * 1.3]);
    } else if (maxcount == 3) {
      s.domain([1, 3]).range([w, w * 1.6]);
    } else if (maxcount == 4) {
      s.domain([1, 4]).range([w, w * 1.8]);
    } else if (maxcount == 6) {
      s.domain([1, 6]).range([w, w * 2]);
    } else if (maxcount == 10) {
      s.domain([1, 10]).range([w, w * 3]);
    } else {
      s.domain([1, maxcount]).range([w, w * 4]);
    }
    sf_discradius = s;
  }
  let maxradius = 0;
  for (const i of svlst) {
    i.radius = Math.sqrt(sf_discradius(i.lst.length) / Math.PI);
    maxradius = Math.max(i.radius, maxradius);
    if (i.x0 != void 0 && i.x1 != void 0) {
      if (i.x0 > i.x1) {
        const a = i.x1;
        i.x1 = i.x0;
        i.x0 = a;
      }
      i._x = (i.x0 + i.x1) / 2;
    } else {
      i._x = i.x0 || i.x1;
    }
    i.x = i._x;
  }
  const svheight = maxradius * 2 + // ball diameter
  maxradius * 2 + // raise height
  (svlst.find((s) => s.x0 && s.x1) ? tk.legheight : 0);
  tk.svvcf_g.attr("transform", "translate(0," + (svheight - 0) + ")");
  const entirewidth = block.width + block.subpanels.reduce((i, j) => i + j.leftpad + j.width, 0);
  for (const sv of svlst) {
    const doubleleg = sv.x0 && sv.x1;
    const thislegheight = tk.legheight * (doubleleg ? 1 : 0);
    const raiseheight = sv.lst.length == 1 ? sv.radius : sv.radius * 2;
    const g = tk.svvcf_g.append("g").attr("transform", "translate(" + sv.x + ",-" + (thislegheight + raiseheight) + ")");
    const otherchr = sv.chrA == sv._chr ? sv.chrB : sv.chrA;
    const color = otherchr == sv._chr ? intrasvcolor : tk.legend_svchrcolor.colorfunc(otherchr);
    g.append("circle").attr("r", sv.radius).attr("cy", -sv.radius).attr("fill", color).attr("stroke", "white");
    if (sv.lst.length > 1) {
      const s = sv.radius * 1.5;
      const text = sv.lst.length.toString();
      const fontsize2 = Math.min(s / (text.length * textlensf), s);
      g.append("text").text(text).attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("fill", "white").attr("y", -sv.radius).attr("font-size", fontsize2).attr("font-family", font);
    }
    g.append("circle").attr("r", sv.radius).attr("cy", -sv.radius).attr("fill", "white").attr("fill-opacity", 0).attr("stroke", color).attr("stroke-opacity", 0).attr("class", "sja_aa_disckick").on("mouseover", (event2) => {
      if (sv.lst.length == 1) {
        tooltip_singleitem({
          item: sv.lst[0],
          tk
        });
        return;
      }
      tooltip_multi_sv(sv.lst, tk, event2);
    }).on("mouseout", () => tk.tktip.hide()).on("click", (event2) => {
      if (sv.lst.length == 1) {
        const m = sv.lst[0];
        const pane = newpane({ x: event2.clientX, y: event2.clientY });
        pane.header.text(m.sample);
        pane.body.style("margin-top", "10px");
        const [chr, otherpos] = get_split_coord(m, block);
        if (chr) {
          const row = pane.body.append("div").style("margin-bottom", "5px");
          row.append("div").style("display", "inline-block").text("Add new panel at " + chr.name + ":" + otherpos).attr("class", "sja_menuoption").on("click", () => {
            row.remove();
            split_panel(chr, otherpos, block);
          });
        }
        make_svgraph(
          {
            item: m,
            block
            //tk: tk,
          },
          pane.body.append("div")
        );
        detailtable_singlesample({
          item: m,
          tk,
          holder: pane.body.append("div")
        });
        return;
      }
      panel_multi_sv(sv.lst, tk, block, event2);
    });
    if (doubleleg) {
      g.append("line").attr("stroke", color).attr("y2", raiseheight).attr("shape-rendering", "crispEdges");
      g.append("line").attr("stroke", color).attr("x2", (sv.x1 - sv.x0) / 2 - (sv.x - sv._x)).attr("y1", raiseheight).attr("y2", raiseheight + thislegheight);
      g.append("line").attr("stroke", color).attr("x2", -(sv.x1 - sv.x0) / 2 - (sv.x - sv._x)).attr("y1", raiseheight).attr("y2", raiseheight + thislegheight);
    } else {
      g.append("line").attr("stroke", color).attr("y2", raiseheight + thislegheight).attr("shape-rendering", "crispEdges");
    }
  }
  return svheight;
}
function get_split_coord(sv, block) {
  let otherchr;
  let otherpos;
  if (sv._chr != sv.chrA) {
    otherchr = sv.chrA;
    otherpos = sv.posA;
  } else if (sv._chr != sv.chrB) {
    otherchr = sv.chrB;
    otherpos = sv.posB;
  }
  if (!otherchr) return [null];
  const chr = block.genome.chrlookup[otherchr.toUpperCase()];
  if (!chr) {
    block.error("Invalid chr name: " + otherchr);
    return [null];
  }
  for (const p of block.subpanels) {
    if (p.chr == otherchr) {
      return [null];
    }
  }
  return [chr, otherpos];
}
function split_panel(chr, otherpos, block) {
  const span = 1e4;
  const p = {
    chr: chr.name,
    start: Math.max(0, otherpos - span),
    stop: Math.min(chr.len, otherpos + span),
    width: 600,
    leftpad: 10,
    leftborder: "rgba(50,50,50,.1)"
  };
  p.exonsf = p.width / (p.stop - p.start);
  block.init_coord_subpanel(p);
  block.subpanels.push(p);
  block.ifbusy();
}
function map_sv(sv, block) {
  const lst1 = block.seekcoord(sv.chrA, sv.posA);
  for (const r of lst1) {
    if (r.ridx != void 0) {
      if (r.x > 0 && r.x < block.width) {
        sv.x0 = r.x;
        break;
      }
    } else if (r.subpanelidx != void 0) {
      sv.x0 = r.x;
    }
  }
  const lst2 = block.seekcoord(sv.chrB, sv.posB);
  for (const r of lst2) {
    if (r.ridx != void 0) {
      if (r.x > 0 && r.x < block.width) {
        sv.x1 = r.x;
        break;
      }
    } else if (r.subpanelidx != void 0) {
      sv.x1 = r.x;
    }
  }
}
function tooltip_multi_sv(lst, tk, event2) {
  tk.tktip.clear();
  showtable_multi_sv(lst, tk.tktip.d, tk);
  tk.tktip.show(event2.clientX, event2.clientY);
}
function panel_multi_sv(lst, tk, block, event2) {
  const pane = newpane({ x: event2.clientX, y: event2.clientY });
  showtable_multi_sv(lst, pane.body, tk);
}
function showtable_multi_sv(lst, holder, tk) {
  const table = holder.append("table");
  for (const i of lst) {
    const tr = table.append("tr");
    tr.append("td").style("font-size", ".7em").text(i.dt == dtsv ? "SV" : "Fusion");
    tr.append("td").text(itemname_svfusion(i));
    tr.append("td").style("font-size", ".8em").html(svcoord2html(i, tk));
  }
}

// src/block.mds.svcnv.addcolumn.js
function render_multi_genebar(tk, block) {
  tk.cnvrightg.selectAll("*").remove();
  const attrlst = [];
  if (tk.sampleAttribute && tk.sampleAttribute.attributes && tk.sampleAttribute.samples) {
    for (const attrkey in tk.sampleAttribute.attributes) {
      const attr = tk.sampleAttribute.attributes[attrkey];
      if (!attr.showintrack) continue;
      const attrobj = {
        key: attrkey,
        label: attr.label,
        min: null,
        max: null
      };
      for (const g of tk.samplegroups) {
        for (const s of g.samples) {
          const v0 = tk.sampleAttribute.samples[s.samplename];
          if (!v0) continue;
          const v = v0[attrkey];
          if (Number.isNaN(v)) continue;
          if (attrobj.min == null) {
            attrobj.min = attrobj.max = v;
          } else {
            attrobj.min = Math.min(attrobj.min, v);
            attrobj.max = Math.max(attrobj.max, v);
          }
        }
      }
      attrlst.push(attrobj);
    }
  }
  const genes_auto = /* @__PURE__ */ new Set();
  if (tk._data) {
    for (const g of tk._data) {
      if (!g.samples) continue;
      for (const s of g.samples) {
        if (!s.expressionrank) continue;
        for (const gene in s.expressionrank) {
          genes_auto.add(gene);
        }
      }
    }
  }
  const genes_fixed = tk.gecfg ? tk.gecfg.fixed : [];
  let autogenename;
  if (tk.selectedgene && genes_auto.has(tk.selectedgene)) {
    autogenename = tk.selectedgene;
  } else {
    autogenename = [...genes_auto][0];
  }
  if (autogenename) {
    for (const gf of genes_fixed) {
      if (autogenename == gf.gene) {
        autogenename = void 0;
        break;
      }
    }
  }
  if (autogenename) {
    tk.showinggene = autogenename;
  } else if (genes_fixed[0]) {
    tk.showinggene = genes_fixed[0].name;
  }
  let anygenehasase = false;
  for (const g of tk.samplegroups) {
    for (const s of g.samples) {
      if (s.expressionrank) {
        for (const n in s.expressionrank) {
          if (s.expressionrank[n].ase) {
            anygenehasase = true;
          }
        }
      }
    }
  }
  for (const g of tk.samplegroups) {
    for (const s of g.samples) {
      s.columnbars = [];
    }
  }
  let column_xoff = 0;
  column_xoff += addcolumn_autogene(autogenename, genes_auto, tk, block);
  for (const fixedgene of genes_fixed) {
    column_xoff += addcolumn_fixedgene(fixedgene, tk, block, column_xoff);
  }
  for (const attr of attrlst) {
    column_xoff += addcolumn_attr(attr, tk, block, column_xoff);
  }
  if (tk.gecfg && tk.gecfg.fixed_pend) {
    const i = tk.gecfg.fixed_pend.shift();
    if (tk.gecfg.fixed_pend.length == 0) {
      delete tk.gecfg.fixed_pend;
    }
    findgene4fix(i.gene, tk, block);
  }
  tk.rightheadw_tk = column_xoff;
  block.rightheadw = 0;
  for (const t of block.tklst) {
    block.rightheadw = Math.max(block.rightheadw, t.rightheadw_tk);
  }
  block.blocksetw();
  const axispad = 0;
  const labelpad = 3;
  const ticksize = 5;
  const fontsize2 = 12;
  return fontsize2 + fontsize2 + labelpad + ticksize + axispad;
}
function multi_show_geneboxplot(arg) {
  const { gene, samplename, value, tk, block } = arg;
  const pane = newpane({ x: window.innerWidth / 2, y: 100 });
  pane.header.text(gene + " " + tk.gecfg.datatype + " from " + tk.name);
  const c = tk.gene2coord[gene];
  if (!c) {
    pane.body.text("No coordinate for " + gene);
    return;
  }
  const p = {
    gene,
    chr: c.chr,
    start: c.start,
    stop: c.stop,
    holder: pane.body,
    block,
    genome: block.genome,
    //hostURL: block.hostURL,
    sample: samplename ? { name: samplename, value } : null,
    // if sampleset is defined for custom dataset, allow to show boxplot at exp panel
    sampleset: tk.sampleset
  };
  if (tk.iscustom) {
    for (const k in tk.checkexpressionrank) {
      p[k] = tk.checkexpressionrank[k];
    }
  } else {
    const e = tk.mds.queries[tk.querykey].checkexpressionrank;
    p.dslabel = tk.mds.label;
    p.querykey = e.querykey;
    p.boxplotgroupers = e.boxplotgroupers;
  }
  p.color = {
    cnvgain: tk.cnvcolor.gain.str,
    cnvloss: tk.cnvcolor.loss.str,
    sv: "black"
  };
  if (tk.iscustom) {
    p.svcnv = {
      iscustom: 1,
      file: tk.file,
      url: tk.url,
      indexURL: tk.indexURL
    };
  } else {
    p.svcnv = {
      dslabel: tk.mds.label,
      querykey: tk.querykey
    };
  }
  p.svcnv.valueCutoff = tk.valueCutoff;
  p.svcnv.bplengthUpperLimit = tk.bplengthUpperLimit;
  p.clicksample = (thissample, group, plot) => {
    const sample = {
      samplename: thissample.sample
    };
    let samplegroup;
    if (group) {
      samplegroup = {
        attributes: group.attributes
      };
    }
    const tk2 = {};
    for (const k in plot.svcnv) {
      tk2[k] = plot.svcnv[k];
    }
    if (plot.svcnv.iscustom) {
      tk2.checkexpressionrank = {
        file: plot.file,
        url: plot.url,
        indexURL: plot.indexURL,
        datatype: plot.gecfg.datatype
      };
    } else {
      tk2.mds = plot.block.genome.datasets[plot.svcnv.dslabel];
    }
    focus_singlesample({
      m: {
        dt: dtcnv,
        chr: plot.chr,
        start: plot.start,
        stop: plot.stop
      },
      sample,
      samplegroup,
      tk: tk2,
      block: plot.block
    });
  };
  import("./block.mds.geneboxplot-KBOZ6HOI.js").then((_) => {
    _.init(p);
  });
}
function addcolumn_autogene(autogenename, genes_auto, tk, block) {
  const expbarwidth = 80;
  const numattrbarwidth = 80;
  const xspace = 15;
  const axispad = 0;
  const labelpad = 3;
  const ticksize = 5;
  const fontsize2 = 12;
  if (autogenename) {
    let minvalue = 0;
    let maxvalue = 100;
    for (const g of tk.samplegroups) {
      let y = g.y;
      for (const s of g.samples) {
        const row = tk.cnvrightg.append("g").attr("transform", "translate(0," + y + ")");
        if (s.expressionrank) {
          const v = s.expressionrank[autogenename];
          if (v != void 0) {
            const bar = row.append("rect").attr("fill", ase_color(v, tk.gecfg)).attr("width", expbarwidth * v.rank / maxvalue).attr("height", s.height).attr("shape-rendering", "crispEdges");
            if (0) {
              if (v.estat.outlier) {
                row.append("circle").attr("cx", expbarwidth).attr("cy", s.height / 2).attr("r", s.height / 2).attr("fill", tk.gecfg.outlier.color_outlier);
              } else if (v.estat.outlier_asehigh) {
                row.append("circle").attr("cx", expbarwidth).attr("cy", s.height / 2).attr("r", s.height / 2).attr("fill", tk.gecfg.outlier.color_outlier_asehigh);
              }
            }
            const cover = row.append("rect").attr("fill", coverbarcolor_silent).attr("fill-opacity", 0.1).attr("width", expbarwidth).attr("height", s.height);
            if (tk.isfull) {
              s.columnbars.push(cover);
            }
            cover.on("mouseover", (event2) => {
              tk.tktip.clear();
              genebar_printtooltip(autogenename, v, s, tk.tktip.d, tk);
              tk.tktip.show(event2.clientX, event2.clientY);
              multi_sample_addhighlight(s);
            }).on("mouseout", () => {
              tk.tktip.hide();
              multi_sample_removehighlight(s);
            }).on("click", () => {
              multi_show_geneboxplot({
                gene: autogenename,
                samplename: s.samplename,
                value: v.value,
                tk,
                block
              });
            });
          }
        }
        y += s.height + tk.rowspace;
      }
    }
    const headg = tk.cnvrightg.append("g").attr("transform", "translate(0,-" + axispad + ")");
    axisstyle({
      axis: headg.append("g").call(
        axisTop().scale(linear().domain([minvalue, maxvalue]).range([0, expbarwidth])).tickValues([0, maxvalue]).tickSize(ticksize)
      ),
      fontsize: fontsize2,
      showline: 1
    });
    headg.append("text").attr("text-anchor", "middle").attr("x", expbarwidth / 2).attr("y", -(fontsize2 + labelpad + ticksize + axispad)).attr("font-family", font).attr("font-size", fontsize2).text(autogenename + " rank").attr("class", "sja_clbtext2").on("click", () => {
      genebarconfig_auto(autogenename, genes_auto, tk, block);
    });
    return expbarwidth + xspace;
  }
  if (tk.gecfg) {
    const g = tk.cnvrightg;
    g.append("text").attr("class", "sja_clbtext2").attr("font-family", font).attr("font-size", 14).text("ADD GENE").on("click", (event2) => {
      findgene4fix_searchui(tk.tkconfigtip.clear().d, tk, block);
      tk.tkconfigtip.showunder(event2.target);
    });
    if (tk.expressionrangelimit) {
      const h = 15;
      let y = 20;
      g.append("text").text("Zoom in").attr("y", y).attr("font-size", 12);
      y += h;
      g.append("text").text("under").attr("y", y).attr("font-size", 12);
      y += h;
      g.append("text").text(bplen(tk.expressionrangelimit)).attr("y", y).attr("font-size", 12);
      y += h;
      g.append("text").text("to show").attr("y", y).attr("font-size", 12);
      y += h;
      g.append("text").text("gene exp").attr("y", y).attr("font-size", 12);
    }
    return expbarwidth + xspace;
  }
  return 0;
}
function addcolumn_fixedgene(fixedgene, tk, block, column_xoff) {
  if (!tk.gene2coord) tk.gene2coord = {};
  tk.gene2coord[fixedgene.gene] = {
    chr: fixedgene.chr,
    start: fixedgene.start,
    stop: fixedgene.stop
  };
  const expbarwidth = 80;
  const numattrbarwidth = 80;
  const xspace = 15;
  const axispad = 0;
  const labelpad = 3;
  const ticksize = 5;
  const fontsize2 = 12;
  let minvalue = 0, maxvalue = 100;
  for (const g of tk.samplegroups) {
    let y = g.y;
    for (const s of g.samples) {
      const row = tk.cnvrightg.append("g").attr("transform", "translate(" + column_xoff + "," + y + ")");
      const v = fixedgene.sample2rank[s.samplename];
      if (v) {
        const bar = row.append("rect").attr("fill", ase_color(v, tk.gecfg)).attr("width", expbarwidth * v.rank / maxvalue).attr("height", s.height).attr("shape-rendering", "crispEdges");
        if (tk.isfull && v.estat) {
          if (v.estat.outlier) {
            row.append("circle").attr("cx", expbarwidth).attr("cy", s.height / 2).attr("r", s.height / 2).attr("fill", tk.gecfg.outlier.color_outlier);
          } else if (v.estat.outlier_asehigh) {
            row.append("circle").attr("cx", expbarwidth).attr("cy", s.height / 2).attr("r", s.height / 2).attr("fill", tk.gecfg.outlier.color_outlier_asehigh);
          }
        }
        const cover = row.append("rect").attr("fill", coverbarcolor_silent).attr("fill-opacity", 0.1).attr("width", expbarwidth).attr("height", s.height);
        if (tk.isfull) {
          s.columnbars.push(cover);
        }
        cover.on("mouseover", (event2) => {
          tk.tktip.clear();
          const lst = [{ k: "Sample", v: s.samplename }];
          may_add_sampleannotation(s.samplename, tk, lst);
          lst.push({
            k: fixedgene.gene + " rank",
            v: ranksays(v.rank)
          });
          lst.push({
            k: fixedgene.gene + " " + tk.gecfg.datatype,
            v: v.value
          });
          const table = make_table_2col(tk.tktip.d, lst);
          showsingleitem_table(v, tk.gecfg, table);
          tk.tktip.show(event2.clientX, event2.clientY);
          multi_sample_addhighlight(s);
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(s);
        }).on("click", () => {
          multi_show_geneboxplot({
            gene: fixedgene.gene,
            samplename: s.samplename,
            value: v.value,
            tk,
            block
          });
        });
      }
      y += s.height + tk.rowspace;
    }
  }
  const headg = tk.cnvrightg.append("g").attr("transform", "translate(" + column_xoff + ",-" + axispad + ")");
  axisstyle({
    axis: headg.append("g").call(
      axisTop().scale(linear().domain([minvalue, maxvalue]).range([0, expbarwidth])).tickValues([minvalue, maxvalue]).tickSize(ticksize)
    ),
    fontsize: fontsize2,
    showline: 1
  });
  headg.append("text").attr("text-anchor", "middle").attr("x", expbarwidth / 2).attr("y", -(fontsize2 + labelpad + ticksize + axispad)).attr("font-family", font).attr("font-size", fontsize2).attr("fill", "black").attr("class", "sja_clbtext2").text(fixedgene.gene + " rank").on("click", (event2) => {
    genebarconfig_fixed(fixedgene, tk, block);
    tk.tkconfigtip.showunder(event2.target);
  });
  return expbarwidth + xspace;
}
function addcolumn_attr(attr, tk, block, column_xoff) {
  const expbarwidth = 80;
  const numattrbarwidth = 80;
  const xspace = 15;
  const axispad = 0;
  const labelpad = 3;
  const ticksize = 5;
  const fontsize2 = 12;
  for (const g of tk.samplegroups) {
    let y = g.y;
    for (const s of g.samples) {
      const row = tk.cnvrightg.append("g").attr("transform", "translate(" + column_xoff + "," + y + ")");
      const v0 = tk.sampleAttribute.samples[s.samplename];
      if (v0) {
        const v = v0[attr.key];
        if (!Number.isNaN(v)) {
          row.append("rect").attr("x", 0).attr("width", Math.max(1, numattrbarwidth * (v - attr.min) / (attr.max - attr.min))).attr("height", s.height).attr("fill", "#858585").attr("shape-rendering", "crispEdges");
          row.append("rect").attr("x", 0).attr("width", numattrbarwidth).attr("height", s.height).attr("fill", "#858585").attr("fill-opacity", 0.1);
          const cover = row.append("rect").attr("fill", coverbarcolor_silent).attr("fill-opacity", 0.1).attr("width", numattrbarwidth).attr("height", s.height);
          s.columnbars.push(cover);
          cover.on("mouseover", (event2) => {
            tk.tktip.clear();
            const lst = [{ k: "Sample", v: s.samplename }];
            may_add_sampleannotation(s.samplename, tk, lst);
            make_table_2col(tk.tktip.d, lst);
            tk.tktip.show(event2.clientX, event2.clientY);
            multi_sample_addhighlight(s);
          }).on("mouseout", () => {
            tk.tktip.hide();
            multi_sample_removehighlight(s);
          });
        }
      }
      y += s.height + tk.rowspace;
    }
  }
  const headg = tk.cnvrightg.append("g").attr("transform", "translate(" + column_xoff + ",-" + axispad + ")");
  axisstyle({
    axis: headg.append("g").attr("transform", "translate(0,0)").call(
      axisTop().scale(linear().domain([attr.min, attr.max]).range([0, numattrbarwidth])).ticks(3)
    ),
    fontsize: fontsize2,
    showline: 1
  });
  const text = headg.append("text").attr("x", numattrbarwidth / 2).attr("text-anchor", "middle").attr("y", -(fontsize2 + labelpad + ticksize + axispad)).attr("font-family", font).attr("font-size", fontsize2).text(attr.label);
  return expbarwidth + xspace;
}
function genebarconfig_auto(usegene, genes, tk, block) {
  tk.tkconfigtip.clear();
  const holder = tk.tkconfigtip.d;
  findgene4fix_searchui(holder, tk, block);
  if (genes.size > 1) {
    const scrollholder = holder.append("div").style("margin-bottom", "15px");
    if (genes.size > 8) {
      scrollholder.style("height", "200px").style("padding", "15px").style("overflow-y", "scroll").style("resize", "vertical");
    }
    const id0 = Math.random().toString();
    for (const gene of genes) {
      const row = scrollholder.append("div");
      const id = Math.random().toString();
      const r = row.append("input").attr("type", "radio").attr("id", id).attr("name", id0).on("change", () => {
        tk.tkconfigtip.hide();
        tk.selectedgene = gene;
        render_multi_genebar(tk, block);
      });
      if (gene == usegene) r.attr("checked", 1);
      row.append("label").attr("for", id).attr("class", "sja_clbtext").html("&nbsp;" + gene);
    }
  }
  mayadd_boxplotbutton(holder, usegene, tk, block);
  if (tk.mds) {
    mayadd_survivaloption(
      holder,
      {
        gene: usegene,
        chr: tk.gene2coord[usegene].chr,
        start: tk.gene2coord[usegene].start,
        stop: tk.gene2coord[usegene].stop
      },
      tk,
      block
    );
  }
  mayadd_aseohe(holder, tk, block);
  tk.tkconfigtip.showunder(event.target);
}
function genebarconfig_fixed(fixedgene, tk, block) {
  tk.tkconfigtip.clear();
  mayadd_boxplotbutton(tk.tkconfigtip.d, fixedgene.gene, tk, block);
  mayadd_survivaloption(tk.tkconfigtip.d, fixedgene, tk, block);
  tk.tkconfigtip.d.append("div").attr("class", "sja_menuoption").text("Remove").on("click", () => {
    tk.tkconfigtip.hide();
    const idx = tk.gecfg.fixed.findIndex((i) => i.gene == fixedgene.gene);
    if (idx == -1) {
      return;
    }
    tk.gecfg.fixed.splice(idx, 1);
    render_multi_genebar(tk, block);
  });
}
function mayadd_aseohe(holder, tk, block) {
  if (!tk.gecfg || tk.gecfg.no_ase) return;
  holder.append("div").text("Customize ASE parameters").attr("class", "sja_menuoption").on("click", () => {
    holder.selectAll("*").remove();
    ui_config(holder, tk.gecfg, tk, () => {
      tk.tkconfigtip.hide();
      multi_expressionstatus_ase_outlier(tk);
      render_multi_genebar(tk, block);
    });
  });
}
function mayadd_survivaloption(holder, gene, tk, block) {
  if (!tk.mds || !tk.mds.survivalplot) return;
  holder.append("div").text("Survival plot by " + gene.gene + " " + tk.gecfg.datatype).attr("class", "sja_menuoption").on("click", () => {
    tk.tkconfigtip.hide();
    const pane = newpane({ x: 100, y: 100 });
    pane.header.text("Survival plot by " + gene.gene + " " + tk.gecfg.datatype);
    const arg = {
      genome: block.genome,
      mds: tk.mds,
      plotlist: [
        {
          renderplot: 1,
          samplerule: {
            set: {
              geneexpression: 1,
              bymedian: 1,
              gene: gene.gene,
              chr: gene.chr,
              start: gene.start,
              stop: gene.stop
            }
          }
        }
      ]
    };
    import("./mds.survivalplot-UPLGWVQH.js").then((_) => {
      _.init(arg, pane.body, block.debugmode);
    });
  });
}
function findgene4fix_searchui(holder, tk, block) {
  gene_searchbox({
    div: holder,
    genome: block.genome.name,
    tip: tk.tip2,
    callback: (genename) => {
      findgene4fix(genename, tk, block);
    }
  });
}
async function findgene4fix(name, tk, block, norender) {
  tk.tkconfigtip.clear();
  const wait = tk.tkconfigtip.d.append("div").text("Searching for " + name + " ...");
  try {
    const data1 = await dofetch3("genelookup", { body: { genome: block.genome.name, input: name, deep: 1 } });
    if (data1.error) throw data1.error;
    if (!data1.gmlst) throw ".gmlst[] missing";
    const gm = data1.gmlst[0];
    wait.text("Loading " + tk.gecfg.datatype + " for " + gm.name + " ...");
    const data2 = await findgene4fix_getsamplevalue(gm, tk, block);
    if (data2.error) throw data2.error;
    const fixedgene = {
      gene: name,
      chr: gm.chr,
      start: gm.start,
      stop: gm.stop
    };
    if (!data2.sample2rank) throw ".sample2rank{} missing";
    for (const sample in data2.sample2rank) {
      measure(data2.sample2rank[sample], tk.gecfg);
    }
    fixedgene.sample2rank = data2.sample2rank;
    tk.gecfg.fixed.push(fixedgene);
    tk.tkconfigtip.hide();
    if (norender) {
    } else {
      render_multi_genebar(tk, block);
    }
  } catch (err2) {
    if (err2.stack) console.log(err2.stack);
    wait.text("Error: " + (err2.message ? err2.message : err2));
  }
}
function findgene4fix_getsamplevalue(gm, tk, block) {
  const arg = {
    genome: block.genome.name,
    getexpression4gene: {
      chr: gm.chr,
      start: gm.start,
      stop: gm.stop,
      name: gm.name
    }
  };
  if (tk.iscustom) {
    arg.iscustom = 1;
    const c = tk.checkexpressionrank;
    if (c) {
      arg.checkexpressionrank = {
        file: c.file,
        url: c.url,
        indexURL: c.indexURL
      };
    }
    if (tk.checkvcf) {
      arg.checkvcf = tk.checkvcf.stringifiedObj;
    }
  } else {
    arg.dslabel = tk.mds.label;
    arg.querykey = tk.querykey;
  }
  return dofetch("mdssvcnv", arg);
}
function genebar_printtooltip(genename, v, s, holder, tk) {
  const lst = [{ k: "Sample", v: s.samplename }];
  may_add_sampleannotation(s.samplename, tk, lst);
  lst.push({
    k: genename + " rank",
    v: ranksays(v.rank)
  });
  lst.push({
    k: genename + " " + tk.gecfg.datatype,
    v: v.value
  });
  const table = make_table_2col(holder, lst);
  showsingleitem_table(v, tk.gecfg, table);
}
function mayadd_boxplotbutton(holder, usegene, tk, block) {
  holder.append("div").text(usegene + " " + tk.gecfg.datatype + " boxplot").attr("class", "sja_menuoption").on("click", () => {
    tk.tkconfigtip.hide();
    multi_show_geneboxplot({
      gene: usegene,
      tk,
      block
    });
  });
}

// src/block.mds.svcnv.js
var intrasvcolor = "#858585";
var cnvhighlightcolor = "#E8FFFF";
var coverbarcolor_silent = "#222";
var coverbarcolor_active = "#ED8600";
var minlabfontsize = 7;
var minsvradius = 5;
var svdensitynogroupcolor = "#aaa";
var leftlabelticksize = 5;
var hardcode_cellline = "CELLLINE";
var novalue_max_cnvloh = 0;
var labelspace = 5;
var stackheightscale = linear().domain([1, 3, 5, 10]).range([8, 4, 2, 1]);
function loadTk(tk, block) {
  block.tkcloakon(tk);
  block.block_setheight();
  if (tk.uninitialized) {
    makeTk(tk, block);
    delete tk.uninitialized;
  }
  Promise.resolve().then(() => {
    return loadTk_mayinitiatecustomvcf(tk, block);
  }).then(() => {
    return loadTk_do(tk, block);
  }).catch((err2) => {
    tk.height_main = 50;
    if (err2.nodata) {
      trackclear(tk);
      delete tk.data_vcf;
      if (tk.singlesample) {
        delete tk.data;
      } else {
        delete tk._data;
        delete tk.samplegroups;
        may_showgeneexp_nomutationdata(tk, block);
      }
      update_legend(tk, block);
      return { error: tk.name + ": no data in view range" };
    }
    if (err2.stack) console.error(err2.stack);
    return { error: err2.message };
  }).then((_final) => {
    block.tkcloakoff(tk, { error: _final.error });
    block.block_setheight();
    block.setllabel();
  });
}
function may_showgeneexp_nomutationdata(tk, block) {
  const genenames = [];
  if (tk.gene2coord) {
    for (const gene in tk.gene2coord) genenames.push(gene);
  }
  if (genenames.length == 0) return;
  if (!tk.gecfg) {
    console.error("but .gecfg is missing");
    return;
  }
  tk.cnvrightg.attr("transform", "translate(0," + (4 + tk.height_main / 2) + ")");
  const text = tk.cnvrightg.append("text").attr("font-size", 12).attr("class", "sja_clbtext2");
  if (genenames.length == 1) {
    text.text(genenames[0]).on("click", (event2) => {
      const c = tk.gene2coord[genenames[0]];
      genebarconfig_fixed(
        {
          gene: genenames[0],
          chr: c.chr,
          start: c.start,
          stop: c.stop
        },
        tk,
        block
      );
      tk.tkconfigtip.showunder(event2.target);
    });
    return;
  }
  text.text("Select gene").on("click", () => {
    tk.tkconfigtip.clear().showunder(text.node());
    for (const gene of genenames) {
      tk.tkconfigtip.d.append("div").text(gene).attr("class", "sja_menuoption").on("click", () => {
        const c = tk.gene2coord[gene];
        genebarconfig_fixed(
          {
            gene,
            chr: c.chr,
            start: c.start,
            stop: c.stop
          },
          tk,
          block
        );
      });
    }
  });
}
function loadTk_mayinitiatecustomvcf(tk, block) {
  if (!tk.iscustom) return;
  if (tk.checkvcf && !tk.checkvcf.stringifiedObj) {
    const arg = ["genome=" + block.genome.name];
    if (tk.checkvcf.file) {
      arg.push("file=" + tk.checkvcf.file);
    } else {
      arg.push("url=" + tk.checkvcf.url);
      if (tk.checkvcf.indexURL) arg.push("indexURL=" + tk.checkvcf.indexURL);
    }
    return dofetch2("vcfheader?" + arg.join("&")).then((data) => {
      if (!data) throw { message: "server error!" };
      if (data.error) throw { message: data.error };
      const [info, format, samples, errs] = vcfparsemeta(data.metastr.split("\n"));
      if (errs) throw { message: "Error parsing VCF meta lines: " + errs.join("; ") };
      tk.checkvcf.info = info;
      tk.checkvcf.format = format;
      tk.checkvcf.samples = samples;
      tk.checkvcf.nochr = data.nochr;
      tk.checkvcf.stringifiedObj = JSON.stringify(tk.checkvcf);
    });
  }
}
function loadTk_do(tk, block) {
  const par = {
    genome: block.genome.name,
    rglst: block.tkarg_maygm(tk)
  };
  if (block.subpanels.length == tk.subpanels.length) {
    for (const [idx, r] of block.subpanels.entries()) {
      par.rglst.push({
        chr: r.chr,
        start: r.start,
        stop: r.stop,
        width: r.width,
        exonsf: r.exonsf,
        subpanelidx: idx
      });
    }
  }
  addLoadParameter(par, tk);
  return dofetch("/mdssvcnv", par).then((data) => {
    if (data.error) throw { message: data.error };
    tk._data_vcf = data.data_vcf;
    tk.vcfrangelimit = data.vcfrangelimit;
    vcfdata_prep(tk, block);
    may_map_vcf(tk, block);
    if (tk.singlesample) {
      if (!data.lst || data.lst.length == 0) {
        if (!tk.data_vcf || tk.data_vcf.length == 0) {
          throw { nodata: 1 };
        }
      }
      tk.data = data.lst;
    } else {
      tk.gene2coord = data.gene2coord;
      tk.expressionrangelimit = data.expressionrangelimit;
      if (!data.samplegroups || data.samplegroups.length == 0) {
        throw { nodata: 1 };
      }
      tk._data = data.samplegroups;
      if (tk.sampleAttribute) {
        if (data.sampleannotation) {
          tk.sampleAttribute.samples = data.sampleannotation;
        } else {
          tk.sampleAttribute.samples = {};
        }
      }
    }
    if (tk.legend_svchrcolor) {
      tk.legend_svchrcolor.interchrs.clear();
      tk.legend_svchrcolor.row.style("display", "none");
    }
    if (tk.singlesample) {
      render_singlesample(tk, block);
    } else {
      render_samplegroups(tk, block);
    }
    return {};
  });
}
function trackclear(tk) {
  if (tk.singlesample) {
    tk.waterfall.axisg.selectAll("*").remove();
    tk.waterfall.lab1.text("");
    tk.waterfall.lab2.text("");
    tk.waterfall.lab3.text("");
    tk.svvcf_g.selectAll("*").remove();
    tk.cnv_g.selectAll("*").remove();
    if (tk.cnvcolor.cnvlegend) tk.cnvcolor.cnvlegend.row.style("display", "none");
    if (tk.cnvcolor.lohlegend) tk.cnvcolor.lohlegend.row.style("display", "none");
    return;
  }
  tk.cnvleftg.selectAll("*").remove();
  tk.vcfdensitylabelg.selectAll("*").remove();
  tk.vcfdensityg.selectAll("*").remove();
  tk.svdensitylabelg.selectAll("*").remove();
  tk.svdensityg.selectAll("*").remove();
  tk.cnvmidg.selectAll("*").remove();
  tk.cnvrightg.selectAll("*").remove();
  tk.config_handle.transition().attr("text-anchor", "start").attr("x", 0);
}
function addLoadParameter(par, tk) {
  if (tk.iscustom) {
    par.iscustom = 1;
    par.file = tk.file;
    par.url = tk.url;
    par.indexURL = tk.indexURL;
    if (tk.checkexpressionrank) {
      par.checkexpressionrank = {};
      for (const k in tk.checkexpressionrank) {
        par.checkexpressionrank[k] = tk.checkexpressionrank[k];
      }
    }
    if (tk.checkvcf) {
      par.checkvcf = tk.checkvcf.stringifiedObj;
    }
  } else {
    par.dslabel = tk.mds.label;
    par.querykey = tk.querykey;
  }
  if (tk.getallsamples) {
    par.getallsamples = true;
  }
  if (tk.sampleset) par.sampleset = tk.sampleset;
  if (tk.valueCutoff) par.valueCutoff = tk.valueCutoff;
  if (Number.isInteger(tk.bplengthUpperLimit)) par.bplengthUpperLimit = tk.bplengthUpperLimit;
  if (tk.showonlycnvwithsv) par.showonlycnvwithsv = 1;
  par.hide_cnvgain = tk.hide_cnvgain;
  par.hide_cnvloss = tk.hide_cnvloss;
  if (tk.segmeanValueCutoff) par.segmeanValueCutoff = tk.segmeanValueCutoff;
  if (Number.isInteger(tk.lohLengthUpperLimit)) par.lohLengthUpperLimit = tk.lohLengthUpperLimit;
  if (tk.singlesample) {
    par.singlesample = tk.singlesample.name;
  } else {
    if (tk.sampleAttribute) {
      const key2value = {};
      let hashidden = false;
      for (const key in tk.sampleAttribute.attributes) {
        const attr = tk.sampleAttribute.attributes[key];
        if (attr.hiddenvalues && attr.hiddenvalues.size) {
          key2value[key] = [...attr.hiddenvalues];
          hashidden = true;
        }
      }
      if (hashidden) {
        par.hiddensampleattr = key2value;
      }
    }
  }
  if (tk.mutationAttribute) {
    const key2value = {};
    let hashidden = false;
    for (const key in tk.mutationAttribute.attributes) {
      const attr = tk.mutationAttribute.attributes[key];
      if (attr.hiddenvalues && attr.hiddenvalues.size) {
        key2value[key] = [...attr.hiddenvalues];
        hashidden = true;
      }
    }
    if (hashidden) {
      par.hiddenmattr = key2value;
    }
  }
  if (tk.alleleAttribute) {
    const key2value = {};
    let hashidden = false;
    for (const key in tk.alleleAttribute.attributes) {
      const attr = tk.alleleAttribute.attributes[key];
      if (attr.disable) continue;
      if (attr.isnumeric) {
        if (Number.isFinite(attr.cutoffvalue)) {
          key2value[key] = {
            cutoffvalue: attr.cutoffvalue,
            keeplowerthan: attr.keeplowerthan
          };
          hashidden = true;
        }
      } else {
        if (attr.hiddenvalues && attr.hiddenvalues.size) {
          key2value[key] = [...attr.hiddenvalues];
          hashidden = true;
        }
      }
    }
    if (hashidden) {
      par.filteralleleattr = key2value;
    }
  }
  if (tk.locusAttribute) {
    const key2value = {};
    let hashidden = false;
    for (const key in tk.locusAttribute.attributes) {
      const attr = tk.locusAttribute.attributes[key];
      if (attr.disable) continue;
      if (attr.isnumeric) {
        if (Number.isFinite(attr.cutoffvalue)) {
          key2value[key] = {
            cutoffvalue: attr.cutoffvalue,
            keeplowerthan: attr.keeplowerthan
          };
          hashidden = true;
        }
      } else {
        if (attr.hiddenvalues && attr.hiddenvalues.size) {
          key2value[key] = [...attr.hiddenvalues];
          hashidden = true;
        }
      }
    }
    if (hashidden) {
      par.filterlocusattr = key2value;
    }
  }
  {
    const hiddendt = [];
    for (const k of tk.legend_mclass.hiddenvalues) {
      if (Number.isInteger(k)) hiddendt.push(k);
    }
    if (hiddendt.length) {
      par.hiddendt = hiddendt;
    }
  }
}
function render_samplegroups(tk, block) {
  trackclear(tk);
  let labelheight = block.labelfontsize;
  if (tk.versionlabel) labelheight += block.labelfontsize;
  const [groups, svlst4dense] = prep_samplegroups(tk, block);
  tk.samplegroups = groups;
  const vcfdensityheight = render_multi_vcfdense(tk, block);
  const svdensityheight = render_multi_svdense(svlst4dense, tk, block);
  const cnvheight = render_multi_cnvloh(tk, block);
  multi_expressionstatus_ase_outlier(tk);
  const genebaraxisheight = render_multi_genebar(tk, block);
  const vcfsvpad = vcfdensityheight && svdensityheight ? 3 : 0;
  let hpad = Math.max(labelheight, vcfdensityheight + svdensityheight + vcfsvpad, genebaraxisheight);
  if (vcfdensityheight) {
    hpad += Math.max(0, labelheight + 8 - (hpad - svdensityheight - vcfsvpad - vcfdensityheight / 2));
  } else if (svdensityheight) {
    hpad += Math.max(0, labelheight + 8 - (hpad - svdensityheight / 2));
  }
  if (genebaraxisheight == 0 || hpad > genebaraxisheight + 3 + block.labelfontsize) {
    tk.config_handle.transition().attr("text-anchor", "start").attr("x", 0);
  } else {
    tk.config_handle.transition().attr("text-anchor", "end").attr("x", -block.rpad);
  }
  tk.cnvleftg.transition().attr("transform", "translate(0," + hpad + ")");
  tk.cnvmidg.transition().attr("transform", "translate(0," + hpad + ")");
  tk.vcfdensityg.transition().attr("transform", "translate(0," + (hpad - svdensityheight - vcfsvpad) + ")");
  tk.svdensityg.transition().attr("transform", "translate(0," + hpad + ")");
  tk.cnvrightg.transition().attr("transform", "translate(0," + hpad + ")");
  {
    const color = "#858585";
    if (vcfdensityheight && tk.data_vcf) {
      let c_snvindel = 0;
      for (const m of tk.data_vcf) {
        if (m.x == void 0) continue;
        if (m.dt == dtsnvindel) {
          c_snvindel += m.sampledata.length;
        } else {
          console.error("unknown dt from data_vcf");
        }
      }
      const phrases = [];
      if (c_snvindel) phrases.push(c_snvindel + " SNV/indel" + (c_snvindel > 1 ? "s" : ""));
      tk.vcfdensitylabelg.attr("transform", "translate(0," + (hpad - vcfdensityheight - vcfsvpad - svdensityheight) + ")").append("text").text(phrases.join(", ")).attr("text-anchor", "end").attr("x", block.tkleftlabel_xshift).attr("y", vcfdensityheight / 2).attr("dominant-baseline", "central").attr("font-size", Math.min(block.labelfontsize, vcfdensityheight) - 1).attr("font-family", font).attr("fill", color).each(function() {
        tk.leftLabelMaxwidth = Math.max(tk.leftLabelMaxwidth, this.getBBox().width);
      });
      tk.vcfdensitylabelg.append("line").attr("stroke", color).attr("y2", vcfdensityheight).attr("shape-rendering", "crispEdges");
      tk.vcfdensitylabelg.append("line").attr("stroke", color).attr("shape-rendering", "crispEdges").attr("x1", -leftlabelticksize).attr("y1", vcfdensityheight / 2).attr("y2", vcfdensityheight / 2);
      tk.vcfdensitylabelg.append("line").attr("stroke", color).attr("stroke-width", 1).attr("shape-rendering", "crispEdges").attr("stroke-dasharray", "1,3").attr("x2", block.width).attr("y1", vcfdensityheight).attr("y2", vcfdensityheight);
    }
    if (svdensityheight) {
      tk.svdensitylabelg.attr("transform", "translate(0," + (hpad - svdensityheight) + ")").append("text").text(svlst4dense.length + " SV breakpoint" + (svlst4dense.length > 1 ? "s" : "")).attr("text-anchor", "end").attr("x", block.tkleftlabel_xshift).attr("y", svdensityheight / 2).attr("dominant-baseline", "central").attr("font-size", Math.min(block.labelfontsize, svdensityheight) - 1).attr("font-family", font).attr("fill", color).each(function() {
        tk.leftLabelMaxwidth = Math.max(tk.leftLabelMaxwidth, this.getBBox().width);
      });
      tk.svdensitylabelg.append("line").attr("stroke", color).attr("y2", svdensityheight).attr("shape-rendering", "crispEdges");
      tk.svdensitylabelg.append("line").attr("stroke", color).attr("shape-rendering", "crispEdges").attr("x1", -leftlabelticksize).attr("y1", svdensityheight / 2).attr("y2", svdensityheight / 2);
      tk.svdensitylabelg.append("line").attr("stroke", color).attr("stroke-width", 1).attr("shape-rendering", "crispEdges").attr("stroke-dasharray", "1,3").attr("x2", block.width).attr("y1", svdensityheight).attr("y2", svdensityheight);
    }
  }
  tk.height_main = tk.toppad + hpad + cnvheight + tk.bottompad;
  update_legend(tk, block);
}
function render_multi_vcfdense(tk, block) {
  if (tk.vcfrangelimit) {
    tk.vcfdensityg.append("text").text("Zoom in under " + bplen(tk.vcfrangelimit) + " to show SNV/indel density").attr("font-size", block.labelfontsize).attr("font-family", font);
    return block.labelfontsize;
  }
  if (!tk.isdense) return 0;
  if (!tk.data_vcf || tk.data_vcf.length == 0) return 0;
  const bins = render_multi_vcfdense_2bins(tk, block);
  for (const b of bins) {
    if (b.lst.length == 0) continue;
    const name2group = /* @__PURE__ */ new Map();
    for (const m of b.lst) {
      if (!name2group.has(m.class)) {
        name2group.set(m.class, []);
      }
      name2group.get(m.class).push(m);
    }
    const lst = [];
    for (const [classname, mlst] of name2group) {
      let samplecount = 0;
      for (const m of mlst) {
        if (m.dt == dtsnvindel) {
          samplecount += m.sampledata.length;
        } else {
          console.error("unknown dt");
        }
      }
      lst.push({
        name: mclass[classname].label,
        items: mlst,
        color: mclass[classname].color,
        samplecount
      });
    }
    lst.sort((i, j) => j.samplecount - i.samplecount);
    b.groups = lst;
  }
  let maxcount = 0;
  for (const b of bins) {
    if (!b.groups) continue;
    for (const g of b.groups) {
      maxcount = Math.max(maxcount, g.samplecount);
    }
  }
  let maxheight = 0;
  {
    const radius = 4;
    let mrd = 0;
    const w = Math.pow(radius, 2) * Math.PI;
    if (maxcount <= 3) {
      mrd = w * maxcount * 0.9;
    } else if (maxcount <= 10) {
      mrd = w * 5;
    } else if (maxcount <= 100) {
      mrd = w * 7;
    } else {
      mrd = w * 10;
    }
    const sf_discradius = linear().domain([1, maxcount * 0.5 + 0.1, maxcount * 0.6 + 0.1, maxcount * 0.7 + 0.1, maxcount * 0.8 + 0.1, maxcount]).range([w, w + (mrd - w) * 0.8, w + (mrd - w) * 0.85, w + (mrd - w) * 0.9, w + (mrd - w) * 0.95, mrd]);
    for (const bin of bins) {
      if (!bin.groups) continue;
      for (const g of bin.groups) {
        g.radius = Math.sqrt(sf_discradius(g.samplecount) / Math.PI);
      }
      const totalnum = bin.groups.reduce((i, j) => j.samplecount + i, 0);
      bin.offset = Math.sqrt(sf_discradius(totalnum) / Math.PI);
      const sumheight = bin.groups.reduce((i, j) => i + j.radius * 2, 0);
      maxheight = Math.max(maxheight, bin.offset + sumheight);
    }
  }
  for (const b of bins) {
    if (!b.groups) continue;
    const g = tk.vcfdensityg.append("g").attr("transform", "translate(" + b.x + ",0)");
    let y = b.offset;
    for (const grp of b.groups) {
      y += grp.radius;
      g.append("circle").attr("cy", -y).attr("r", grp.radius).attr("fill", grp.color).attr("stroke", "white");
      if (grp.radius >= 8) {
        const s = grp.radius * 1.5;
        const text = grp.samplecount.toString();
        const fontsize2 = Math.min(s / (text.length * textlensf), s);
        g.append("text").text(text).attr("y", -y).attr("dominant-baseline", "central").attr("text-anchor", "middle").attr("font-size", fontsize2).attr("font-family", font).attr("fill", "white");
      }
      g.append("circle").attr("cy", -y).attr("r", grp.radius).attr("fill", "white").attr("fill-opacity", 0).attr("stroke", grp.color).attr("stroke-opacity", 0).attr("class", "sja_aa_disckick").on("mouseover", () => {
        tooltip_multi_vcfdense(grp, tk, block);
      }).on("mouseout", () => {
        tk.tktip.hide();
      }).on("click", () => {
        click_multi_vcfdense(grp, tk, block);
      });
      y += grp.radius;
    }
    g.append("line").attr("y2", -b.offset).attr("stroke", b.groups[0].color);
  }
  return maxheight;
}
function render_multi_vcfdense_2bins(tk, block) {
  if (block.exonsf >= 3) {
    const bp2lst = /* @__PURE__ */ new Map();
    for (const m of tk.data_vcf) {
      if (m.x == void 0) continue;
      if (!bp2lst.has(m.pos)) {
        bp2lst.set(m.pos, {
          x: m.x,
          lst: []
        });
      }
      bp2lst.get(m.pos).lst.push(m);
    }
    const bins2 = [];
    for (const b of bp2lst.values()) {
      bins2.push(b);
    }
    return bins2;
  }
  const binw = 10;
  const bins = [];
  let x = 0;
  while (x < block.width) {
    bins.push({
      x1: x,
      x2: x + binw,
      x: x + binw / 2,
      lst: []
    });
    x += binw;
  }
  x = block.width;
  for (const p of block.subpanels) {
    x += p.leftpad;
    let b = 0;
    while (b < p.width) {
      bins.push({
        x1: x + b,
        x2: x + b + binw,
        lst: []
      });
      b += binw;
    }
    x += p.width;
  }
  for (const m of tk.data_vcf) {
    if (m.x == void 0) {
      continue;
    }
    for (const b of bins) {
      if (b.x1 <= m.x && b.x2 >= m.x) {
        b.lst.push(m);
        break;
      }
    }
  }
  return bins;
}
function render_multi_svdense(svlst, tk, block) {
  if (!tk.isdense || svlst.length == 0) return 0;
  const tmpbins = render_multi_svdense_2bins(svlst, tk, block);
  const bins = [];
  for (const b of tmpbins) {
    if (b.lst.length == 0) continue;
    const b2 = {};
    for (const k in b) {
      b2[k] = b[k];
    }
    b2.lst = dedup_sv(b.lst);
    bins.push(b2);
  }
  for (const b of bins) {
    const name2group = /* @__PURE__ */ new Map();
    const nonamelst = [];
    for (const i of b.lst) {
      if (i._samplegroup.name) {
        if (!name2group.has(i._samplegroup.name)) {
          name2group.set(i._samplegroup.name, []);
        }
        name2group.get(i._samplegroup.name).push(i);
      } else {
        nonamelst.push(i);
      }
    }
    const lst = [];
    if (nonamelst.length) {
      lst.push({
        items: nonamelst,
        color: svdensitynogroupcolor
      });
    }
    for (const [name, items] of name2group) {
      lst.push({
        name,
        items,
        color: tk.legend_samplegroup ? tk.legend_samplegroup.color(name) : "#aaa"
      });
    }
    lst.sort((i, j) => j.items.length - i.items.length);
    b.groups = lst;
  }
  let maxcount = 0;
  for (const b of bins) {
    for (const g of b.groups) {
      maxcount = Math.max(maxcount, g.items.length);
    }
  }
  let maxheight = 0;
  {
    const radius = 4;
    let mrd = 0;
    const w = Math.pow(radius, 2) * Math.PI;
    if (maxcount <= 3) {
      mrd = w * maxcount * 0.9;
    } else if (maxcount <= 10) {
      mrd = w * 5;
    } else if (maxcount <= 100) {
      mrd = w * 7;
    } else {
      mrd = w * 10;
    }
    const sf_discradius = linear().domain([1, maxcount * 0.5 + 0.1, maxcount * 0.6 + 0.1, maxcount * 0.7 + 0.1, maxcount * 0.8 + 0.1, maxcount]).range([w, w + (mrd - w) * 0.8, w + (mrd - w) * 0.85, w + (mrd - w) * 0.9, w + (mrd - w) * 0.95, mrd]);
    for (const b of bins) {
      if (!b.groups) continue;
      for (const g of b.groups) {
        g.radius = Math.sqrt(sf_discradius(g.items.length) / Math.PI);
      }
      b.offset = Math.sqrt(sf_discradius(b.lst.length) / Math.PI);
      const h = b.groups.reduce((i, j) => i + j.radius * 2, 0);
      maxheight = Math.max(maxheight, b.offset + h);
    }
  }
  for (const b of bins) {
    const g = tk.svdensityg.append("g").attr("transform", "translate(" + b.x + ",0)");
    let y = b.offset;
    for (const grp of b.groups) {
      y += grp.radius;
      g.append("circle").attr("cy", -y).attr("r", grp.radius).attr("fill", grp.color).attr("stroke", "white");
      if (grp.radius >= 8) {
        const s = grp.radius * 1.5;
        const text = grp.items.length.toString();
        const fontsize2 = Math.min(s / (text.length * textlensf), s);
        g.append("text").text(text).attr("y", -y).attr("dominant-baseline", "central").attr("text-anchor", "middle").attr("font-size", fontsize2).attr("font-family", font).attr("fill", "white");
      }
      g.append("circle").attr("cy", -y).attr("r", grp.radius).attr("fill", "white").attr("fill-opacity", 0).attr("stroke", grp.color).attr("stroke-opacity", 0).attr("class", "sja_aa_disckick").on("mouseover", () => {
        tooltip_multi_svdense(grp, tk, block);
      }).on("mouseout", () => {
        tk.tktip.hide();
      }).on("click", () => {
        click_multi_svdense(grp, tk, block);
      });
      y += grp.radius;
    }
    g.append("line").attr("y2", -b.offset).attr("stroke", b.groups[0].color);
  }
  return maxheight;
}
function render_multi_svdense_2bins(svlst, tk, block) {
  if (block.exonsf >= 3) {
    const bp2lst = /* @__PURE__ */ new Map();
    for (const m of svlst) {
      if (m.x == void 0) continue;
      if (!bp2lst.has(m._pos)) {
        bp2lst.set(m._pos, {
          x: m.x,
          lst: []
        });
      }
      bp2lst.get(m._pos).lst.push(m);
    }
    const bins = [];
    for (const b of bp2lst.values()) {
      bins.push(b);
    }
    return bins;
  }
  const binw = 10;
  const tmpbins = [];
  let x = 0;
  while (x < block.width) {
    tmpbins.push({
      x1: x,
      x2: x + binw,
      x: x + binw / 2,
      lst: []
    });
    x += binw;
  }
  x = block.width;
  for (const p of block.subpanels) {
    x += p.leftpad;
    let b = 0;
    while (b < p.width) {
      tmpbins.push({
        x1: x + b,
        x2: x + b + binw,
        lst: []
      });
      b += binw;
    }
    x += p.width;
  }
  for (const sv of svlst) {
    for (const b of tmpbins) {
      if (b.x1 <= sv.x && b.x2 >= sv.x) {
        b.lst.push(sv);
        break;
      }
    }
  }
  return tmpbins;
}
function render_multi_cnvloh(tk, block) {
  {
    const gain = [], loss = [], segmean = [];
    for (const g of tk.samplegroups) {
      for (const s of g.samples) {
        for (const i of s.items) {
          if (i.dt == dtloh) {
            segmean.push(i.segmean);
            continue;
          }
          if (i.dt == dtcnv) {
            if (i.value > 0) gain.push(i.value);
            else loss.push(-i.value);
          }
        }
      }
    }
    const gainmaxvalue = getMax_byiqr(gain, novalue_max_cnvloh);
    const lossmaxvalue = -getMax_byiqr(loss, novalue_max_cnvloh);
    tk.cnvcolor.cnvmax = Math.max(gainmaxvalue, -lossmaxvalue);
    if (segmean.length) {
      tk.cnvcolor.segmeanmax = Math.max(...segmean);
    } else {
      tk.cnvcolor.segmeanmax = novalue_max_cnvloh;
    }
  }
  let groupspace;
  if (tk.isdense) {
    tk.rowspace = 0;
    groupspace = 4;
  } else if (tk.isfull) {
    tk.rowspace = 1;
    groupspace = 10;
  }
  const entirewidth = block.width + block.subpanels.reduce((i, j) => i + j.width + j.leftpad, 0);
  render_multi_cnvloh_stackeachsample(tk, block);
  for (const g of tk.samplegroups) {
    g.height = tk.rowspace * (g.samples.length - 1) + g.samples.reduce((i, j) => j.height + i, 0);
  }
  const grouplabelfontsize = block.labelfontsize - (tk.isfull ? 0 : 1);
  let yoff = groupspace;
  for (const [groupidx, samplegroup] of tk.samplegroups.entries()) {
    let thisgroupypad = 0;
    if (samplegroup.height < grouplabelfontsize) {
      thisgroupypad = (grouplabelfontsize - samplegroup.height) / 2;
    }
    if (samplegroup.name) {
      const color = tk.legend_samplegroup ? tk.legend_samplegroup.color(samplegroup.name) : "#0A7FA6";
      const glabellst = [samplegroup.name + " (" + samplegroup.samples.length];
      if (samplegroup.sampletotalnum)
        glabellst.push(", " + Math.ceil(100 * samplegroup.samples.length / samplegroup.sampletotalnum) + "%");
      if (tk.sampleset) {
        const s = tk.sampleset.find((i) => i.name == samplegroup.name);
        if (s) glabellst.push(", " + Math.ceil(100 * samplegroup.samples.length / s.samples.length) + "%");
      }
      glabellst.push(")");
      tk.cnvleftg.append("text").attr("font-size", grouplabelfontsize).attr("font-family", font).attr("y", yoff + thisgroupypad + samplegroup.height / 2).attr("text-anchor", "end").attr("dominant-baseline", "central").attr("fill", color).attr("x", block.tkleftlabel_xshift).text(glabellst.join("")).each(function() {
        tk.leftLabelMaxwidth = Math.max(tk.leftLabelMaxwidth, this.getBBox().width);
      }).on("mouseover", () => {
        tooltip_samplegroup(samplegroup, tk);
      }).on("mouseout", () => {
        tk.tktip.hide();
      }).on("click", (event2) => {
        tk.tip2.clear();
        click_samplegroup_showmenu(samplegroup, tk, block);
        tk.tip2.showunder(event2.target);
      });
      tk.cnvleftg.append("line").attr("y1", yoff + thisgroupypad).attr("y2", yoff + thisgroupypad + samplegroup.height).attr("stroke", color).attr("shape-rendering", "crispEdges");
      tk.cnvleftg.append("line").attr("y1", yoff + thisgroupypad + samplegroup.height / 2).attr("y2", yoff + thisgroupypad + samplegroup.height / 2).attr("x2", -leftlabelticksize).attr("stroke", color).attr("shape-rendering", "crispEdges");
    }
    let yoff1 = yoff + thisgroupypad;
    samplegroup.y = yoff1;
    for (const sample of samplegroup.samples) {
      if (!samplegroup.name && sample.samplename && sample.height >= minlabfontsize) {
        sample.svglabel = tk.cnvleftg.append("text").text(sample.samplename).attr("text-anchor", "end").attr("dominant-baseline", "central").attr("fill", "black").attr("x", -5).attr("y", yoff1 + sample.height / 2).attr("font-family", font).attr("font-size", Math.min(15, Math.max(minlabfontsize, sample.height + 1))).each(function() {
        }).on("mouseover", () => {
          multi_sample_addhighlight(sample);
        }).on("mouseout", () => {
          multi_sample_removehighlight(sample);
        });
        tk.leftLabelMaxwidth = Math.max(tk.leftLabelMaxwidth, sample.svglabel.node().getBBox().width);
      }
      const g = tk.cnvmidg.append("g").attr("transform", "translate(0," + yoff1 + ")");
      if (tk.isfull) {
        sample.blockbg = g.append("rect").attr("width", entirewidth).attr("height", sample.height).attr("fill", coverbarcolor_active).attr("fill-opacity", 0).on("mouseover", () => {
          multi_sample_addhighlight(sample);
        }).on("mouseout", () => {
          multi_sample_removehighlight(sample);
        });
      }
      if (tk.isfull && sample.sampletype == hardcode_cellline) {
        g.append("rect").attr("x", -5).attr("y", 0).attr("width", 5).attr("height", sample.height).attr("fill", "black").attr("shape-rendering", "crispEdges");
      }
      for (const item of sample.items) {
        if (item.dt != dtcnv && item.dt != dtloh && item.dt != dtitd) continue;
        let color;
        if (item.dt == dtloh) {
          if (item.segmean >= tk.cnvcolor.segmeanmax) {
            color = tk.cnvcolor.loh.str;
          } else {
            color = "rgba(" + tk.cnvcolor.loh.r + "," + tk.cnvcolor.loh.g + "," + tk.cnvcolor.loh.b + "," + (item.segmean / tk.cnvcolor.segmeanmax).toFixed(2) + ")";
          }
        } else if (item.dt == dtcnv) {
          if (item.value > 0) {
            if (item.value >= tk.cnvcolor.cnvmax) {
              color = tk.cnvcolor.gain.str;
            } else {
              color = "rgba(" + tk.cnvcolor.gain.r + "," + tk.cnvcolor.gain.g + "," + tk.cnvcolor.gain.b + "," + (item.value / tk.cnvcolor.cnvmax).toFixed(2) + ")";
            }
          } else {
            if (item.value <= -tk.cnvcolor.cnvmax) {
              color = tk.cnvcolor.loss.str;
            } else {
              color = "rgba(" + tk.cnvcolor.loss.r + "," + tk.cnvcolor.loss.g + "," + tk.cnvcolor.loss.b + "," + (-item.value / tk.cnvcolor.cnvmax).toFixed(2) + ")";
            }
          }
        } else if (item.dt == dtitd) {
          color = mclass[mclassitd].color;
        }
        g.append("rect").attr("x", Math.min(item.x1, item.x2)).attr("y", item.stack_y).attr("width", Math.max(1, Math.abs(item.x1 - item.x2))).attr("height", item.stack_h).attr("shape-rendering", "crispEdges").attr("stroke", "none").attr("class", "sja_aa_skkick").attr("fill", color).on("mouseover", () => {
          tooltip_singleitem({
            item,
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item,
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
      for (const item of sample.items) {
        if (item.dt != dtsv && item.dt != dtfusionrna) continue;
        const otherchr = item.chrA == item._chr ? item.chrB : item.chrA;
        const color = otherchr == item._chr ? intrasvcolor : tk.legend_svchrcolor.colorfunc(otherchr);
        const m_g = g.append("g").attr("transform", "translate(" + item.x + "," + sample.height / 2 + ")");
        const w = sample.crossboxw;
        let coverstart = -w / 2, coverwidth = w;
        const circle = m_g.append("circle").attr("r", Math.min(5, Math.max(minsvradius, 1 + sample.height / 2))).attr("fill", color).attr("fill-opacity", 0).attr("stroke", color);
        if (item.labonleft) {
          m_g.append("text").text(itemname_svfusion(item)).attr("text-anchor", "end").attr("dominant-baseline", "central").attr("font-family", font).attr("font-size", w + 2).attr("fill", color).attr("x", -w / 2 - labelspace);
          coverstart = -w / 2 - labelspace - item.labelwidth;
          coverwidth = w + labelspace + item.labelwidth;
        } else if (item.labonright) {
          m_g.append("text").text(itemname_svfusion(item)).attr("dominant-baseline", "central").attr("font-family", font).attr("font-size", w + 2).attr("fill", color).attr("x", w / 2 + labelspace);
          coverwidth = w + labelspace + item.labelwidth;
        }
        m_g.append("rect").attr("x", coverstart).attr("y", -w / 2).attr("width", coverwidth).attr("height", w).attr("fill", "white").attr("fill-opacity", 0).on("mouseover", () => {
          circle.attr("fill-opacity", 1);
          tooltip_singleitem({
            item,
            sample,
            samplegroup,
            tk
          });
        }).on("mouseout", () => {
          circle.attr("fill-opacity", 0);
          tk.tktip.hide();
          multi_sample_removehighlight(sample);
        }).on("click", () => {
          click_multi_singleitem({
            item,
            sample,
            samplegroup,
            tk,
            block
          });
        });
      }
      if (tk.isfull && tk.data_vcf) {
        for (const m of tk.data_vcf) {
          if (m.dt != dtsnvindel) continue;
          if (m.x == void 0) continue;
          if (!m.sampledata) continue;
          const w = sample.crossboxw;
          const color = multi_snvindelcolor(tk, m, sample);
          for (const ms of m.sampledata) {
            if (ms.sampleobj.name != sample.samplename) continue;
            const m_g = g.append("g").attr("transform", "translate(" + m.x + "," + sample.height / 2 + ")");
            const bgbox = m_g.append("rect").attr("x", -w / 2 - 1).attr("y", -w / 2 - 1).attr("width", w + 2).attr("height", w + 2).attr("fill", color).attr("fill-opacity", 0);
            let bgline1, bgline2, fgline1, fgline2;
            if (vcfvariantisgermline(ms, tk)) {
              bgline1 = m_g.append("line").attr("stroke", "white").attr("stroke-width", 3).attr("y1", -w / 2 - 1).attr("y2", w / 2 + 1);
              bgline2 = m_g.append("line").attr("stroke", "white").attr("stroke-width", 3).attr("x1", -w / 2 - 1).attr("x2", w / 2 + 1);
              fgline1 = m_g.append("line").attr("stroke", color).attr("stroke-width", 1.5).attr("y1", -w / 2 - 1).attr("y2", w / 2 + 1);
              fgline2 = m_g.append("line").attr("stroke", color).attr("stroke-width", 1.5).attr("x1", -w / 2 - 1).attr("x2", w / 2 + 1);
            } else {
              bgline1 = m_g.append("line").attr("stroke", "white").attr("stroke-width", 3).attr("x1", -w / 2).attr("x2", w / 2).attr("y1", -w / 2).attr("y2", w / 2);
              bgline2 = m_g.append("line").attr("stroke", "white").attr("stroke-width", 3).attr("x1", -w / 2).attr("x2", w / 2).attr("y1", w / 2).attr("y2", -w / 2);
              fgline1 = m_g.append("line").attr("stroke", color).attr("stroke-width", 1.5).attr("x1", -w / 2).attr("x2", w / 2).attr("y1", -w / 2).attr("y2", w / 2);
              fgline2 = m_g.append("line").attr("stroke", color).attr("stroke-width", 1.5).attr("x1", -w / 2).attr("x2", w / 2).attr("y1", w / 2).attr("y2", -w / 2);
            }
            let coverstart = -w / 2, coverwidth = w;
            if (ms.sampleobj.labonleft) {
              m_g.append("text").text(m.mname).attr("text-anchor", "end").attr("dominant-baseline", "central").attr("font-family", font).attr("font-size", sample.crossboxw + 2).attr("fill", color).attr("x", -w / 2 - labelspace);
              coverstart = -w / 2 - labelspace - ms.sampleobj.labelwidth;
              coverwidth = w + labelspace + ms.sampleobj.labelwidth;
            } else if (ms.sampleobj.labonright) {
              m_g.append("text").text(m.mname).attr("dominant-baseline", "central").attr("font-family", font).attr("font-size", sample.crossboxw + 2).attr("fill", color).attr("x", w / 2 + labelspace);
              coverwidth = w + labelspace + ms.sampleobj.labelwidth;
            }
            m_g.append("rect").attr("x", coverstart).attr("y", -w / 2).attr("width", coverwidth).attr("height", w).attr("fill", "white").attr("fill-opacity", 0).on("mouseover", () => {
              bgbox.attr("fill-opacity", 1);
              bgline1.attr("stroke-opacity", 0);
              bgline2.attr("stroke-opacity", 0);
              fgline1.attr("stroke", "white");
              fgline2.attr("stroke", "white");
              tooltip_singleitem({
                item: m,
                m_sample: ms,
                sample,
                samplegroup,
                tk,
                block
              });
            }).on("mouseout", () => {
              tk.tktip.hide();
              bgbox.attr("fill-opacity", 0);
              bgline1.attr("stroke-opacity", 1);
              bgline2.attr("stroke-opacity", 1);
              fgline1.attr("stroke", color);
              fgline2.attr("stroke", color);
              multi_sample_removehighlight(sample);
            }).on("click", () => {
              click_multi_singleitem({
                item: m,
                m_sample: ms,
                sample,
                samplegroup,
                tk,
                block
              });
            });
          }
        }
      }
      yoff1 += sample.height + tk.rowspace;
    }
    yoff += samplegroup.height + thisgroupypad * 2 + groupspace;
  }
  if (!tk.nocnvlohsv) {
    if (tk.cnvcolor.cnvmax == novalue_max_cnvloh) {
      tk.cnvcolor.cnvlegend.svg.style("display", "none");
      tk.cnvcolor.cnvlegend.nodatadiv.style("display", "block");
    } else {
      tk.cnvcolor.cnvlegend.svg.style("display", "block");
      tk.cnvcolor.cnvlegend.nodatadiv.style("display", "none");
      draw_colorscale_cnv(tk);
    }
    if (tk.cnvcolor.segmeanmax == novalue_max_cnvloh) {
      if (tk.cnvcolor.lohlegend) {
        tk.cnvcolor.lohlegend.svg.style("display", "none");
        tk.cnvcolor.lohlegend.nodatadiv.style("display", "block");
      }
    } else {
      tk.cnvcolor.lohlegend.svg.style("display", "block");
      tk.cnvcolor.lohlegend.nodatadiv.style("display", "none");
      draw_colorscale_loh(tk);
    }
  }
  return yoff;
}
function multi_snvindelcolor(tk, m, sample) {
  return mclass[m.class].color;
}
function multi_sample_addhighlight(sample) {
  if (!sample) return;
  if (sample.svglabel) sample.svglabel.attr("fill", coverbarcolor_active);
  if (sample.blockbg) sample.blockbg.attr("fill-opacity", 0.1);
  if (sample.columnbars) {
    for (const b of sample.columnbars) {
      b.attr("fill", coverbarcolor_active);
    }
  }
}
function multi_sample_removehighlight(sample) {
  if (!sample) return;
  if (sample.svglabel) sample.svglabel.attr("fill", coverbarcolor_silent);
  if (sample.blockbg) sample.blockbg.attr("fill-opacity", 0);
  if (sample.columnbars) {
    for (const b of sample.columnbars) {
      b.attr("fill", coverbarcolor_silent);
    }
  }
}
function render_multi_cnvloh_stackeachsample(tk, block) {
  if (!tk.samplegroups || tk.samplegroups.length == 0) return;
  if (tk.isdense) {
    for (const g of tk.samplegroups) {
      for (const s of g.samples) {
        s.height = 1;
        for (const i of s.items) {
          if (i.dt == dtcnv || i.dt == dtloh || i.dt == dtitd) {
            i.stack_y = 0;
            i.stack_h = 1;
          }
        }
      }
    }
    return;
  }
  for (const g of tk.samplegroups) {
    for (const s of g.samples) {
      for (const i of s.items) {
        if (i.dt == dtsv || i.dt == dtfusionrna) {
          delete i.labonleft;
          delete i.labonright;
        }
      }
    }
  }
  if (tk.data_vcf) {
    for (const m of tk.data_vcf) {
      if (m.sampledata) {
        for (const s of m.sampledata) {
          if (s.sampleobj) {
            delete s.sampleobj.labonleft;
            delete s.sampleobj.labonright;
          }
        }
      }
    }
  }
  const blockwidth = block.width + block.subpanels.reduce((i, j) => i + j.leftpad + j.width, 0);
  for (const g of tk.samplegroups) {
    for (const s of g.samples) {
      const items = [];
      for (const i of s.items) {
        if (i.dt == dtcnv || i.dt == dtloh || i.dt == dtitd) {
          if (i.x1 != void 0 && i.x2 != void 0) {
            i._boxstart = Math.min(i.x1, i.x2);
            i._boxwidth = Math.abs(i.x2 - i.x1);
            items.push(i);
          }
        }
      }
      dostack(s, items);
      s.crossboxw = Math.min(8, s.height);
      const pointitems = [];
      for (const i of s.items) {
        if (i.dt == dtfusionrna) {
          if (i.x == void 0) continue;
          const item = {
            dt: i.dt,
            x: i.x,
            obj: i
          };
          if (tk.multihidelabel_fusion) {
          } else {
            item.name = itemname_svfusion(i);
          }
          pointitems.push(item);
        } else if (i.dt == dtsv) {
          if (i.x == void 0) continue;
          const item = {
            dt: i.dt,
            x: i.x,
            obj: i
          };
          if (tk.multihidelabel_sv) {
          } else {
            item.name = itemname_svfusion(i);
          }
          pointitems.push(item);
        }
      }
      if (tk.data_vcf) {
        for (const m of tk.data_vcf) {
          if (m.dt != dtsnvindel || m.x == void 0 || !m.sampledata) continue;
          const m_sample = m.sampledata.find((i) => i.sampleobj.name == s.samplename);
          if (m_sample) {
            const item = {
              dt: m.dt,
              x: m.x,
              obj: m_sample.sampleobj
            };
            if (tk.multihidelabel_vcf) {
            } else {
              item.name = m.mname;
            }
            pointitems.push(item);
          }
        }
      }
      if (pointitems.length > 0) {
        pointitems.sort((i, j) => i.x - j.x);
        for (let pidx = 0; pidx < pointitems.length; pidx++) {
          const pi = pointitems[pidx];
          if (!pi.name) {
            continue;
          }
          let labw;
          tk.g.append("text").text(pi.name).attr("font-size", s.crossboxw + 2).attr("font-family", font).each(function() {
            labw = this.getBBox().width;
          }).remove();
          labw += s.crossboxw / 2 + labelspace;
          let nleft = false, nright = false;
          if (labw > pi.x) {
            nleft = true;
          } else if (labw > blockwidth - pi.x) {
            nright = true;
          }
          for (const i of s.items) {
            if (nleft && nright) break;
            if (i.dt == dtcnv || i.dt == dtloh || i.dt == dtitd) {
              if (i.x1 == void 0 || i.x2 == void 0) continue;
              const x1 = Math.min(i.x1, i.x2);
              const x2 = Math.max(i.x1, i.x2);
              if (x1 < pi.x) {
                if (x2 < pi.x) {
                  if (labw > pi.x - x2) {
                    nleft = true;
                  }
                } else {
                  nleft = true;
                  nright = true;
                }
              } else {
                if (labw > x1 - pi.x) {
                  nright = true;
                }
              }
            }
          }
          if (nleft && nright) {
            continue;
          }
          if (!nleft) {
            for (let pidx2 = pidx - 1; pidx2 >= 0; pidx2--) {
              const pi0 = pointitems[pidx2];
              if (pi0.x == pi.x) {
                if (pi0.obj.labonleft) {
                  nleft = true;
                } else if (pi0.obj.labonright) {
                  nright = true;
                } else {
                }
              } else {
                if (labw > pi.x - pi0.x - (pi0.obj.labonright ? pi0.obj.labelwidth : 0)) {
                  nleft = true;
                  break;
                } else {
                  break;
                }
              }
            }
          }
          if (nleft && nright) continue;
          if (!nright) {
            for (let pidx2 = pidx + 1; pidx2 < pointitems.length; pidx2++) {
              const pi2 = pointitems[pidx2];
              if (pi2.x == pi.x) {
              } else {
                if (labw > pi2.x - pi.x) {
                  nright = true;
                  break;
                } else {
                  break;
                }
              }
            }
          }
          if (nleft && nright) continue;
          if (nleft) {
            if (!nright) {
              pi.obj.labonright = true;
            }
          } else {
            if (nright) {
              pi.obj.labonleft = true;
            } else {
              pi.obj.labonright = true;
            }
          }
          if (pi.obj.labonleft || pi.obj.labonright) {
            pi.obj.labelwidth = labw;
          }
        }
      }
    }
  }
}
function itemname_svfusion(i) {
  if (i.cytogeneticname) return i.cytogeneticname;
  return (i.geneA || i.chrA) + " > " + (i.geneB || i.chrB);
}
function dostack(sample, items) {
  if (items.length == 0) {
    sample.height = 8;
    return;
  }
  items.sort((i, j) => i._boxstart - j._boxstart);
  const stacks = [];
  for (const m of items) {
    for (let i = 0; i < stacks.length; i++) {
      if (stacks[i] < m._boxstart) {
        m._stacki = i;
        stacks[i] = m._boxstart + m._boxwidth;
        break;
      }
    }
    if (m._stacki == void 0) {
      m._stacki = stacks.length;
      stacks.push(m._boxstart + m._boxwidth);
    }
  }
  let stackheight = stackheightscale(stacks.length);
  if (stackheight < 1) {
    stackheight = 1;
  }
  for (const i of items) {
    i.stack_y = i._stacki * stackheight;
    i.stack_h = stackheight;
    delete i._stacki;
    delete i._boxstart;
    delete i._boxwidth;
  }
  sample.height = stackheight * stacks.length;
}
function multi_expressionstatus_ase_outlier(tk) {
  if (!tk._data) return;
  if (!tk.gecfg) return;
  if (tk.gecfg.no_ase) return;
  for (const g of tk._data) {
    if (!g.samples) continue;
    for (const s of g.samples) {
      if (!s.expressionrank) continue;
      for (const gene in s.expressionrank) {
        const v = s.expressionrank[gene];
        measure(v, tk.gecfg);
      }
    }
  }
}
function draw_colorscale_cnv(tk) {
  tk.cnvcolor.cnvlegend.row.style("display", "table-row");
  axisstyle({
    axis: tk.cnvcolor.cnvlegend.axisg.call(
      axisTop().scale(
        linear().domain([-tk.cnvcolor.cnvmax, 0, tk.cnvcolor.cnvmax]).range([0, tk.cnvcolor.cnvlegend.barw, tk.cnvcolor.cnvlegend.barw * 2])
      ).tickValues([-tk.cnvcolor.cnvmax, 0, tk.cnvcolor.cnvmax]).tickSize(tk.cnvcolor.cnvlegend.axistickh)
    )
  });
}
function draw_colorscale_loh(tk) {
  if (!tk.cnvcolor.lohlegend) return;
  tk.cnvcolor.lohlegend.row.style("display", "table-row");
  axisstyle({
    axis: tk.cnvcolor.lohlegend.axisg.call(
      axisTop().scale(linear().domain([0, tk.cnvcolor.segmeanmax]).range([0, tk.cnvcolor.lohlegend.barw])).tickValues([0, tk.cnvcolor.segmeanmax]).tickSize(tk.cnvcolor.lohlegend.axistickh)
    )
  });
}
async function focus_singlesample(p) {
  const { m, sample, samplegroup, tk, block } = p;
  let holder;
  if (p.holder) {
    holder = p.holder;
  } else {
    const pane = newpane({ x: 100, y: 100 });
    holder = pane.body;
  }
  const assaytkbuttondiv = holder.append("div");
  const arg = {
    style: {
      margin: "0px"
    },
    // this is to hide green button in sub block
    //hide_mdsHandleHolder:1,
    tklst: [],
    holder,
    subpanels: []
  };
  first_genetrack_tolist(block.genome, arg.tklst);
  if (tk.iscustom) {
    if (tk.checkexpressionrank) {
      const et = {
        type: tkt2.mdsexpressionrank,
        name: sample.samplename + " expression rank",
        sample: sample.samplename,
        iscustom: 1
      };
      for (const k in tk.checkexpressionrank) {
        et[k] = tk.checkexpressionrank[k];
      }
      arg.tklst.push(et);
    }
    if (tk.sample2assaytrack && tk.sample2assaytrack[sample.samplename]) {
      for (const t of tk.sample2assaytrack[sample.samplename]) {
        arg.tklst.push(t);
      }
    }
  } else if (tk.mds && tk.mds.queries[tk.querykey].checkexpressionrank) {
    if (samplegroup) {
      const et = {
        type: tkt2.mdsexpressionrank,
        name: sample.samplename + " expression rank",
        dslabel: tk.mds.label,
        querykey: tk.mds.queries[tk.querykey].checkexpressionrank.querykey,
        sample: sample.samplename,
        attributes: samplegroup.attributes
      };
      arg.tklst.push(et);
    } else {
    }
  }
  const t2 = {
    bplengthUpperLimit: 0,
    // sample view to show all cnvs by default, not just focal
    valueCutoff: tk.valueCutoff,
    lohLengthUpperLimit: tk.lohLengthUpperLimit,
    segmeanValueCutoff: tk.segmeanValueCutoff,
    singlesample: {
      name: sample.samplename
    }
  };
  if (tk.iscustom) {
    t2.type = tkt2.mdssvcnv;
    t2.file = tk.file;
    t2.url = tk.url;
    t2.indexURL = tk.indexURL;
    t2.iscustom = true;
    t2.legend_vorigin = tk.legend_vorigin;
  } else {
    t2.mds = tk.mds;
    t2.querykey = tk.querykey;
    for (const k in tk.mds.queries[tk.querykey]) {
      if (k == "bplengthUpperLimit" || k == "valueCutoff") {
        continue;
      }
      t2[k] = tk.mds.queries[tk.querykey][k];
    }
  }
  if (tk.iscustom && tk.checkvcf) {
    t2.checkvcf = tk.checkvcf;
  }
  arg.tklst.push(t2);
  if (m) {
    if (m.dt == dtcnv || m.dt == dtloh) {
      const span = Math.ceil((m.stop - m.start) / 2);
      arg.chr = m.chr;
      arg.start = Math.max(0, m.start - span);
      arg.stop = Math.min(block.genome.chrlookup[m.chr.toUpperCase()].len, m.stop + span);
    } else if (m.dt == dtsv || m.dt == dtfusionrna) {
      if (m.chrA == m.chrB) {
        const span = Math.ceil(Math.abs(m.posA - m.posB) / 4);
        arg.chr = m.chrA;
        arg.start = Math.max(0, Math.min(m.posA, m.posB) - span);
        arg.stop = Math.min(block.genome.chrlookup[m.chrA.toUpperCase()].len, Math.max(m.posA, m.posB) + span);
      } else {
        const span = 1e4;
        arg.chr = m.chrA;
        arg.start = Math.max(0, m.posA - span);
        arg.stop = Math.min(block.genome.chrlookup[m.chrA.toUpperCase()].len, m.posA + span);
        arg.subpanels.push({
          chr: m.chrB,
          start: Math.max(0, m.posB - span),
          stop: Math.min(block.genome.chrlookup[m.chrB.toUpperCase()].len, m.posB + span),
          width: 600,
          leftpad: 10,
          leftborder: "rgba(50,50,50,.1)"
        });
      }
    }
  }
  if (!arg.chr) {
    const r = block.tkarg_maygm(tk)[0];
    if (m && m.dt == dtsnvindel) {
      const span = 1e4;
      if (span < r.stop - r.start) {
        arg.chr = m.chr;
        arg.start = Math.max(0, m.pos - span);
        arg.stop = Math.min(block.genome.chrlookup[m.chr.toUpperCase()].len, m.pos + span);
      }
    }
    if (!arg.chr) {
      arg.chr = r.chr;
      arg.start = r.start;
      arg.stop = r.stop;
    }
  }
  let assaytklst;
  if (!tk.iscustom) {
    const data = await dofetch2("mdssvcnv", {
      method: "POST",
      body: JSON.stringify({
        genome: block.genome.name,
        dslabel: tk.mds.label,
        querykey: tk.querykey,
        gettrack4singlesample: sample.samplename
      })
    });
    if (data.error) throw data.error;
    if (data.tracks) {
      assaytklst = data.tracks;
      for (const t of data.tracks) {
        arg.tklst.push(JSON.parse(JSON.stringify(t)));
      }
    }
  }
  const bb = block.newblock(arg);
  if (m) {
    if (m.dt == dtcnv || m.dt == dtloh) {
      bb.addhlregion(m.chr, m.start, m.stop, cnvhighlightcolor);
    }
  }
  if (assaytklst) {
    assaytkbuttondiv.style("display", "inline-block").style("margin", "0px 10px 20px 10px").append("div").style("margin-bottom", "3px").text("Show/hide available assay tracks for " + sample.samplename).style("font-size", ".7em").style("opacity", 0.5);
    const d = assaytkbuttondiv.append("div").style("border", "solid 1px #ccc").style("border-radius", "7px");
    for (const t of assaytklst) {
      const label = d.append("div").style("display", "inline-block").style("white-space", "nowrap").style("margin", "10px").style("font-size", ".8em").append("label");
      label.append("input").attr("type", "checkbox").style("margin-right", "3px").property("checked", !t.hidden).on("change", (event2) => {
        if (event2.target.checked) {
          bb.turnOnTrack(t);
        } else {
          bb.turnOffTrack(t);
        }
      });
      label.append("span").text(t.name);
    }
  }
}
function prep_samplegroups(tk, block) {
  if (!tk._data) {
    return [[], []];
  }
  const svlst4dense = [];
  let plotgroups = [];
  for (const samplegroup of tk._data) {
    const g2 = {};
    for (const k in samplegroup) g2[k] = samplegroup[k];
    g2.samples = [];
    for (const sample of samplegroup.samples) {
      const s2 = {};
      for (const k in sample) s2[k] = sample[k];
      s2.items = [];
      for (const item of sample.items) {
        if (item.dt == dtsv || item.dt == dtfusionrna) {
          map_sv_2(item, block);
          if (item.x == void 0) {
            console.log("unmappable sv: " + item._chr + " " + item._pos);
            continue;
          }
          if (item.chrA != item._chr) {
            tk.legend_svchrcolor.interchrs.add(item.chrA);
            tk.legend_svchrcolor.colorfunc(item.chrA);
          }
          if (item.chrB != item._chr) {
            tk.legend_svchrcolor.interchrs.add(item.chrB);
            tk.legend_svchrcolor.colorfunc(item.chrB);
          }
          if (tk.isdense) {
            const i = {
              _samplegroup: samplegroup,
              _sample: sample
            };
            for (const k in item) {
              i[k] = item[k];
            }
            svlst4dense.push(i);
            continue;
          }
          s2.items.push(item);
          continue;
        }
        map_cnv(item, tk, block);
        if (item.x1 == void 0 || item.x2 == void 0) {
          console.log("unmappable stack item: ", item);
          continue;
        }
        s2.items.push(item);
      }
      if (s2.items.length == 0) {
        if (tk.isfull && tk.data_vcf) {
          let samplehasvcf = false;
          for (const m of tk.data_vcf) {
            if (samplehasvcf) break;
            if (m.x == void 0) continue;
            if (m.dt == dtsnvindel) {
              if (!m.sampledata) continue;
              for (const s of m.sampledata) {
                if (s.sampleobj.name == sample.samplename) {
                  samplehasvcf = true;
                  break;
                }
              }
              continue;
            }
          }
          if (!samplehasvcf) {
            if (if_getallsamples(tk)) {
            } else {
              continue;
            }
          }
        } else {
          if (if_getallsamples(tk)) {
          } else {
            continue;
          }
        }
      }
      g2.samples.push(s2);
    }
    if (g2.samples.length == 0) continue;
    plotgroups.push(g2);
  }
  if (tk.groupsamplebyattr) {
    const sortgroupby = tk.groupsamplebyattr.sortgroupby;
    if (sortgroupby && sortgroupby.key && sortgroupby.order) {
      const lst = [];
      for (const value of sortgroupby.order) {
        for (const g of plotgroups) {
          if (!g.attributes) continue;
          for (const at of g.attributes) {
            if (at.k == sortgroupby.key && at.kvalue == value) {
              g._sorted = 1;
              lst.push(g);
              break;
            }
          }
        }
      }
      for (const g of plotgroups) {
        if (!g._sorted) lst.push(g);
      }
      for (const g of lst) delete g._sorted;
      plotgroups = lst;
    }
  }
  if (tk.sampleset) {
    const sortOrder = tk.sampleset.map((i) => i.name);
    plotgroups.sort((a, b) => {
      if (sortOrder.indexOf(a.name) > sortOrder.indexOf(b.name)) return 1;
      else return -1;
    });
    for (const sampleset of tk.sampleset) {
      const plotgroup = plotgroups.find((pg) => pg.name == sampleset.name);
      if (!plotgroup || !plotgroup.samples) continue;
      const foundsamples = [];
      for (const name of sampleset.samples) {
        const s = plotgroup.samples.find((j) => j.samplename == name);
        if (s) {
          foundsamples.push(s);
        }
      }
      plotgroup.samples = foundsamples;
    }
  }
  return [plotgroups, svlst4dense];
}
function if_getallsamples(tk) {
  if (!tk.getallsamples) return false;
  if (tk.iscustom) return true;
  if (tk.mds && tk.mds.allow_getallsamples) return true;
  return false;
}
function copy_attributes(from, to) {
  for (const k in from) {
    to[k] = from[k];
  }
  if (from.attributes) {
    to.attributes = {};
    for (const m in from.attributes) {
      to.attributes[m] = {};
      for (const n in from.attributes[m]) {
        to.attributes[m][n] = from.attributes[m][n];
      }
    }
  }
}
function makeTk(tk, block) {
  if (tk.mds) {
    if (tk.mds.mutationAttribute) {
      tk.mutationAttribute = {};
      copy_attributes(tk.mds.mutationAttribute, tk.mutationAttribute);
    }
    if (tk.mds.sampleAttribute) {
      tk.sampleAttribute = {};
      copy_attributes(tk.mds.sampleAttribute, tk.sampleAttribute);
    }
    if (tk.mds.locusAttribute) {
      tk.locusAttribute = {};
      copy_attributes(tk.mds.locusAttribute, tk.locusAttribute);
    }
    if (tk.mds.alleleAttribute) {
      tk.alleleAttribute = {};
      copy_attributes(tk.mds.alleleAttribute, tk.alleleAttribute);
    }
    tk.nocnvlohsv = true;
    tk.isdense = true;
    tk.isfull = false;
    if (tk.mds.queries) {
      for (const k in tk.mds.queries) {
        const t = tk.mds.queries[k];
        if (t.type == tkt.mdssvcnv) {
          delete tk.nocnvlohsv;
          if (t.isfull) {
            tk.isfull = true;
            tk.isdense = false;
          }
        }
      }
    }
  } else if (tk.iscustom) {
    if (!tk.file && !tk.url) {
      tk.nocnvlohsv = true;
    }
  }
  apply_customization_oninit(tk, block);
  if (tk.singlesample) {
    tk.waterfall = {
      inuse: false,
      axisheight: 100,
      bottompad: 10,
      axisgg: tk.gleft.append("g")
    };
    if (tk.singlesample.waterfall) {
      tk.waterfall.inuse = tk.singlesample.waterfall.inuse;
    }
    tk.waterfall.axisg = tk.waterfall.axisgg.append("g");
    tk.waterfall.lab1 = tk.waterfall.axisgg.append("text").attr("font-size", 13).attr("text-anchor", "end").attr("x", -10);
    tk.waterfall.lab2 = tk.waterfall.axisgg.append("text").attr("font-size", 13).attr("text-anchor", "end").attr("x", -10);
    tk.waterfall.lab3 = tk.waterfall.axisgg.append("text").attr("font-size", 13).attr("text-anchor", "end").attr("x", -10);
  } else {
    tk.samplematrices = [];
    if (tk.multihidelabel_vcf == void 0) {
      tk.multihidelabel_vcf = true;
    }
    if (tk.multihidelabel_fusion == void 0) {
      tk.multihidelabel_fusion = true;
    }
    if (tk.multihidelabel_sv == void 0) {
      tk.multihidelabel_sv = true;
    }
  }
  if (!tk.singlesample && !tk.isdense && !tk.isfull) {
    if (tk.iscustom) {
      tk.isdense = false;
      tk.isfull = true;
    } else {
      tk.isdense = true;
      tk.isfull = false;
      if (tk.showfullmode) {
        tk.isdense = false;
        tk.isfull = true;
      }
    }
  }
  tk.tip2 = new Menu({ padding: "0px" });
  if (tk.singlesample) {
    if (!tk.midpad) tk.midpad = 3;
    if (!tk.stem1) {
      tk.stem1 = 10;
      tk.stem2 = 0;
      tk.stem3 = 5;
    }
    if (!tk.legheight) tk.legheight = 40;
    if (!tk.discradius) tk.discradius = 8;
    if (!tk.valueCutoff) tk.valueCutoff = 0.2;
    if (!Number.isInteger(tk.bplengthUpperLimit)) tk.bplengthUpperLimit = 2e6;
    if (!Number.isInteger(tk.lohLengthUpperLimit)) tk.lohLengthUpperLimit = 2e6;
    if (!tk.segmeanValueCutoff) tk.segmeanValueCutoff = 0.1;
    if (tk.fixname) {
      tk.name = tk.fixname;
      tk.tklabel.text(tk.name);
      delete tk.fixname;
    } else {
      tk.tklabel.text((tk.name ? tk.name + ", " : "") + tk.singlesample.name);
    }
    tk.leftLabelMaxwidth = tk.tklabel.node().getBBox().width;
    block.setllabel();
    tk.svvcf_g = tk.glider.append("g");
    tk.cnv_g = tk.glider.append("g");
  } else {
    if (tk.mds && tk.mds.version && tk.mds.version.label) {
      tk.versionlabel = block.maketklefthandle(tk, block.labelfontsize).text(tk.mds.version.label);
      if (tk.mds.version.link) {
        tk.versionlabel.on("click", () => {
          window.open(tk.mds.version.link);
        });
      }
    }
    tk.cnvleftg = tk.gleft.append("g");
    tk.vcfdensityg = tk.glider.append("g");
    tk.vcfdensitylabelg = tk.gleft.append("g");
    tk.svdensityg = tk.glider.append("g");
    tk.svdensitylabelg = tk.gleft.append("g");
    tk.cnvmidg = tk.glider.append("g");
    tk.cnvrightg = tk.gright.append("g");
  }
  tk.cnvcolor = {};
  {
    const t = rgb(tk.gaincolor);
    tk.cnvcolor.gain = {
      str: tk.gaincolor,
      r: t.r,
      g: t.g,
      b: t.b
    };
    delete tk.gaincolor;
  }
  {
    const t = rgb(tk.losscolor);
    tk.cnvcolor.loss = {
      str: tk.losscolor,
      r: t.r,
      g: t.g,
      b: t.b
    };
    delete tk.losscolor;
  }
  {
    const t = rgb(tk.lohcolor);
    tk.cnvcolor.loh = {
      str: tk.lohcolor,
      r: t.r,
      g: t.g,
      b: t.b
    };
    delete tk.lohcolor;
  }
  if (tk.iscustom) {
    if (tk.valueCutoff == void 0) tk.valueCutoff = 0.2;
    if (tk.bplengthUpperLimit == void 0) tk.bplengthUpperLimit = 2e6;
    if (tk.segmeanValueCutoff == void 0) tk.segmeanValueCutoff = 0.1;
    if (tk.lohLengthUpperLimit == void 0) tk.lohLengthUpperLimit = 2e6;
  }
  tk.config_handle = block.maketkconfighandle(tk).on("click", () => {
    configPanel(tk, block);
  });
  makeTk_legend(block, tk);
  let hasexpression = false;
  if (tk.iscustom) {
    if (tk.checkexpressionrank) {
      hasexpression = true;
      if (!tk.gecfg) tk.gecfg = {};
      tk.gecfg.datatype = tk.checkexpressionrank.datatype;
    }
  } else {
    if (tk.mds.queries[tk.querykey].checkexpressionrank) {
      hasexpression = true;
      const cp = tk.mds.queries[tk.mds.queries[tk.querykey].checkexpressionrank.querykey];
      if (tk.gecfg && tk.gecfg.fixed_pend) {
        cp.fixed_pend = tk.gecfg.fixed_pend;
      }
      tk.gecfg = cp;
    }
  }
  if (hasexpression) {
    if (!tk.gecfg) tk.gecfg = {};
    if (!tk.gecfg.fixed) {
      tk.gecfg.fixed = [];
    }
    if (!tk.gecfg.no_ase) {
      init_config(tk.gecfg);
    }
  }
}
function apply_customization_oninit(tk, block) {
  const c = tk.iscustom ? tk : tk.customization;
  if (!c) return;
  if (c.singlesample) {
    tk.singlesample = c.singlesample;
  } else if (c.sampleset) {
    tk.sampleset = c.sampleset;
  }
  tk.hide_cnvgain = c.hide_cnvgain;
  tk.hide_cnvloss = c.hide_cnvloss;
  if (c.isfull) {
    tk.isdense = false;
    tk.isfull = true;
  } else if (c.isdense) {
    tk.isdense = true;
    tk.isfull = false;
  }
  if (c.sampleAttribute) {
    if (!tk.sampleAttribute) tk.sampleAttribute = {};
    if (!tk.sampleAttribute.attributes) tk.sampleAttribute.attributes = {};
    for (const k in c.sampleAttribute) {
      const cust = c.sampleAttribute[k];
      if (!tk.sampleAttribute.attributes[k]) {
        tk.sampleAttribute.attributes[k] = {
          label: k
        };
      }
      const attr = tk.sampleAttribute.attributes[k];
      if (!attr.hiddenvalues) attr.hiddenvalues = /* @__PURE__ */ new Set();
      if (cust.hiddenvalues) {
        for (const v of cust.hiddenvalues) attr.hiddenvalues.add(v);
      }
    }
  }
  tk.legend_mclass = {
    hiddenvalues: /* @__PURE__ */ new Set()
  };
  if (c.vcf) {
    if (c.vcf.hiddenclass) {
      for (const m of c.vcf.hiddenclass) tk.legend_mclass.hiddenvalues.add(m);
    }
  }
  if (c.cnv) {
    if (c.cnv.hidden) tk.legend_mclass.hiddenvalues.add(dtcnv);
    if (Number.isInteger(c.cnv.upperlengthlimit)) tk.bplengthUpperLimit = c.cnv.upperlengthlimit;
  }
  if (c.loh) {
    if (c.loh.hidden) tk.legend_mclass.hiddenvalues.add(dtloh);
    if (Number.isInteger(c.loh.upperlengthlimit)) tk.lohLengthUpperLimit = c.loh.upperlengthlimit;
  }
  if (c.fusion) {
    if (c.fusion.hidden) tk.legend_mclass.hiddenvalues.add(dtfusionrna);
  }
  if (c.sv) {
    if (c.sv.hidden) tk.legend_mclass.hiddenvalues.add(dtsv);
  }
  if (c.itd) {
    if (c.itd.hidden) tk.legend_mclass.hiddenvalues.add(dtitd);
  }
  if (c.fixedgeneexpression) {
    if (!tk.gecfg) tk.gecfg = {};
    tk.gecfg.fixed_pend = c.fixedgeneexpression;
  }
}
function multi_changemode(tk, block) {
  tk.tkconfigtip.hide();
  if (tk.mode_radio_1.property("checked")) {
    tk.isdense = true;
    tk.isfull = false;
  } else if (tk.mode_radio_2.property("checked")) {
    tk.isdense = false;
    tk.isfull = true;
  }
  if (!tk._data) {
    return;
  }
  render_samplegroups(tk, block);
  block.block_setheight();
  block.setllabel();
}
function configPanel(tk, block) {
  block.showtkconfigtip(tk);
  may_show_samplematrix_button(tk, block);
  may_allow_modeswitch(tk, block);
  may_allow_samplesearch(tk, block);
  makeoption_sampleset(tk, block);
  may_allow_showhidelabel_multi(tk, block);
  may_allow_togglewaterfall_single(tk, block);
  configPanel_cnvloh(tk, block);
}
function makeoption_sampleset(tk, block) {
  if (tk.singlesample) return;
  const row = tk.tkconfigtip.d.append("div").style("margin-bottom", "25px");
  if (tk.sampleset) {
    row.append("span").style("opacity", 0.5).style("padding-right", "10px").text("Restricted to " + tk.sampleset.reduce((i, j) => i + j.samples.length, 0) + " samples");
    row.append("button").text("Edit").on("click", () => {
      showinput_sampleset(tk, block);
    });
    row.append("button").text("Remove").on("click", () => {
      tk.tkconfigtip.hide();
      delete tk.sampleset;
      loadTk(tk, block);
    });
    return;
  }
  row.append("button").text("Use a sample list").on("click", () => {
    showinput_sampleset(tk, block);
  });
  if (tk.iscustom || tk.mds && tk.mds.allow_getallsamples) {
    row.append("button").style("margin-left", "10px").text(tk.getallsamples ? "Only show samples with variants" : "Show all samples").on("click", () => {
      tk.getallsamples = !tk.getallsamples;
      tk.tkconfigtip.hide();
      loadTk(tk, block);
    });
  }
}
function showinput_sampleset(tk, block) {
  tk.tkconfigtip.clear();
  const d = tk.tkconfigtip.d.append("div");
  const ta = d.append("textarea").attr("placeholder", "One sample per row. Each row has sample and optional group name, joined by space or tab.");
  if (tk.sampleset) {
    const lst = [];
    for (const l of tk.sampleset) {
      for (const s of l.samples) {
        lst.push(s + " " + l.name);
      }
    }
    ta.property("value", lst.join("\n")).style("width", "250px").style("height", "200px");
  } else {
    ta.style("width", "200px").style("height", "100px");
  }
  d.append("button").text("Submit").style("display", "block").on("click", () => {
    const lst = ta.property("value").trim().split("\n");
    if (lst.length == 0) return;
    const g2l = /* @__PURE__ */ new Map();
    const samplesnogrp = [];
    for (const line of lst) {
      const [sample, group] = line.split(/[\s\t]/);
      if (!sample) continue;
      if (!group) {
        samplesnogrp.push(sample);
      } else {
        if (!g2l.has(group)) g2l.set(group, []);
        g2l.get(group).push(sample);
      }
    }
    tk.sampleset = [];
    for (const [name, samples] of g2l) {
      tk.sampleset.push({ name, samples });
    }
    if (samplesnogrp.length) {
      const g = { samples: samplesnogrp };
      if (g2l.size) {
        g.name = "Unnamed group";
      }
      tk.sampleset.push(g);
    }
    tk.tkconfigtip.hide();
    loadTk(tk, block);
  });
}
function may_allow_togglewaterfall_single(tk, block) {
  if (!tk.singlesample) return;
  const row = tk.tkconfigtip.d.append("div").style("margin-bottom", "15px");
  if (!tk.data_vcf || tk.data_vcf.length < 2) {
    row.style("opacity", 0.5).text("No waterfall plot: not enough SNV/indels");
    return;
  }
  const id = Math.random();
  row.append("input").attr("type", "checkbox").attr("id", id).property("checked", tk.waterfall.inuse).on("change", (event2) => {
    tk.waterfall.inuse = event2.target.checked;
    render_singlesample(tk, block);
    block.block_setheight();
  });
  row.append("label").attr("for", id).html("&nbsp;use Waterfall plot for SNV/indels");
}
function configPanel_cnvloh(tk, block) {
  if (tk.nocnvlohsv) return;
  const holder = tk.tkconfigtip.d;
  {
    const row = holder.append("div").style("margin-bottom", "15px");
    row.append("span").html("CNV log2(ratio) cutoff&nbsp;");
    row.append("input").property("value", tk.valueCutoff || 0).attr("type", "number").style("width", "50px").on("keyup", (event2) => {
      if (event2.code != "Enter" && event2.code != "NumpadEnter") return;
      let v = Number.parseFloat(event2.target.value);
      if (!v || v < 0) {
        v = 0;
      }
      if (v == 0) {
        if (tk.valueCutoff) {
          tk.valueCutoff = 0;
          loadTk(tk, block);
        } else {
        }
        return;
      }
      if (tk.valueCutoff) {
        if (tk.valueCutoff == v) {
        } else {
          tk.valueCutoff = v;
          loadTk(tk, block);
        }
      } else {
        tk.valueCutoff = v;
        loadTk(tk, block);
      }
    });
    row.append("div").style("font-size", ".7em").style("color", "#858585").html(
      "Only show CNV with absolute log2(ratio) no less than cutoff.<br>Set to 0 to show all. Press ENTER to update."
    );
  }
  {
    const row = holder.append("div").style("margin-bottom", "15px");
    row.append("span").html("CNV segment size limit&nbsp;");
    row.append("input").property("value", tk.bplengthUpperLimit || 0).attr("type", "number").style("width", "80px").on("keyup", (event2) => {
      if (event2.code != "Enter" && event2.code != "NumpadEnter") return;
      let v = Number.parseInt(event2.target.value);
      if (!v || v < 0) {
        v = 0;
      }
      if (v == 0) {
        if (tk.bplengthUpperLimit) {
          tk.bplengthUpperLimit = 0;
          loadTk(tk, block);
        } else {
        }
        return;
      }
      if (tk.bplengthUpperLimit) {
        if (tk.bplengthUpperLimit == v) {
        } else {
          tk.bplengthUpperLimit = v;
          loadTk(tk, block);
        }
      } else {
        tk.bplengthUpperLimit = v;
        loadTk(tk, block);
      }
    });
    row.append("span").text("bp");
    row.append("div").style("font-size", ".7em").style("color", "#858585").html("Limit the CNV segment length to show only focal events.<br>Set to 0 to show all. Press ENTER to update.");
  }
  {
    const row = holder.append("div");
    row.append("span").html("Copy number gain&nbsp;");
    row.append("input").attr("type", "color").property("value", tk.cnvcolor.gain.str).on("change", (event2) => {
      tk.cnvcolor.gain.str = event2.target.value;
      const c = rgb(tk.cnvcolor.gain.str);
      tk.cnvcolor.gain.r = c.r;
      tk.cnvcolor.gain.g = c.g;
      tk.cnvcolor.gain.b = c.b;
      tk.cnvcolor.cnvlegend.gain_stop.attr("stop-color", tk.cnvcolor.gain.str);
      if (tk.singlesample) {
        render_singlesample(tk, block);
      } else {
        render_samplegroups(tk, block);
      }
    });
    row.append("span").html("&nbsp;&nbsp;loss&nbsp;");
    row.append("input").attr("type", "color").property("value", tk.cnvcolor.loss.str).on("change", (event2) => {
      tk.cnvcolor.loss.str = event2.target.value;
      const c = rgb(tk.cnvcolor.loss.str);
      tk.cnvcolor.loss.r = c.r;
      tk.cnvcolor.loss.g = c.g;
      tk.cnvcolor.loss.b = c.b;
      tk.cnvcolor.cnvlegend.loss_stop.attr("stop-color", tk.cnvcolor.loss.str);
      if (tk.singlesample) {
        render_singlesample(tk, block);
      } else {
        render_samplegroups(tk, block);
      }
    });
  }
  if (tk.cnvcolor.lohlegend) {
    holder.append("hr").style("margin", "20px");
    {
      const row = holder.append("div").style("margin-bottom", "15px");
      row.append("span").html("LOH seg.mean cutoff&nbsp;");
      row.append("input").property("value", tk.segmeanValueCutoff || 0).attr("type", "number").style("width", "50px").on("keyup", (event2) => {
        if (event2.code != "Enter" && event2.code != "NumpadEnter") return;
        let v = Number.parseFloat(event2.target.value);
        if (!v || v < 0) {
          v = 0;
        }
        if (v == 0) {
          if (tk.segmeanValueCutoff) {
            tk.segmeanValueCutoff = 0;
            loadTk(tk, block);
          } else {
          }
          return;
        }
        if (tk.segmeanValueCutoff) {
          if (tk.segmeanValueCutoff == v) {
          } else {
            tk.segmeanValueCutoff = v;
            loadTk(tk, block);
          }
        } else {
          tk.segmeanValueCutoff = v;
          loadTk(tk, block);
        }
      });
      row.append("div").style("font-size", ".7em").style("color", "#858585").html("Only show LOH with seg.mean no less than cutoff.<br>Set to 0 to show all. Press ENTER to update.");
    }
    {
      const row = holder.append("div").style("margin-bottom", "15px");
      row.append("span").html("LOH segment size limit&nbsp;");
      row.append("input").property("value", tk.lohLengthUpperLimit || 0).attr("type", "number").style("width", "80px").on("keyup", (event2) => {
        if (event2.code != "Enter" && event2.code != "NumpadEnter") return;
        let v = Number.parseInt(event2.target.value);
        if (!v || v < 0) {
          v = 0;
        }
        if (v == 0) {
          if (tk.lohLengthUpperLimit) {
            tk.lohLengthUpperLimit = 0;
            loadTk(tk, block);
          } else {
          }
          return;
        }
        if (tk.lohLengthUpperLimit) {
          if (tk.lohLengthUpperLimit == v) {
          } else {
            tk.lohLengthUpperLimit = v;
            loadTk(tk, block);
          }
        } else {
          tk.lohLengthUpperLimit = v;
          loadTk(tk, block);
        }
      });
      row.append("span").text("bp");
      row.append("div").style("font-size", ".7em").style("color", "#858585").html("Limit the LOH segment length to show only focal events.<br>Set to 0 to show all. Press ENTER to update.");
    }
    {
      const row = holder.append("div").style("margin-bottom", "1px");
      row.append("span").html("LOH color&nbsp;");
      row.append("input").attr("type", "color").property("value", tk.cnvcolor.loh.str).on("change", (event2) => {
        tk.cnvcolor.loh.str = event2.target.value;
        const c = rgb(tk.cnvcolor.loh.str);
        tk.cnvcolor.loh.r = c.r;
        tk.cnvcolor.loh.g = c.g;
        tk.cnvcolor.loh.b = c.b;
        tk.cnvcolor.lohlegend.loh_stop.attr("stop-color", tk.cnvcolor.loh.str);
        if (tk.singlesample) {
          render_singlesample(tk, block);
        } else {
          render_samplegroups(tk, block);
        }
      });
    }
  }
}
function may_allow_modeswitch(tk, block) {
  if (tk.singlesample) return;
  const div = tk.tkconfigtip.d.append("div").style("background", "#FAF9DE").style("margin-bottom", "20px").style("padding", "15px");
  const id1 = Math.random().toString();
  const id2 = Math.random().toString();
  const name = Math.random().toString();
  const row1 = div.append("div").style("margin-bottom", "5px");
  tk.mode_radio_1 = row1.append("input").attr("type", "radio").attr("id", id1).attr("name", name).property("checked", tk.isdense).on("change", () => {
    multi_changemode(tk, block);
  });
  row1.append("label").attr("for", id1).attr("class", "sja_clbtext").html(
    '&nbsp;Dense <span style="font-size:.7em;color:#858585;">Showing densities of SV breakpoints and SNV/indels, over all samples</span>'
  );
  const row2 = div.append("div");
  tk.mode_radio_2 = row2.append("input").attr("type", "radio").attr("id", id2).attr("name", name).property("checked", tk.isfull).on("change", () => {
    multi_changemode(tk, block);
  });
  row2.append("label").attr("for", id2).attr("class", "sja_clbtext").html('&nbsp;Expanded <span style="font-size:.7em;color:#858585;">Showing SV/SNV/indel for each sample</span>');
}
function may_allow_showhidelabel_multi(tk, block) {
  if (tk.singlesample) return;
  tk.tkconfigtip.d.append("div").style("margin-bottom", "5px").text("Show text labels in expanded mode").style("opacity", 0.5);
  const row = tk.tkconfigtip.d.append("div").style("margin-bottom", "20px");
  {
    const id = Math.random().toString();
    row.append("input").attr("type", "checkbox").attr("id", id).property("checked", !tk.multihidelabel_vcf).on("change", () => {
      tk.multihidelabel_vcf = !tk.multihidelabel_vcf;
      render_samplegroups(tk, block);
    });
    row.append("label").attr("for", id).attr("class", "sja_clbtext").html("&nbsp;SNV/indel");
  }
  if (!tk.nocnvlohsv) {
    {
      const id = Math.random().toString();
      row.append("input").attr("type", "checkbox").style("margin-left", "20px").attr("id", id).property("checked", !tk.multihidelabel_sv).on("change", () => {
        tk.multihidelabel_sv = !tk.multihidelabel_sv;
        render_samplegroups(tk, block);
      });
      row.append("label").attr("for", id).attr("class", "sja_clbtext").html("&nbsp;DNA SV");
    }
    {
      const id = Math.random().toString();
      row.append("input").attr("type", "checkbox").style("margin-left", "20px").attr("id", id).property("checked", !tk.multihidelabel_fusion).on("change", () => {
        tk.multihidelabel_fusion = !tk.multihidelabel_fusion;
        render_samplegroups(tk, block);
      });
      row.append("label").attr("for", id).attr("class", "sja_clbtext").html("&nbsp;RNA fusion");
    }
  }
}
function map_cnv(item, tk, block) {
  const main = block.tkarg_maygm(tk)[0];
  if (item.chr == main.chr && Math.max(item.start, main.start) < Math.min(item.stop, main.stop)) {
    item.x1 = block.seekcoord(item.chr, Math.max(item.start, main.start))[0].x;
    item.x2 = block.seekcoord(item.chr, Math.min(item.stop, main.stop - 1))[0].x;
  }
  let x = block.width;
  for (const p of block.subpanels) {
    x += p.leftpad;
    if (item.chr == p.chr && Math.max(item.start, p.start) < Math.min(item.stop, p.stop)) {
      const x1 = x + (Math.max(item.start, p.start) - p.start) * p.exonsf;
      const x2 = x + (Math.min(item.stop, p.stop) - p.start) * p.exonsf;
      if (item.x1 == void 0) {
        item.x1 = x1;
        item.x2 = x2;
      } else {
        item.x2 = x2;
      }
    }
    x += p.width;
  }
  if (item.x1 != void 0 && block.gmmode && block.gmmode != gmmode.genomic) {
    const pxw = block.width + block.subpanels.reduce((i, j) => j.width + j.leftpad, 0);
    if (item.x1 < item.x2) {
      if (item.x2 < 0 || item.x1 > pxw) {
        item.x1 = void 0;
        item.x2 = void 0;
        return;
      }
      if (item.x1 < 0) {
        item.x1 = 0;
      }
      if (item.x2 > pxw) {
        item.x2 = pxw;
      }
    } else if (item.x1 > item.x2) {
      if (item.x1 < 0 || item.x2 > pxw) {
        item.x1 = void 0;
        item.x2 = void 0;
        return;
      }
      if (item.x2 < 0) {
        item.x2 = 0;
      }
      if (item.x1 > pxw) {
        item.x1 = pxw;
      }
    }
  }
}
function map_sv_2(item, block) {
  const lst = block.seekcoord(item._chr, item._pos);
  for (const r of lst) {
    if (r.ridx != void 0) {
      if (r.x > 0 && r.x < block.width) {
        item.x = r.x;
        break;
      }
    } else if (r.subpanelidx != void 0) {
      item.x = r.x;
    }
  }
}
function may_map_vcf(tk, block) {
  if (!tk.data_vcf) return;
  for (const m of tk.data_vcf) {
    if (m.dt == dtsnvindel) {
      m._chr = m.chr;
      m._pos = m.pos;
      map_sv_2(m, block);
      if (m.x == void 0) {
        console.log("snvindel unmapped: " + m.chr + ":" + m.pos);
      } else {
        delete m._chr;
        delete m._pos;
      }
    } else {
      console.error("may_map_vcf: unknown dt");
    }
  }
}
function vcfdata_prep(tk, block) {
  if (!tk._data_vcf || tk._data_vcf.length == 0) {
    tk.data_vcf = null;
    return;
  }
  const mlst = tk._data_vcf;
  tk.data_vcf = [];
  for (const m of mlst) {
    if (m.dt == dtsnvindel) {
      vcfcopymclass(m, block);
    } else {
      throw "unknown dt " + m.dt;
    }
    if (!tk.legend_mclass.hiddenvalues.has(m.class)) {
      tk.data_vcf.push(m);
    }
  }
}
function dedup_sv(lst) {
  const key2sv = /* @__PURE__ */ new Map();
  for (const i of lst) {
    key2sv.set(
      i.sample + "." + i.chrA + "." + i.posA + "." + i.strandA + "." + i.chrB + "." + i.posB + "." + i.strandB,
      i
    );
  }
  return [...key2sv.values()];
}
function vcfvariantisgermline(ms, tk) {
  if (!ms) return false;
  if (tk.legend_vorigin && tk.legend_vorigin.key) {
    const v = ms[tk.legend_vorigin.key];
    if (v) {
      if (v.toLowerCase() == tk.legend_vorigin.germline) return true;
    }
  }
  return false;
}
export {
  coverbarcolor_active,
  coverbarcolor_silent,
  dedup_sv,
  draw_colorscale_cnv,
  draw_colorscale_loh,
  focus_singlesample,
  intrasvcolor,
  itemname_svfusion,
  labelspace,
  loadTk,
  map_cnv,
  multi_expressionstatus_ase_outlier,
  multi_sample_addhighlight,
  multi_sample_removehighlight,
  trackclear,
  vcfvariantisgermline
};
//# sourceMappingURL=block.mds.svcnv-6UQNGY6M.js.map
