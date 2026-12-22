import {
  hicstrawfromtemplate,
  hicstrawload,
  hicstrawloadsubpanels,
  hicstrawmaketk
} from "./chunk-G6VOOW76.js";
import {
  bigwigconfigpanel,
  bigwigfromtemplate,
  bigwigload,
  bigwigloadsubpanel,
  bigwigmaketk
} from "./chunk-XZC6CHDT.js";
import {
  block_sunburst_default,
  dstkload,
  dstkrender,
  fold_glyph,
  itemtable,
  legend_mclass,
  legend_morigin,
  legend_newrow,
  runtimeattr_del,
  runtimeattr_itd,
  runtimeattr_snvindel,
  runtimeattr_sv,
  runtimeattr_trunc,
  settle_glyph,
  skewer_flip
} from "./chunk-WJWUJZGW.js";
import "./chunk-V2OJLJSK.js";
import {
  vcf2dstk
} from "./chunk-NCTOYX6U.js";
import {
  block_init_default,
  string2snp
} from "./chunk-CYJIT6P6.js";
import "./chunk-OKKOJ2PM.js";
import {
  stratify
} from "./chunk-JGWOEWVB.js";
import {
  allgm2sum,
  appear,
  axisBottom,
  axisLeft,
  axisRight,
  axisTop,
  axisstyle,
  debounce,
  disappear,
  domainkey,
  export_data,
  fillbar,
  getdomaintypes,
  gmlst2loci,
  gmmode as gmmode2,
  isoformSelect,
  keyupEnter,
  labelbox,
  make_one_checkbox,
  make_table_2col,
  mclasscolorchangeui,
  newSandboxDiv,
  sayerror,
  sketchGene,
  sketchProtein2,
  sketchRna,
  sketchSplicerna,
  table2col,
  textlensf,
  tkexists,
  tkt as tkt2
} from "./chunk-DG5GNQSU.js";
import "./chunk-FTRQE7MV.js";
import {
  Menu
} from "./chunk-AHPCXZV3.js";
import "./chunk-BJT3DRV6.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import {
  aa2gmcoord,
  dofetch,
  dofetch2,
  dofetch3,
  genomic2gm,
  rna2gmcoord
} from "./chunk-QCLZ5DUA.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-O3WSBXEW.js";
import "./chunk-PTSFZXIV.js";
import {
  basecolor,
  basecompliment,
  bplen,
  default_text_color,
  defaultcolor,
  dt2label,
  dtcloss,
  dtcnv,
  dtdel,
  dtfusionrna,
  dtitd,
  dtnloss,
  dtsnvindel,
  dtsv,
  exoncolor,
  gmmode,
  invalidcoord,
  mclass,
  nt2aa,
  string2pos,
  tkt,
  validate_vcfinfofilter
} from "./chunk-2DGBNLMN.js";
import "./chunk-ASEZQPPW.js";
import {
  stratinput
} from "./chunk-PF4DSFDR.js";
import {
  format,
  linear
} from "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import {
  pointer,
  select
} from "./chunk-P4TS6YMS.js";
import {
  rgb
} from "./chunk-FDENPSA2.js";
import "./chunk-HS5PO5ZQ.js";

// src/block.tk.bam.adaptor.js
function bamfromtemplate(tk, template) {
  if (!template.file && !template.url && !template.gdcFile) return "neither file or url given";
  return null;
}
function bammaketk(tk, block) {
  tk.uninitialized = true;
}
function bamload(tk, block) {
  import("./block.tk.bam-UGJKKXX7.js").then((_) => {
    _.loadTk(tk, block);
  });
}

// src/block.tk.pgv.adaptor.js
function pgvfromtemplate(tk, template) {
  tk._template = template;
}
function pgvmaketk(tk, block) {
  tk.uninitiated = 1;
}
function pgvload(tk, block) {
  import("./block.tk.pgv-NKB3M52Z.js").then((p) => {
    p.loadTk(tk, block);
  });
}

// src/block.tk.ld.adaptor.js
function ldfromtemplate(tk, template) {
  tk._template = template;
}
function ldmaketk(tk, block) {
  tk.uninitiated = 1;
}
function ldload(tk, block) {
  import("./block.tk.ld-NV6XXOJW.js").then((p) => {
    p.loadTk(tk, block);
  });
}

// src/block.tk.junction.adaptor.js
function junctionfromtemplate(tk, template) {
  if (!template.tracks) {
    if (template.file || template.url) {
      template.tracks = [
        {
          file: template.file,
          url: template.url,
          indexURL: template.indexURL
        }
      ];
      delete template.file;
      delete template.url;
      delete template.indexURL;
      delete tk.file;
      delete tk.url;
      delete tk.indexURL;
    } else {
      return ".tracks[] missing from junction track template";
    }
  }
  tk.tracks = [];
  for (const t0 of template.tracks) {
    const t1 = {};
    for (const k in t0) {
      t1[k] = t0[k];
    }
    tk.tracks.push(t1);
  }
  if (tk.tracks.length == 0) {
    return ".tracks[] has 0 length for junction track";
  }
  if (template.categories) {
    tk.categories = {};
    for (const k in template.categories) {
      const t = template.categories[k];
      tk.categories[k] = {
        color: t.color,
        label: t.label
      };
    }
  } else {
    tk.nocatepreconfig = true;
  }
  return null;
}
function junctionmaketk(tk, block) {
  tk.uninitialized = true;
}
function junctionload(tk, block) {
  import("./block.tk.junction-4ADBOHQM.js").then((_) => {
    _.junctionload(tk, block);
  });
}

// src/block.tk.bampile.js
function bampilefromtemplate(tk, template) {
  if (!tk.fineheight) {
    tk.fineheight = 200;
  }
  if (!tk.allheight) {
    tk.allheight = 100;
  }
  if (!tk.midpad) {
    tk.midpad = 15;
  }
  if (!tk.fineymax) {
    tk.fineymax = 50;
  }
}
function bampilemaketk(tk, block) {
  tk.img = tk.glider.append("image").on("click", (event) => {
    if (!tk.link) return;
    if (block.exonsf < 1) return;
    const x = event.clientX - block.svg.node().getBoundingClientRect().left - block.leftheadw - block.lpad;
    const [ridx, pos] = block.pxoff2region(x);
    const chr = block.rglst[ridx].chr;
    const link = tk.link.replace("__CHR__", chr).replace("__POS__", pos + 1);
    window.open(link);
  });
  tk.allaxis = tk.gleft.append("g");
  tk.fineaxis = tk.gleft.append("g").attr("transform", "translate(0," + (tk.allheight + tk.midpad) + ")");
  tk.config_handle = block.maketkconfighandle(tk).on("click", (event) => {
    configpanel(tk, block);
  });
}
function bampileload(tk, block) {
  block.tkcloakon(tk);
  const par = [
    "genome=" + block.genome.name,
    "fineheight=" + tk.fineheight,
    "allheight=" + tk.allheight,
    "midpad=" + tk.midpad,
    "fineymax=" + tk.fineymax,
    "regionspace=" + block.regionspace,
    "width=" + block.width,
    "rglst=" + JSON.stringify(block.tkarg_rglst())
  ];
  if (tk.usegrade) par.push("usegrade=" + tk.usegrade);
  if (tk.file) par.push("file=" + tk.file);
  else par.push("url=" + tk.url);
  dofetch2("tkbampile?" + par.join("&")).then((data) => {
    if (data.error) throw { message: data.error };
    if (data.allgrades) {
      tk.grades = data.allgrades;
      tk.usegrade = data.usegrade;
    }
    tk.img.attr("width", block.width).attr("height", tk.allheight + tk.midpad + tk.fineheight).attr("xlink:href", data.src);
    tk.allaxis.selectAll("*").remove();
    if (data.allmax) {
      const scale2 = linear().domain([0, data.allmax]).range([tk.allheight, 0]);
      axisstyle({
        axis: tk.allaxis.call(axisRight().scale(scale2).ticks(4)),
        color: "black",
        showline: true
      });
    }
    const scale = linear().domain([0, tk.fineymax]).range([tk.fineheight, 0]);
    axisstyle({
      axis: tk.fineaxis.call(axisLeft().scale(scale)),
      color: "black",
      showline: true
    });
  }).catch((err) => {
    if (err.stack) console.log(err.stack);
    return err.message;
  }).then((errmsg) => {
    tk.height_main = tk.toppad + tk.allheight + tk.midpad + tk.fineheight + tk.bottompad;
    block.tkcloakoff(tk, { error: errmsg });
    block.block_setheight();
  });
}
function configpanel(tk, block) {
  block.showtkconfigtip(tk);
  const holder = tk.tkconfigtip.d;
  if (tk.grades) {
    const table = holder.append("table").style("margin-bottom", "10px");
    for (const g of tk.grades) {
      const tr = table.append("tr");
      tr.append("td").html(g == tk.usegrade ? "&#10004;" : "");
      tr.append("td").text(g).classed("sja_menuoption", true).on("click", (event) => {
        tk.usegrade = g;
        bampileload(tk, block);
        tk.tkconfigtip.hide();
      });
    }
  } else {
    holder.append("div").style("margin", "10px").text("No grades yet.");
  }
  {
    const row = holder.append("div").style("margin-bottom", "10px");
    row.append("div").text("Read depth cutoff:").style("font-size", ".8em");
    const input = row.append("input").attr("size", 5).on("keyup", (event) => {
      if (event.code != "Enter") return;
      const s = event.target.value;
      if (!s) return;
      const v = Number.parseInt(s);
      if (Number.isNaN(v)) return;
      if (v <= 0) return;
      tk.fineymax = v;
      bampileload(tk, block);
    });
    row.append("button").text("Set").style("margin-left", "3px").on("click", (event) => {
      const s = input.property("value");
      if (!s) return;
      const v = Number.parseInt(s);
      if (Number.isNaN(v)) return;
      if (v <= 0) return;
      tk.fineymax = v;
      bampileload(tk, block);
    });
  }
  for (const nt in basecolor) {
    const row = holder.append("div").style("margin-bottom", "3px");
    row.append("div").style("width", "12px").style("height", "12px").style("display", "inline-block").style("background-color", basecolor[nt]).style("margin-right", "10px");
    row.append("span").text(nt);
  }
}

// src/block.tk.aicheck.adaptor.js
function aicheckfromtemplate(tk, template) {
  if (!template.file && !template.url) return "no file or url";
  return null;
}
function aicheckmaketk(tk, block) {
  tk.uninitialized = true;
}
function aicheckload(tk, block) {
  import("./block.tk.aicheck-Q7GTQT6L.js").then((_) => {
    _.loadTk(tk, block);
  });
}
function aicheckloadsubpanel(tk, block, panel) {
  import("./block.tk.aicheck-Q7GTQT6L.js").then((_) => {
    _.loadTksubpanel(tk, block, panel);
  });
}

// src/block.tk.bigwigstranded.js
function bigwigstrandedfromtemplate(tk, template) {
  if (template.strand1) {
    const s = {};
    for (const k in template.strand1) {
      s[k] = template.strand1[k];
    }
    s.scale = {};
    if (template.strand1.scale) {
      for (const k in template.strand1.scale) {
        s.scale[k] = template.strand1.scale[k];
      }
    } else {
      s.scale.auto = 1;
    }
    s.barheight = template.strand1.height || 50;
    if (!s.ncolor) s.ncolor = "#BD005E";
    if (!s.ncolor2) s.ncolor2 = "#5E00BD";
    if (!s.pcolor) s.pcolor = "#005EBD";
    if (!s.pcolor2) s.pcolor2 = "#FA7D00";
    if (s.normalize) {
    } else {
      s.normalize = {
        dividefactor: 1,
        disable: 1
      };
    }
    tk.strand1 = s;
    if (!tk.strand1.name) tk.strand1.name = "Forward";
  }
  if (template.strand2) {
    const s = {};
    for (const k in template.strand2) {
      s[k] = template.strand2[k];
    }
    s.scale = {};
    if (template.strand2.scale) {
      for (const k in template.strand2.scale) {
        s.scale[k] = template.strand2.scale[k];
      }
    } else {
      s.scale.auto = 1;
    }
    s.barheight = template.strand2.height || 50;
    if (!s.ncolor) s.ncolor = "#BD005E";
    if (!s.ncolor2) s.ncolor2 = "#5E00BD";
    if (!s.pcolor) s.pcolor = "#005EBD";
    if (!s.pcolor2) s.pcolor2 = "#FA7D00";
    if (s.normalize) {
    } else {
      s.normalize = {
        dividefactor: 1,
        disable: 1
      };
    }
    tk.strand2 = s;
    if (!tk.strand2.name) tk.strand2.name = "Reverse";
  }
  tk.height_main = tk.toppad + (tk.strand1 ? tk.strand1.barheight : 0) + (tk.strand2 ? tk.strand2.barheight : 0) + tk.bottompad;
}
function bigwigstrandedmaketk(tk, block) {
  const collectlabelw = [];
  tk.tklabel.attr("y", 1).each(function() {
    collectlabelw.push(this.getBBox().width);
  });
  tk.labforward = block.maketklefthandle(tk).text(tk.strand1.name).each(function() {
    collectlabelw.push(this.getBBox().width);
  });
  tk.labreverse = block.maketklefthandle(tk).text(tk.strand2.name).each(function() {
    collectlabelw.push(this.getBBox().width);
  });
  tk.leftLabelMaxwidth = Math.max(...collectlabelw);
  tk.leftaxis = tk.gleft.append("g").attr("transform", "translate(" + block.lpad + ",0)");
  if (tk.strand1) {
    tk.strand1.img = tk.glider.append("image");
  }
  if (tk.strand2) {
    tk.strand2.img = tk.glider.append("image");
  }
  tk.config_handle = block.maketkconfighandle(tk).on("click", () => {
    block.showtkconfigtip(tk);
    configpanel2(tk, block);
  });
}
function bigwigstrandedload(tk, block) {
  if (!tk.strand1) {
    tk.height_main = 50;
    block.tkcloakoff(tk, { error: tk.name + ": forward strand track missing" });
    block.block_setheight();
    return;
  }
  if (!tk.strand2) {
    tk.height_main = 50;
    block.tkcloakoff(tk, { error: tk.name + ": reverse strand track missing" });
    block.block_setheight();
    return;
  }
  block.tkcloakon(tk);
  tk.strand1.img.attr("width", block.width).attr("height", tk.strand1.barheight);
  tk.strand2.img.attr("width", block.width).attr("height", tk.strand2.barheight).attr("y", tk.strand1.barheight);
  const par1 = block.tkarg_q(tk.strand1);
  par1.name = tk.name + " forward strand";
  dofetch("tkbigwig", par1).then((data) => {
    if (data.error) throw "forward strand error: " + data.error;
    tk.strand1.img.attr("xlink:href", data.src);
    if (block.pannedpx != void 0) {
      tk.strand1.img.attr("x", -block.pannedpx);
    }
    if (data.minv != void 0) {
      tk.strand1.scale.min = data.minv;
    }
    if (data.maxv != void 0) {
      tk.strand1.scale.max = data.maxv;
    }
    tk.strand1.nodata = data.nodata;
    const par2 = block.tkarg_q(tk.strand2);
    par2.name = tk.name + " reverse strand";
    return dofetch("tkbigwig", par2).then((data2) => {
      if (data2.error) throw "reverse strand error: " + data2.error;
      tk.strand2.img.attr("xlink:href", data2.src);
      if (data2.minv != void 0) {
        tk.strand2.scale.min = data2.minv;
      }
      if (data2.maxv != void 0) {
        tk.strand2.scale.max = data2.maxv;
      }
      tk.strand2.nodata = data2.nodata;
    });
  }).then(() => {
    tk.strand1.img.attr("x", 0);
    block.tkcloakoff(tk, {});
    tk.leftaxis.selectAll("*").remove();
    const minvalue = tk.strand2.nodata ? 0 : tk.strand2.scale.min;
    const maxvalue = tk.strand1.nodata ? 0 : tk.strand1.scale.max;
    const scale = linear().domain([minvalue, 0, maxvalue]).range([tk.strand1.barheight + tk.strand2.barheight, tk.strand1.barheight, 0]);
    let formatstr = "r";
    if (tk.integer4axis) {
      formatstr = "d";
    }
    const axis = axisRight().scale(scale).tickFormat(format(formatstr)).tickValues([minvalue, 0, maxvalue]);
    axisstyle({
      axis: tk.leftaxis.call(axis),
      color: "black",
      showline: true
    });
    tk.height_main = tk.toppad + tk.strand1.barheight + tk.strand2.barheight + tk.bottompad;
    tk.labforward.transition().attr("y", tk.strand1.barheight / 2);
    tk.labreverse.transition().attr("y", tk.strand1.barheight + tk.strand2.barheight / 2);
    block.block_setheight();
    for (const panel of tk.subpanels) {
      bigwigstrandedloadsubpanel(tk, block, panel);
    }
  }).catch((err) => {
    tk.strand1.img.attr("x", 0);
    tk.height_main = 50;
    block.tkcloakoff(tk, { error: typeof err == "string" ? err : err.message });
    if (err.stack) console.log(err.stack);
    block.block_setheight();
  });
}
function bigwigstrandedloadsubpanel(tk, block, panel) {
  block.tkcloakon_subpanel(panel);
  panel.strand1.img.attr("width", panel.width).attr("height", tk.strand1.barheight);
  panel.strand2.img.attr("width", panel.width).attr("height", tk.strand2.barheight).attr("y", tk.strand1.barheight);
  const par1 = block.tkarg_q(tk.strand1);
  par1.width = panel.width;
  par1.rglst = [
    {
      chr: panel.chr,
      start: panel.start,
      stop: panel.stop,
      width: panel.width
    }
  ];
  par1.maxv = tk.strand1.scale.max;
  par1.minv = tk.strand1.scale.min;
  delete par1.autoscale;
  delete par1.percentile;
  dofetch("tkbigwig", par1).then((data) => {
    if (data.error) throw data.error;
    panel.strand1.img.attr("xlink:href", data.src);
    const par2 = block.tkarg_q(tk.strand2);
    par2.width = panel.width;
    par2.rglst = [
      {
        chr: panel.chr,
        start: panel.start,
        stop: panel.stop,
        width: panel.width
      }
    ];
    par2.maxv = tk.strand2.scale.max;
    par2.minv = tk.strand2.scale.min;
    delete par2.autoscale;
    delete par2.percentile;
    return dofetch("tkbigwig", par2).then((data2) => {
      if (data2.error) throw data2.error;
      panel.strand2.img.attr("xlink:href", data2.src);
    });
  }).catch((obj) => {
    if (obj.stack) {
      console.log(obj.stack);
    }
    return typeof obj == "string" ? obj : obj.message;
  }).then((errtext) => {
    block.tkcloakoff_subpanel(panel, { error: errtext });
  });
}
function configpanel2(tk, block) {
  const holder = tk.tkconfigtip.d;
  {
    const div = labelbox({
      holder,
      margin: "0px 0px 15px 0px",
      label: tk.strand1.name
    });
    const obj = bigwigconfigpanel(tk.strand1, block, div, () => bigwigstrandedload(tk, block));
    obj.ncolor.row.remove();
    obj.dotplot.row.remove();
    if (obj.ncolor2.row) {
      obj.ncolor2.row.remove();
    }
    obj.pcolor.lab.text("Color");
    if (obj.pcolor2.lab) {
      obj.pcolor2.lab.text("Beyond threshold");
    }
  }
  {
    const div = labelbox({
      holder,
      label: tk.strand2.name
    });
    const obj = bigwigconfigpanel(tk.strand2, block, div, () => bigwigstrandedload(tk, block));
    obj.pcolor.row.remove();
    obj.dotplot.row.remove();
    if (obj.pcolor2.row) {
      obj.pcolor2.row.remove();
    }
    obj.ncolor.lab.text("Color");
    if (obj.ncolor2.lab) {
      obj.ncolor2.lab.text("Beyong threshold");
    }
  }
}

// src/block.tk.bedj.js
function bedjfromtemplate(tk, template) {
  tk.stackheight = template.stackheight || 12;
  tk.stackspace = template.stackspace || 1;
  tk.color = tk.color || "#2c9c96";
  if (template.usevalue) {
    if (!template.usevalue.key) {
      return ".usevalue.key missing";
    }
    tk.usevalue = {};
    for (const k in template.usevalue) {
      tk.usevalue[k] = template.usevalue[k];
    }
  }
  tk.busy = true;
  return null;
}
function bedjmaketk(tk, block) {
  tk.img = tk.glider.append("image");
  if (tk.categories && block.legend && block.legend.holder) {
    const [tr, td] = legend_newrow(block, tk.name);
    tk.tr_legend = tr;
    tk._td_legend = td;
  }
  tk.config_handle = block.maketkconfighandle(tk).on("click", () => {
    configpanel3(tk, block);
  });
}
function bedjload(tk, block) {
  if (block.viewrangeabovelimit(tk.viewrangeupperlimit)) {
    block.tkcloakoff(tk, { error: tk.name + ": zoom in under " + bplen(tk.viewrangeupperlimit) + " to view data" });
    tk.height_main = 30;
    tk.img.attr("width", 1).attr("height", 1);
    block.block_setheight();
    return;
  }
  block.tkcloakon(tk);
  const arg = block.tkarg_bedj(tk);
  if (tk.__isgene) {
    if (!block.gmmode || block.gmmode == gmmode.genomic) {
      arg.__isgene = true;
    }
  }
  dofetch3("tkbedj", { method: "POST", body: JSON.stringify(arg) }).then((data) => {
    if (tk.__isgene) {
      if (data.returngmdata) {
        tk.gmdata = data.returngmdata;
      } else {
        delete tk.gmdata;
      }
    }
    if (data.error) throw { message: data.error };
    tk.mainRegionCategory2count = data.category2count;
    tk.img.attr("width", block.width).attr("height", data.height).attr("xlink:href", data.src);
    tk.height_main = tk.toppad + data.height + tk.bottompad;
    return data;
  }).catch((err) => {
    tk.height_main = 30;
    if (err.stack) {
      console.log(err.stack);
    }
    return { error: err.message };
  }).then((data) => {
    mayShowCategoryLegend(tk);
    block.tkcloakoff(tk, data);
    block.block_setheight();
    block.bedj_tooltip(tk, data);
  });
}
function mayShowCategoryLegend(tk) {
  tk._td_legend?.selectAll("*").remove();
  if (!tk.categories) return;
  const categories = [];
  {
    const c2c = {};
    const lst = [tk.mainRegionCategory2count];
    if (tk.subpanels) {
      for (const p of tk.subpanels) lst.push(p.category2count);
    }
    for (const m of lst) {
      if (!m) continue;
      for (const key in m) {
        if (!c2c[key]) c2c[key] = 0;
        c2c[key] += m[key];
      }
    }
    for (const k in c2c) categories.push([k, c2c[k]]);
    categories.sort((a, b) => b[1] - a[1]);
  }
  for (const [key, count] of categories) {
    const d = tk._td_legend.append("div").style("display", "inline-block").style("white-space", "nowrap");
    d.append("span").style("background", tk.categories[key]?.color || "black").style("padding", "1px 3px").style("color", "white").style("font-size", ".8em").text(count);
    d.append("span").style("color", tk.categories[key]?.color || "black").text(tk.categories[key]?.label || key).style("margin", "0px 20px 0px 5px");
  }
}
function bedjloadsubpanel(tk, block, panel) {
  if (tk.viewrangeupperlimit && tk.viewrangeupperlimit >= panel.stop - panel.start) {
    panel.height = 30;
    panel.img.attr("width", 1).attr("height", 1);
    block.block_setheight();
    return;
  }
  const arg = block.tkarg_bedj(tk);
  arg.width = panel.width;
  arg.rglst = [
    {
      chr: panel.chr,
      start: panel.start,
      stop: panel.stop,
      width: panel.width
    }
  ];
  if (tk.__isgene) {
    if (!block.gmmode || block.gmmode == gmmode.genomic) {
      arg.__isgene = true;
    }
  }
  block.tkcloakon_subpanel(panel);
  dofetch3("tkbedj", { method: "POST", body: JSON.stringify(arg) }).then((data) => {
    if (tk.__isgene) {
      if (data.returngmdata) {
        panel.gmdata = data.returngmdata;
      } else {
        delete panel.gmdata;
      }
    }
    if (data.error) throw { message: data.error };
    panel.img.attr("width", panel.width).attr("height", data.height).attr("xlink:href", data.src);
    panel.height = data.height + tk.toppad + tk.bottompad;
    panel.category2count = data.category2count;
    return data;
  }).catch((err) => {
    panel.height = 30;
    if (err.stack) {
      console.log(err.stack);
    }
    return { error: err.message };
  }).then((data) => {
    mayShowCategoryLegend(tk);
    block.tkcloakoff_subpanel(panel, data);
    block.block_setheight();
    block.bedj_tooltip(tk, data, panel);
  });
}
function configpanel3(tk, block) {
  block.showtkconfigtip(tk);
  const holder = tk.tkconfigtip.d;
  if (tk.configPanelExtra) tk.configPanelExtra(holder);
  {
    const row = holder.append("div").style("margin-bottom", "10px");
    row.append("span").html("Item height&nbsp;");
    row.append("input").attr("type", "number").property("value", tk.stackheight).style("width", "50px").on("keyup", (event) => {
      if (event.code != "Enter" && event.code != "NumpadEnter") return;
      const s = event.target.value;
      if (s == "") return;
      const v = Number.parseInt(s);
      if (Number.isNaN(v) || v <= 0) {
        alert("please use positive integer for height");
        return;
      }
      tk.stackheight = v;
      bedjload(tk, block);
    });
  }
  if (!tk.categories) {
    const row = holder.append("div").style("margin-bottom", "10px");
    row.append("span").html("Color&nbsp;");
    row.append("input").property("value", tk.color).attr("type", "color").on("change", (event) => {
      tk.color = event.target.value;
      bedjload(tk, block);
    });
  }
  {
    const row = holder.append("div").style("margin-bottom", "10px");
    make_one_checkbox({
      holder: row,
      labeltext: "Hide item names",
      checked: tk.hideItemNames,
      callback: () => {
        tk.hideItemNames = !tk.hideItemNames;
        bedjload(tk, block);
      }
    });
  }
  {
    const row = holder.append("div").style("margin-bottom", "10px");
    make_one_checkbox({
      holder: row,
      labeltext: "Show items by names",
      checked: tk.filterByName ? true : false,
      callback: () => {
        if (div.style("display") == "none") {
          div.style("display", "block");
        } else {
          div.style("display", "none");
          delete tk.filterByName;
          bedjload(tk, block);
        }
      }
    });
    const div = holder.append("div").style("margin", "0px 0px 10px 25px").style("display", tk.filterByName ? "block" : "none");
    const ta = div.append("textarea").property("rows", 4);
    if (tk.filterByName) ta.property("value", tk.filterByName);
    ta.property("placeholder", "One name per row. Case sensitive. Use isoform names for gene track.");
    div.append("button").style("display", "block").text("Submit").on("click", () => {
      const v = ta.property("value").trim();
      if (!v) return;
      tk.filterByName = v;
      bedjload(tk, block);
    });
  }
}

// src/block.tk.usegm.js
var linecolor = "black";
var exonboundaryclass = "exonboundaryclass";
function gmtkfromtemplate(tk) {
  tk.stackheight = tk.stackheight0 = tk.stackheight || 30;
  tk.stackspace = 5;
  if (!tk.noncodingcolor) {
    tk.noncodingcolor = "#ccc";
  }
}
function gmtkmaketk(tk, block) {
  tk.tklabel.text(block.usegm.name);
  tk.isoformlabel = block.maketklefthandle(tk, 13).attr("class", null).text(block.usegm.isoform);
  domainlegend(tk, block);
  tk.config_handle = block.maketkconfighandle(tk).on("click", () => {
    configpanel4(tk, block);
  });
}
function configpanel4(tk, block) {
  block.showtkconfigtip(tk);
  const holder = tk.tkconfigtip.d;
  const table = holder.append("table");
  const tr1 = table.append("tr");
  tr1.append("td").text(block.gmmode);
  tr1.append("td").attr("class", "sja_menuoption").text("switch display mode").on("click", () => {
    table.remove();
    block.showgmmode4switch(holder);
  });
  const tr2 = table.append("tr");
  if (block.allgm.length > 1) {
    tr2.append("td").text(block.usegm.isoform);
    tr2.append("td").attr("class", "sja_menuoption").text("switch isoform").on("click", () => {
      table.remove();
      block.showisoform4switch(holder);
    });
  }
  if (block.gmmode == gmmode2.gmsum) {
    const tr3 = table.append("tr");
    let usecount = 0;
    for (const m of block.allgm) {
      if (!m.hidden) usecount++;
    }
    tr3.append("td").text(
      usecount == block.allgm.length ? "Showing all " + usecount + " isoforms" : "Showing " + usecount + " of " + block.allgm.length + " isoforms"
    );
    tr3.append("td").attr("class", "sja_menuoption").text("show/hide isoforms").on("click", () => {
      table.remove();
      configpanel_gmsum(block, holder);
    });
    table.append("tr").append("td").attr("colspan", 2).style("padding-top", "15px").style("font-size", ".8em").html("To rearrange isoforms, drag and move<br>isoform names on the left of the track.");
  }
  if (block.usegm.exon.length > 1 && (block.gmmode == gmmode2.protein || block.gmmode == gmmode2.exononly)) {
    const tr = table.append("tr");
    tr.append("td").text("Exon boundary");
    tr.append("td").append("button").text(tk.exonboundaryhide ? "show lines" : "hide lines").on("click", (event) => {
      tk.exonboundaryhide = !tk.exonboundaryhide;
      event.target.innerHTML = tk.exonboundaryhide ? "show lines" : "hide lines";
      block.usegm.__tkg.selectAll("." + exonboundaryclass).attr("stroke-opacity", tk.exonboundaryhide ? 0 : 1);
    });
  }
  if (block.gmmode == gmmode2.protein || block.gmmode == gmmode2.exononly) {
    const tr = table.append("tr");
    const label = tr.append("td").attr("colspan", 2).append("label");
    label.append("input").attr("type", "checkbox").property("checked", tk.noCodonNumberInsideBox).on("change", () => {
      tk.noCodonNumberInsideBox = !tk.noCodonNumberInsideBox;
      gmtkrender(tk, block);
    });
    label.append("span").style("margin-left", "10px").text("Hide codon numbers");
  }
}
function configpanel_gmsum(block, holder) {
  const genetkset = /* @__PURE__ */ new Map();
  for (const g of block.allgm) {
    if (!g.trackname) {
      sayerror(holder, ".trackname missing for " + g.isoform);
      continue;
    }
    if (!genetkset.has(g.trackname)) {
      genetkset.set(g.trackname, /* @__PURE__ */ new Map());
    }
    genetkset.get(g.trackname).set(g, { hidden: g.hidden });
  }
  if (genetkset.size == 0) {
    sayerror(holder, "no gene track names!");
    return;
  }
  for (const [genetkname, isoformset] of genetkset) {
    const row = holder.append("div").style("margin", "5px");
    const id = Math.random();
    const tkcheckbox = row.append("input").attr("type", "checkbox").attr("id", id).on("change", () => {
      for (const obj of isoformset.values()) {
        obj.checkbox.node().checked = tkcheckbox.node().checked;
      }
    });
    let allhidden = true;
    for (const obj of isoformset.values()) {
      if (!obj.hidden) {
        allhidden = false;
        break;
      }
    }
    if (!allhidden) {
      tkcheckbox.property("checked", true);
    }
    row.append("label").html("&nbsp;&nbsp;" + genetkname).attr("for", id).attr("class", "sja_clbtext");
    for (const [isoform, obj] of isoformset) {
      const row2 = holder.append("div").style("margin", "3px 5px 3px 30px");
      const id2 = Math.random();
      obj.checkbox = row2.append("input").attr("type", "checkbox").attr("id", id2);
      if (!obj.hidden) {
        obj.checkbox.property("checked", true);
      }
      row2.append("label").html(
        "&nbsp;&nbsp;" + isoform.isoform + ' <span style="color:#858585">' + (isoform.cdslen ? Math.ceil(isoform.cdslen / 3) + " AA" : "noncoding") + "</span>"
      ).attr("for", id2).attr("class", "sja_clbtext");
    }
  }
  holder.append("button").style("display", "block").style("margin-top", "5px").text("Apply changes").on("click", () => {
    let usecount = 0;
    const isoform2hide = /* @__PURE__ */ new Set();
    for (const isoformset of genetkset.values()) {
      for (const [isoform, obj] of isoformset) {
        const show = obj.checkbox.node().checked;
        if (show) {
          usecount++;
        } else {
          isoform2hide.add(isoform);
        }
      }
    }
    if (usecount <= 1) {
      window.alert("Must select at least two isoforms");
      return;
    }
    for (const gm of block.allgm) {
      gm.hidden = isoform2hide.has(gm);
    }
    delete block.gmmode;
    block.setgmmode(gmmode2.gmsum, true);
  });
}
function gmtkrender(tk, block) {
  tk.busy = false;
  block.ifbusy();
  tk.glider.attr("transform", "translate(0,0)").selectAll("*").remove();
  if (!block.gmmode) {
    block.tkerror(tk, "running usegm track but gmmode not set");
    return;
  }
  const collectlabw = [];
  if (block.gmmode == gmmode2.gmsum) {
    tk.tklabel.text("");
    tk.isoformlabel.text("");
    tk.isoformnames = [];
    const h = tk.stackheight * 0.7;
    let y = 0;
    for (const gm of block.allgm) {
      if (gm.hidden) {
        continue;
      }
      gm.__tkg = tk.glider.append("g").attr("transform", "translate(0," + y + ")");
      gm.__tky = y;
      render1gm(gm, h, tk, block);
      const thislab = gm.__tkg.append("text").text(gm.isoform).attr("y", h / 2).attr("x", -12).attr("text-anchor", "end").attr("dominant-baseline", "central").attr("fill", "black").attr("font-size", block.labelfontsize).each(function() {
        collectlabw.push(this.getBBox().width);
      }).on("mousedown", (event) => {
        event.preventDefault();
        event.stopPropagation();
        moveisoform(gm, block, event.clientY, h + tk.stackspace);
      });
      tk.isoformnames.push(thislab);
      y += h + tk.stackspace;
    }
    tk.height_main = y + tk.bottompad;
  } else {
    tk.isoformnames = null;
    block.usegm.__tkg = tk.glider.append("g");
    render1gm(block.usegm, tk.stackheight, tk, block);
    tk.height_main = tk.toppad + tk.stackheight + tk.bottompad;
    tk.tklabel.text(block.usegm.name).each(function() {
      collectlabw.push(this.getBBox().width);
    });
    tk.isoformlabel.text(block.usegm.isoform).each(function() {
      collectlabw.push(this.getBBox().width);
    });
  }
  tk.leftLabelMaxwidth = Math.max(...collectlabw);
  block.block_setheight();
  block.setllabel();
}
function render1gm(gm, h, tk, block) {
  const tkg = gm.__tkg;
  const thinpad = Math.floor(h / 5);
  let start = null;
  let x = 0;
  for (let i = block.startidx; i <= block.stopidx; i++) {
    const r = block.rglst[i];
    if (r.chr != gm.chr) {
      x += r.width + block.regionspace;
      continue;
    }
    const a = Math.max(r.start, gm.start), b = Math.min(r.stop, gm.stop);
    if (a < b) {
      start = x + (r.reverse ? r.stop - b : a - r.start) * block.exonsf;
      break;
    }
    x += r.width + block.regionspace;
  }
  if (start == null) {
    tkg.append("text").attr("text-anchor", "middle").attr("fill", linecolor).attr("dominant-baseline", "central").attr("font-size", Math.min(15, h)).attr("x", block.width / 2).attr("y", h / 2).text(gm.name + " " + gm.isoform + " is not in view range");
    return;
  }
  let stop = null;
  x = 0;
  for (let i = block.startidx; i <= block.stopidx; i++) {
    const r = block.rglst[i];
    if (r.chr != gm.chr) {
      x += r.width + block.regionspace;
      continue;
    }
    const a = Math.max(r.start, gm.start), b = Math.min(r.stop, gm.stop);
    if (a < b) {
      stop = x + (r.reverse ? r.stop - a : b - r.start) * block.exonsf;
    }
    x += r.width + block.regionspace;
  }
  if (stop == null) {
    console.log("should not happen: stop position not found");
    tkg.append("text").attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("font-size", Math.min(15, h)).attr("x", block.width / 2).attr("y", h / 2).text(gm.name + " not in view range");
    return;
  }
  const startinvr = start;
  const stopinvr = stop;
  tkg.append("line").attr("x1", startinvr).attr("y1", h / 2).attr("x2", stopinvr).attr("y2", h / 2).attr("stroke", linecolor).attr("shape-rendering", "crispEdges");
  const eboxes = [];
  const thinlst = [];
  if (block.gmmode != gmmode2.protein) {
    if (gm.utr5) {
      thinlst.push(...gm.utr5);
    }
    if (gm.utr3) {
      thinlst.push(...gm.utr3);
    }
    if (gm.exon && !gm.coding) {
      thinlst.push(...gm.exon);
    }
    for (const e of thinlst) {
      x = 0;
      for (let i = block.startidx; i <= block.stopidx; i++) {
        const r = block.rglst[i];
        if (r.chr != gm.chr) {
          x += r.width + block.regionspace;
          continue;
        }
        const start2 = Math.max(r.start, e[0]), stop2 = Math.min(r.stop, e[1]);
        if (start2 >= stop2) {
          x += r.width + block.regionspace;
          continue;
        }
        const b = tkg.append("rect").attr("x", x + (r.reverse ? r.stop - stop2 : start2 - r.start) * block.exonsf).attr("y", thinpad).attr("width", Math.max(1, (stop2 - start2) * block.exonsf)).attr("height", h - thinpad * 2).attr("fill", tk.noncodingcolor);
        eboxes.push({ b, r, start: start2, stop: stop2 });
      }
    }
  }
  if (gm.pdomains) {
    gm.pdomains.sort((a, b) => b.stop - b.start - (a.stop - a.start));
  }
  let viewcodingstartpx = null, viewcodingstart = null, viewcodingstoppx = null, viewcodingstop = null;
  if (gm.coding) {
    for (let ei = 0; ei < gm.coding.length; ei++) {
      const e = gm.coding[ei];
      x = 0;
      for (let ri = block.startidx; ri <= block.stopidx; ri++) {
        const r = block.rglst[ri];
        if (r.chr != gm.chr) {
          x += r.width + block.regionspace;
          continue;
        }
        const start2 = Math.max(r.start, e[0]), stop2 = Math.min(r.stop, e[1]);
        if (start2 >= stop2) {
          x += r.width + block.regionspace;
          continue;
        }
        const boxstart = x + (r.reverse ? r.stop - stop2 : start2 - r.start) * block.exonsf;
        const boxwidth = Math.max(1, (stop2 - start2) * block.exonsf);
        if (viewcodingstartpx == null) {
          viewcodingstartpx = boxstart;
          viewcodingstart = start2;
          viewcodingstop = stop2;
        } else {
          viewcodingstart = Math.min(start2, viewcodingstart);
          viewcodingstop = Math.max(stop2, viewcodingstop);
        }
        viewcodingstoppx = boxstart + boxwidth;
        const b = tkg.append("rect").attr("x", boxstart).attr("width", boxwidth).attr("height", h).attr("fill", "white");
        eboxes.push({ b, r, start: start2, stop: stop2 });
        if (gm.pdomains) {
          let exoncdsstart = 0;
          for (let j = 0; j < ei; j++) {
            exoncdsstart += gm.coding[j][1] - gm.coding[j][0];
          }
          const cdsstart = exoncdsstart + (r.reverse ? e[1] - stop2 : start2 - e[0]);
          const cdsstop = exoncdsstart + (r.reverse ? e[1] - start2 : stop2 - e[0]);
          for (const domain of gm.pdomains) {
            if (gm.domain_hidden && domainkey(domain) in gm.domain_hidden) {
              continue;
            }
            const dstart = Math.max(cdsstart, (domain.start - 1) * 3);
            const dstop = Math.min(cdsstop, domain.stop * 3);
            if (dstart < dstop) {
              const rect = tkg.append("rect").attr("x", boxstart + (dstart - cdsstart) * block.exonsf).attr("width", Math.max(1, (dstop - dstart) * block.exonsf)).attr("height", h).attr("fill", domain.color);
              if (domain.group == "PEPTIDE EVIDENCE") {
                rect.attr("fill-opacity", 0.35);
              }
            }
          }
        }
        if (block.gmmode != gmmode2.protein && block.gmmode != gmmode2.exononly) {
          if (start2 == e[0]) {
            const _x = boxstart + (r.reverse ? boxwidth : 0);
            tkg.append("line").attr("x1", _x).attr("x2", _x).attr("y2", h).attr("stroke", linecolor);
          }
          if (stop2 == e[1]) {
            const _x = boxstart + (r.reverse ? 0 : boxwidth);
            tkg.append("line").attr("x1", _x).attr("x2", _x).attr("y2", h).attr("stroke", linecolor);
          }
          tkg.append("line").attr("x1", boxstart).attr("x2", boxstart + boxwidth).attr("stroke", linecolor);
          tkg.append("line").attr("x1", boxstart).attr("x2", boxstart + boxwidth).attr("y1", h).attr("y2", h).attr("stroke", linecolor);
        }
      }
    }
  }
  if (block.gmmode == gmmode2.exononly || block.gmmode == gmmode2.protein) {
    if (viewcodingstartpx != null && viewcodingstoppx != null) {
      tkg.append("line").attr("x1", viewcodingstartpx).attr("x2", viewcodingstoppx).attr("stroke", linecolor);
      tkg.append("line").attr("x1", viewcodingstartpx).attr("x2", viewcodingstoppx).attr("y1", h).attr("y2", h).attr("stroke", linecolor);
      const reverse = gm.strand == "-";
      if (viewcodingstart == gm.codingstart) {
        tkg.append("line").attr("x1", reverse ? viewcodingstoppx : viewcodingstartpx).attr("x2", reverse ? viewcodingstoppx : viewcodingstartpx).attr("y2", h).attr("stroke", linecolor);
      }
      if (viewcodingstop == gm.codingstop) {
        tkg.append("line").attr("x1", reverse ? viewcodingstartpx : viewcodingstoppx).attr("x2", reverse ? viewcodingstartpx : viewcodingstoppx).attr("y2", h).attr("stroke", linecolor);
      }
    }
    for (let i = block.startidx; i < block.stopidx; i++) {
      const r = block.rglst[i];
      if (r.chr != gm.chr) continue;
      x = 0;
      for (let j = block.startidx; j < i; j++) {
        x += block.rglst[j].width + block.regionspace;
      }
      let thin = true;
      if (gm.coding) {
        if (r.reverse) {
          thin = r.start <= gm.codingstart || r.start >= gm.codingstop;
        } else {
          thin = r.stop <= gm.codingstart || r.stop >= gm.codingstop;
        }
      }
      tkg.append("line").attr("class", exonboundaryclass).attr("x1", x + r.width + block.regionspace / 2).attr("x2", x + r.width + block.regionspace / 2).attr("y1", thin ? thinpad : 0).attr("y2", h - (thin ? thinpad : 0)).attr("stroke", linecolor).attr("stroke-dasharray", "4,2").attr("shape-rendering", "crispEdges").attr("stroke-opacity", tk.exonboundaryhide ? 0 : 1);
    }
  }
  const showntseq = block.exonsf >= 6;
  if (gm.coding && (block.gmmode == gmmode2.protein || block.gmmode == gmmode2.exononly || block.gmmode == gmmode2.splicingrna)) {
    const showaaseq = block.exonsf >= 2;
    const rowh = (h - 2) / 3;
    let utr5len;
    if (block.gmmode == gmmode2.protein) {
      utr5len = 0;
    } else {
      utr5len = gm.utr5 ? gm.utr5.reduce((a, b) => a + b[1] - b[0], 0) : 0;
    }
    const aadomain = [], aarange = [];
    for (let i = block.startidx; i <= block.stopidx; i++) {
      const r = block.rglst[i];
      if (r.chr != gm.chr) {
        continue;
      }
      x = 0;
      for (let j = block.startidx; j < i; j++) {
        x += block.rglst[j].width + block.regionspace;
      }
      const rstartexonbp = block.regioncumlen(i);
      const rstopexonbp = rstartexonbp + r.stop - r.start;
      if (rstartexonbp >= utr5len + gm.cdslen || rstopexonbp <= utr5len) {
        continue;
      }
      let cdsstart, pxstart;
      if (rstartexonbp < utr5len) {
        cdsstart = 0;
        pxstart = (utr5len - rstartexonbp) * block.exonsf;
      } else {
        cdsstart = rstartexonbp - utr5len;
        pxstart = 0;
      }
      const codonNtOffset = gm.startCodonFrame ? 3 - gm.startCodonFrame : 0;
      const cdsstop = Math.min(gm.cdslen, rstopexonbp - utr5len);
      aadomain.push(1 + Math.floor(cdsstart / 3));
      aarange.push(x + pxstart + block.exonsf * (cdsstart % 3 == 0 ? 1.5 : cdsstart % 3 == 1 ? 0.5 : -0.5));
      aadomain.push(1 + Math.floor(cdsstop / 3));
      aarange.push(x + pxstart + (cdsstop - cdsstart) * block.exonsf);
      if (showntseq) {
        for (let j = cdsstart; j < cdsstop; j++) {
          const j2 = j - codonNtOffset;
          if (Math.floor(j2 / 3) % 2 == 0) {
            tkg.append("rect").attr("x", x + pxstart + (j - cdsstart) * block.exonsf).attr("width", block.exonsf).attr("height", rowh * 2).attr("fill", "black").attr("fill-opacity", 0.1);
          }
          tkg.append("text").text(gm.cdseq[j]).attr("font-size", rowh).attr("dominant-baseline", "central").attr("text-anchor", "middle").attr("fill", "black").attr("x", x + pxstart + (j - cdsstart + 0.5) * block.exonsf).attr("y", 2 + rowh / 2).attr("font-family", "Courier");
        }
      }
      if (cdsstart % 3 == 2) {
        cdsstart++;
        pxstart += block.exonsf;
      }
      if (showaaseq) {
        for (let j = cdsstart; j < cdsstop; j++) {
          const j2 = j - codonNtOffset;
          if (j2 % 3 != 1) {
            continue;
          }
          tkg.append("text").text(gm.aaseq[Math.floor(j2 / 3)]).attr("font-size", rowh).attr("font-weight", "bold").attr("fill", "black").attr("dominant-baseline", showntseq ? "central" : "auto").attr("text-anchor", "middle").attr("x", x + pxstart + (j - cdsstart + 0.5) * block.exonsf).attr("y", h / 2).attr("font-family", "Courier");
        }
      }
    }
    if (aadomain.length && !tk.noCodonNumberInsideBox) {
      const scale = linear().domain(aadomain).range(aarange);
      axisstyle({
        axis: tkg.append("g").attr("transform", "translate(0," + (showaaseq ? showntseq ? rowh * 2 : h / 2 : h / 2) + ")").call(axisBottom().scale(scale).tickSize(0).tickFormat(format("d"))),
        color: "black",
        showline: false,
        fontsize: rowh
      });
    }
  }
  if (showntseq && gm.genomicseq) {
    const rowh = (h - 2) / 3;
    for (const e of thinlst) {
      x = 0;
      for (let i = block.startidx; i <= block.stopidx; i++) {
        const r = block.rglst[i];
        if (r.chr != gm.chr) {
          x += r.width + block.regionspace;
          continue;
        }
        const start2 = Math.max(r.start, e[0]), stop2 = Math.min(r.stop, e[1]);
        if (start2 >= stop2) {
          x += r.width + block.regionspace;
          continue;
        }
        for (let j = start2; j < stop2; j++) {
          let nt = gm.genomicseq[j - gm.start];
          if (r.reverse) {
            nt = basecompliment(nt);
          }
          tkg.append("text").text(nt).attr("font-size", rowh).attr("dominant-baseline", "central").attr("text-anchor", "middle").attr("fill", "black").attr("font-family", "Courier").attr(
            "x",
            x + (r.reverse ? (r.stop - stop2) * block.exonsf + (stop2 - start2) * block.exonsf - (j - start2 + 0.5) * block.exonsf : (start2 - r.start) * block.exonsf + (j - start2 + 0.5) * block.exonsf)
          ).attr("y", h / 2);
        }
      }
    }
  }
  for (const e of eboxes) {
    tkg.append("rect").attr("x", e.b.attr("x")).attr("y", e.b.attr("y")).attr("width", e.b.attr("width")).attr("height", e.b.attr("height")).attr("fill", "#858585").attr("fill-opacity", 0).on("mouseover", (event) => event.target.setAttribute("fill-opacity", 0.2)).on("mousemove", (event) => coord2legend(tk, event, e.r, e.start, e.stop, gm, block, h)).on("mouseout", (event) => {
      event.target.setAttribute("fill-opacity", 0);
      tk.tktip.hide();
    });
  }
}
function moveisoform(gm, block, y0, height) {
  const body = select(document.body);
  body.on("mousemove", (event) => {
    const dy = event.clientY - y0;
    gm.__tkg.attr("transform", "translate(0," + (gm.__tky + dy) + ")");
    let gmidx = 0;
    for (let i = 0; i < block.allgm.length; i++) {
      if (block.allgm[i].isoform == gm.isoform) {
        gmidx = i;
        break;
      }
    }
    if (dy < 0 && gmidx > 0) {
      let t2idx = gmidx - 1, t2 = block.allgm[t2idx];
      while (t2.hidden) {
        t2idx--;
        if (t2idx < 0) {
          return;
        }
        t2 = block.allgm[t2idx];
      }
      if (!t2) {
        return;
      }
      if (-dy >= height) {
        block.allgm[t2idx] = gm;
        block.allgm[gmidx] = t2;
        gm.__tky = t2.__tky;
        t2.__tky += height;
        t2.__tkg.transition().attr("transform", "translate(0," + t2.__tky + ")");
        y0 = event.clientY;
      }
    } else if (dy > 0 && gmidx < block.allgm.length - 1) {
      let t2idx = gmidx + 1, t2 = block.allgm[t2idx];
      while (t2.hidden) {
        t2idx++;
        if (t2idx >= block.allgm.length) {
          return;
        }
        t2 = block.allgm[t2idx];
      }
      if (!t2) {
        return;
      }
      if (dy >= height) {
        block.allgm[t2idx] = gm;
        block.allgm[gmidx] = t2;
        t2.__tky = gm.__tky;
        gm.__tky += height;
        t2.__tkg.transition().attr("transform", "translate(0," + t2.__tky + ")");
        y0 = event.clientY;
      }
    }
  });
  body.on("mouseup", () => {
    gm.__tkg.transition().attr("transform", "translate(0," + gm.__tky + ")");
    body.on("mousemove", null).on("mouseup", null);
  });
}
function coord2legend(tk, event, r, start, stop, gm, block, h) {
  tk.tktip.clear();
  const table = table2col({ holder: tk.tktip.d, margin: "0px" });
  const a = event.target.getBoundingClientRect();
  const x = event.clientX - a.left;
  let pos;
  if (r.reverse) {
    pos = stop - Math.ceil(x / block.exonsf);
  } else {
    pos = start + Math.floor(x / block.exonsf);
  }
  const p = genomic2gm(pos, gm);
  if (p.atexon) table.addRow("Exon", p.atexon);
  if (p.atutr5) table.addRow("5' UTR", p.atutr5.off + " bp");
  else if (p.atutr3) table.addRow("3' UTR", p.atutr3.off + " bp");
  else if (p.aapos) table.addRow("AA", p.aapos + " aa");
  if (p.rnapos) table.addRow("RNA", p.rnapos + " bp");
  table.addRow(gm.chr, pos + 1);
  if (p.aapos && gm.pdomains) {
    table.table.style("margin-bottom", "5px");
    for (const d of gm.pdomains) {
      if (gm.domain_hidden && domainkey(d) in gm.domain_hidden) continue;
      if (d.start <= p.aapos && d.stop >= p.aapos) {
        const row = tk.tktip.d.append("div");
        row.append("span").style("background-color", d.color).html("&nbsp;&nbsp;");
        row.append("span").html("&nbsp;" + d.name);
        if (d.description) {
          row.append("span").style("font-size", ".7em").html("&nbsp;" + (d.description.length > 30 ? d.description.substring(0, 20) + " ..." : d.description));
        }
      }
    }
  }
  tk.tktip.show(event.clientX, gm.__tkg.node().getBoundingClientRect().top + h - 10);
}
var domainLinks = [
  {
    key: "CDD",
    makelink: (domaintype) => `https://www.ncbi.nlm.nih.gov/Structure/cdd/cddsrv.cgi?uid=${domaintype.CDD}`
  },
  {
    key: "Pfam",
    makelink: (domaintype) => `https://www.ebi.ac.uk/interpro/entry/pfam/PF${domaintype.Pfam.substr(4)}`
  },
  {
    key: "SMART",
    makelink: (domaintype) => `https://smart.embl.de/smart/do_annotation.pl?BLAST=DUMMY&DOMAIN=${domaintype.SMART.substr(5)}`
  },
  {
    key: "COG",
    makelink: (domaintype) => `https://www.ncbi.nlm.nih.gov/Structure/cdd/cddsrv.cgi?uid=${domaintype.COG}`
  },
  {
    key: "PRK",
    makelink: (domaintype) => `https://www.ncbi.nlm.nih.gov/proteinclusters?term=${domaintype.PRK}`
  },
  {
    key: "pmid",
    // may support comma-joined ids
    makelink: (domaintype) => `https://pubmed.ncbi.nlm.nih.gov/${domaintype.pmid}/`,
    txt: (domaintype) => `PubMed ${domaintype.pmid}`
  },
  {
    key: "url",
    makelink: (domaintype) => domaintype.url,
    txt: () => "Reference"
  }
];
async function domainlegend(tk, block) {
  if (!block.legend || !block.legend.holder) {
    return;
  }
  if (!block.usegm) {
    return;
  }
  if (!tk.tr_legend) {
    const [tr, td] = legend_newrow(block, "PROTEIN");
    tk.tr_legend = tr;
    tk.td_legend = td;
  }
  tk.td_legend.selectAll("*").remove();
  if (!tk.legendrows_extra) tk.legendrows_extra = /* @__PURE__ */ new Map();
  for (const [label, obj] of tk.legendrows_extra) {
    obj.tr.remove();
    tk.legendrows_extra.delete(label);
  }
  const domainTypes = getdomaintypes(block.usegm);
  const menuOptions = [
    {
      label: "Hide",
      hide: (d) => block.usegm.domain_hidden && block.usegm.domain_hidden[d.key],
      callback: (d) => {
        for (const m of block.allgm) {
          if (!m.domain_hidden) m.domain_hidden = {};
          m.domain_hidden[d.key] = 1;
        }
      }
    },
    {
      label: "Show",
      hide: (d) => !(block.usegm.domain_hidden && block.usegm.domain_hidden[d.key]),
      callback: (d) => {
        for (const m of block.allgm) {
          if (m.domain_hidden) delete m.domain_hidden[d.key];
        }
      }
    },
    {
      label: "Show All",
      hide: () => !(block.usegm.domain_hidden && Object.keys(block.usegm.domain_hidden).length),
      callback: () => {
        for (const m of block.allgm) {
          m.domain_hidden = {};
        }
      }
    },
    {
      label: "Show only",
      hide: () => {
        const hiddenCount = block.usegm.domain_hidden ? Object.keys(block.usegm.domain_hidden).length : 0;
        return hiddenCount == domainTypes.length - 1;
      },
      callback: (d) => {
        for (const m of block.allgm) {
          if (!m.domain_hidden) m.domain_hidden = {};
          delete m.domain_hidden[d.key];
          for (const c of domainTypes) {
            if (c.key != d.key) m.domain_hidden[c.key] = 1;
          }
        }
      }
    }
  ];
  const renderTypes = (td, types) => {
    const legendRows = td.selectAll("div.sjpp-domain-legend-item").data(types).enter().append("div").classed("sjpp-domain-legend-item", true).style("margin", block.legend.vpad + " 0px 8px 0px");
    legendRows.append("span").style("padding", "5px 0px").style("margin-right", "10px");
    const clickableRow = legendRows.append("span").classed("sja_clb", true);
    const colorbox = clickableRow.append("span").style("background-color", (d) => block.usegm.domain_hidden && block.usegm.domain_hidden[d.key] ? "transparent" : d.fill).html("&nbsp;&nbsp;&nbsp;").style("margin-right", "10px");
    clickableRow.append("span").text((d) => d.name).style("text-decoration", (d) => block.usegm.domain_hidden && block.usegm.domain_hidden[d.key] ? "line-through" : "none").style("color", default_text_color).style("margin-right", "10px");
    clickableRow.append("span").text((d) => d.description).style("text-decoration", (d) => block.usegm.domain_hidden && block.usegm.domain_hidden[d.key] ? "line-through" : "none").style("color", default_text_color).style("font-size", ".7em").style("margin-right", "10px");
    clickableRow.on("click", async (event, domaintype) => {
      block.tip.clear().showunder(event.target);
      await block.tip.d.selectAll("div").data(menuOptions.filter((o) => !o.hide(domaintype))).enter().append("div").style("border-radius", "0px").classed("sja_menuoption", true).text((o) => o.label).on("click", (event2, option) => {
        event2.stopPropagation();
        option.callback(domaintype);
        block.tip.hide();
        domainlegend(tk, block);
        gmtkrender(tk, block);
      });
      if (!(block.usegm.domain_hidden && block.usegm.domain_hidden[domaintype.key])) {
        block.tip.d.append("div").text("Color: ").style("margin", "10px").append("input").attr("type", "color").attr("value", domaintype.fill).style("margin-left", "5px").on("change", (event2) => {
          domaintype.fill = event2.target.value;
          for (const p of block.allgm) {
            p.pdomains.filter((pd) => domainkey(pd) == domaintype.key).forEach((i) => i.color = event2.target.value);
          }
          block.tip.hide();
          domainlegend(tk, block);
          gmtkrender(tk, block);
        });
      }
    });
    legendRows.append("span").each(function(domaintype) {
      const holder = select(this);
      for (const link of domainLinks) {
        if (domaintype[link.key]) {
          holder.append("a").attr("href", link.makelink(domaintype)).attr("target", "_blank").text(link.txt ? link.txt(domaintype) : link.key).style("font-size", ".7em").style("padding-right", "10px");
        }
      }
    });
  };
  const groups = /* @__PURE__ */ new Map();
  groups.set("PROTEIN", []);
  for (const d of domainTypes) {
    const g = d.group || "PROTEIN";
    if (!groups.has(g)) groups.set(g, []);
    groups.get(g).push(d);
  }
  const groupOrder = ["PROTEIN", "sORF FEATURES", "PEPTIDE EVIDENCE"];
  const orderedGroups = [...groups.entries()].sort((a, b) => {
    const ia = groupOrder.indexOf(a[0]);
    const ib = groupOrder.indexOf(b[0]);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });
  for (const [label, types] of orderedGroups) {
    if (label == "PROTEIN") {
      renderTypes(tk.td_legend, types);
    } else {
      const [tr, td] = legend_newrow(block, label);
      tk.legendrows_extra.set(label, { tr, td });
      renderTypes(td, types);
    }
  }
  if (block.usegm.coding && block.usegm.coding.length > 0) {
    let displayUI = false;
    const addProteinBtn = tk.td_legend.append("div").style("margin-top", "10px");
    const proteinDomainUI = tk.td_legend.append("div").style("display", "none");
    customdomainmakeui(block, tk, proteinDomainUI);
    const btn = addProteinBtn.append("div").style("display", "inline-block").classed("sja_menuoption", true).style("font-size", ".8em").html(displayUI ? "&#9650; Add protein domain" : "&#9660; add protein domain").on("click", () => {
      displayUI = !displayUI;
      proteinDomainUI.style("display", displayUI ? "block" : "none");
      btn.html(displayUI ? "&#9650; add protein domain" : "&#9660; add protein domain");
    });
  }
}
var idIncrement = 0;
function getId() {
  return `sjpp-customdomainui-${idIncrement++}`;
}
function customdomainmakeui(block, tk, proteinDomainUI) {
  const wrapper = proteinDomainUI.style("padding", "20px");
  const textAreaId = getId();
  wrapper.append("label").attr("for", textAreaId).html(`Add domains for ${block.usegm.name} <span style="font-size:.8em">${block.usegm.isoform}</span>`);
  const lst = getdomaintypes(block.usegm);
  const customd = [];
  for (const d of lst) {
    if (d.iscustom) customd.push(d);
  }
  if (customd.length > 0) {
    const div = wrapper.append("div").style("margin", "20px 0px");
    div.append("div").text("Click to remove a domain").style("font-size", ".8em").style("margin-bottom", "5px");
    for (const i of customd) {
      const row = div.append("div").classed("sja_menuoption", true);
      row.append("div").style("background-color", i.fill).style("border", "solid 1px " + i.stroke).style("display", "inline-block").style("margin-right", "5px").style("padding", "1px 2px").html("&nbsp;");
      row.append("div").style("display", "inline-block").text(i.name);
      row.on("click", () => {
        row.remove();
        const lst2 = [];
        for (const d of block.usegm.pdomains) {
          if (d.iscustom && d.name == i.name) continue;
          lst2.push(d);
        }
        block.usegm.pdomains = lst2;
        gmtkrender(tk, block);
        domainlegend(tk, block);
      });
    }
  }
  wrapper.append("p").style("font-size", ".9em").html('<span style="font-size:.8em;color:#000">EXAMPLE</span>&nbsp;&nbsp;domain_name ; 100 200 ; red');
  const ta = wrapper.append("textarea").attr("id", textAreaId).attr("rows", 5).attr("cols", 30);
  const row1 = wrapper.append("div").style("margin-top", "5px");
  const select2 = row1.append("select");
  select2.append("option").text("Codon position");
  select2.append("option").text("mRNA position");
  select2.append("option").text("Genomic position");
  row1.append("button").text("Submit").style("margin-left", "5px").on("click", () => {
    const v = ta.property("value");
    if (v == "") return;
    errdiv.style("display", "none");
    const lines = v.trim().split("\n");
    for (const line of lines) {
      const l = line.split(";");
      if (l.length != 3) return err("invalid line: " + line);
      const t = l[1].trim().split(" ");
      if (t.length != 2) return err("position requires start and stop: " + line);
      const a = Number.parseInt(t[0]);
      const b = Number.parseInt(t[1]);
      if (Number.isNaN(a) || Number.isNaN(b)) return err("invalid position value: " + line);
      let start, stop;
      switch (select2.node().selectedIndex) {
        case 0:
          start = a;
          stop = b;
          break;
        case 1:
          let x = rna2gmcoord(a, block.usegm);
          if (x == null) return err("cannot map RNA position " + a + " to gene model");
          start = genomic2gm(x, block.usegm).aapos;
          x = rna2gmcoord(b, block.usegm);
          if (x == null) return err("cannot map RNA position " + b + " to gene model");
          stop = genomic2gm(x, block.usegm).aapos;
          break;
        default:
          const a1 = genomic2gm(a, block.usegm).aapos;
          const a2 = genomic2gm(b, block.usegm).aapos;
          start = Math.min(a1, a2);
          stop = Math.max(a1, a2);
      }
      const color = l[2].trim().startsWith("#") ? l[2].trim() : rgb(l[2].trim()).formatHex();
      block.usegm.pdomains.push({
        iscustom: true,
        name: l[0].trim(),
        color,
        start,
        stop
      });
    }
    proteinDomainUI.style("display", "none");
    gmtkrender(tk, block);
    domainlegend(tk, block);
  });
  row1.append("button").text("Clear").style("margin-left", "5px").on("click", () => ta.property("value", ""));
  const errdiv = wrapper.append("div").style("margin-top", "10px").style("display", "none");
  const err = (m) => {
    errdiv.style("display", "block");
    sayerror(errdiv, m);
  };
  wrapper.append("div").style("color", "#000").style("margin-top", "20px").html(
    `One protein domain per line.<br>
Each line has three fields joined by semicolon:
<ol>
  <li>Name, text with space, no semicolon.</li>
  <li>Range, two integers joined by space.</li>
  <li>Color, e.g. red, #FF0000, rgb(255,0,0).</li>
</ol>`
  );
}

// src/block.mds.junction.adaptor.js
var valuePerSample = {
  key: "percentage",
  label: "Percentage",
  cutoffValueLst: [
    { side: ">", value: 5, label: ">5%" },
    { side: ">", value: 10, label: ">10%" },
    { side: ">", value: 20, label: ">20%" },
    { side: ">", value: 30, label: ">30%" },
    { side: ">", value: 40, label: ">40%" }
  ]
};
function mdsjunctionfromtemplate(tk, template) {
  if (template.axisheight) {
    const v = Number.parseInt(template.axisheight);
    if (Number.isNaN(v)) return "invalid value for axisheight";
    tk.axisheight = v;
  } else {
    tk.axisheight = 200;
  }
  if (template.legheight) {
    const v = Number.parseInt(template.legheight);
    if (Number.isNaN(v)) return "invalid value for legheight";
    tk.legheight = v;
  } else {
    tk.legheight = 50;
  }
  if (template.neckheight) {
    const v = Number.parseInt(template.neckheight);
    if (Number.isNaN(v)) return "invalid value for neckheight";
    tk.neckheight = v;
  } else {
    tk.neckheight = 50;
  }
  tk.height_main = tk.toppad + tk.axisheight + tk.legheight + tk.neckheight + tk.bottompad;
  tk.yscaleUseLog = template.yscaleUseLog != void 0 ? template.yscaleUseLog : true;
  if (tk.iscustom) {
    tk.mds = {};
    if (template.infoFilter) {
      if (!template.infoFilter.lst) return ".lst missing from infoFilter";
      tk.infoFilter = { lst: [] };
      for (const i of template.infoFilter.lst) {
        if (!i.key) return ".key missing from an item of .infoFilter.lst";
        if (!i.label) i.label = i.key;
        if (!i.categories) return ".categories missing from an item of .infoFilter.lst";
        const o = {
          key: i.key,
          label: i.label,
          categories: {},
          hiddenCategories: {}
        };
        for (const k in i.categories) {
          o.categories[k] = i.categories[k];
        }
        if (i.hiddenCategories) {
          for (const k in i.hiddenCategories) {
            o.hiddenCategories[k] = 1;
          }
        }
        tk.infoFilter.lst.push(o);
      }
    } else {
      tk.infoFilter = {
        lst: [
          {
            key: "type",
            label: "Type",
            categories: {
              canonical: {
                label: "Canonical",
                color: "#0C72A8"
              },
              exonskip: {
                label: "Exon skipping",
                color: "#D14747",
                valuePerSample
              },
              exonaltuse: {
                label: "Exon alternative usage",
                color: "#E69525",
                valuePerSample
              },
              a5ss: {
                label: "Alternative 5' splice site",
                color: "#476CD1",
                valuePerSample
              },
              a3ss: {
                label: "Alternative 3' splice site",
                color: "#47B582",
                valuePerSample
              },
              Unannotated: {
                label: "Not annotated",
                color: "#787854"
              }
            },
            hiddenCategories: {
              // in custom track, show all junctions by default
              //Unannotated: 1
            }
          }
        ]
      };
    }
  }
  return null;
}
function mdsjunctionmaketk(tk, block) {
  tk.leftaxis = tk.gleft.append("g");
  tk.tktip.d.style("padding", "8px");
  tk.subTracks = [];
  tk.uninitialized = true;
}
function mdsjunctionload(tk, block) {
  import("./block.mds.junction-HLWIWRHF.js").then((module) => {
    module.loadTk(tk, block);
  });
}

// src/block.mds.svcnv.adaptor.js
function mdssvcnvfromtemplate(tk, template) {
  if (tk.file || tk.url) {
    tk.iscustom = true;
  }
  if (template.singlesample) {
    if (!template.singlesample.name) return "singlesample.name missing";
    tk.singlesample = template.singlesample;
  }
  if (template.checkexpressionrank) {
    if (tk.iscustom) {
      if (!template.checkexpressionrank.file && !template.checkexpressionrank.url)
        return "file/url missing for checkexpressionrank in custom track";
    }
    tk.checkexpressionrank = {};
    for (const k in template.checkexpressionrank) {
      tk.checkexpressionrank[k] = template.checkexpressionrank[k];
    }
  }
  tk.gaincolor = template.gaincolor || "#D6683C";
  tk.losscolor = template.losscolor || "#67a9cf";
  tk.lohcolor = template.lohcolor || "#545454";
  return null;
}
function mdssvcnvmaketk(tk, block) {
  tk.uninitialized = true;
}
function mdssvcnvload(tk, block) {
  import("./block.mds.svcnv-MC4YDCYQ.js").then((module) => {
    module.loadTk(tk, block);
  });
}

// src/block.mds.expressionrank.adaptor.js
function mdsexpressionrankfromtemplate(tk, template, block) {
  return null;
}
function mdsexpressionrankmaketk(tk, block) {
  tk.uninitialized = true;
}
function mdsexpressionrankload(tk, block) {
  import("./block.mds.expressionrank-Y7RF44KC.js").then((module) => {
    module.loadTk(tk, block);
  });
}

// mds3/adaptor.js
function mds3_fromtemplate(tk, template) {
  return null;
}
function mds3_maketk(tk, block) {
  tk.uninitialized = true;
}
function mds3_load(tk, block) {
  import("./tk-4KTCDEG4.js").then((_) => {
    _.loadTk(tk, block);
  });
}

// j2/adaptor.js
function j2_fromtemplate(tk, template) {
  return null;
}
function j2_maketk(tk, block) {
  tk.uninitialized = true;
}
function j2_load(tk, block) {
  import("./tk-EQWA7HVH.js").then((_) => {
    _.loadTk(tk, block);
  });
}

// src/block.ds.maketk.js
var hotcolor = "#FFE5E5";
function dsmaketk(tk, block) {
  tk.labyspace = 5;
  tk.leftaxis = tk.gleft.append("g");
  if (!tk.itemlabelname) {
    tk.itemlabelname = "mutation";
  }
  let laby = tk.labyspace + block.labelfontsize;
  const thistip = new Menu({ padding: "none" });
  tk.label_mcount = block.maketklefthandle(tk, laby).on("click", () => {
    label_mcount_fillpane(tk, block, tk.label_mcount, thistip);
  });
  laby += tk.labyspace + block.labelfontsize;
  if (tk.ds.stratify) {
    tk.label_stratify = [];
    const thistip2 = new Menu();
    for (const s of tk.ds.stratify) {
      const strat = JSON.parse(JSON.stringify(s));
      tk.label_stratify.push(strat);
      strat.svglabel = block.maketklefthandle(tk, laby).on("click", () => {
        label_strat_fillpane(tk, block, strat, thistip2);
      });
      laby += tk.labyspace + block.labelfontsize;
    }
  }
  if (tk.ds.iscustom) {
    tk.label_close = block.maketklefthandle(tk, laby).text("Close").on("mousedown", (event) => {
      event.stopPropagation();
      event.preventDefault();
    }).on("click", () => {
      block.deletecustomdsbyname(tk.ds.label);
    });
    laby += tk.labyspace + block.labelfontsize;
  }
  block.setllabel(tk);
  if (tk.ds.vcfinfofilter) {
    tk.vcfinfofilter = tk.ds.vcfinfofilter;
  }
  if (tk.ds.info2table) {
    tk.info2table = tk.ds.info2table;
  }
  if (tk.ds.info2singletable) {
    tk.info2singletable = tk.ds.info2singletable;
  }
  if (tk.ds.itemlabelname) {
    tk.itemlabelname = tk.ds.itemlabelname;
  }
  if (tk.ds.url4variant) {
    tk.url4variant = tk.ds.url4variant;
  }
  if (block.legend && block.legend.holder) {
    let showlegend = false;
    if (tk.populationfrequencyfilter) {
      showlegend = true;
    }
    if (tk.vcfinfofilter) {
      showlegend = true;
    }
    if (tk.ds.cohort && tk.ds.cohort.sampleattribute) {
      showlegend = true;
    }
    if (showlegend) {
      const [tr, td] = legend_newrow(block, tk.name);
      tk.tr_legend = tr;
      tk.td_legend = td;
      if (tk.vcfinfofilter) {
        const err = ctrlui_vcfinfofilter(tk, block);
        if (err) {
          delete tk.vcfinfofilter;
          block.error(tk.name + ": " + err);
        }
        const row = td.append("div").style("margin", "10px").style("display", "none");
        tk.genotype2color = {
          rr: "#ccc",
          ra: "blue",
          aa: "red",
          legend: row
        };
        row.append("span").text("Genotype").style("color", "#858585");
        let s = row.append("span").style("padding-left", "10px");
        s.append("div").style("display", "inline-block").style("background", tk.genotype2color.rr).html("&nbsp;&nbsp;");
        s.append("span").html("&nbsp;Ref/Ref");
        s = row.append("span").style("padding-left", "10px");
        s.append("div").style("display", "inline-block").style("background", tk.genotype2color.ra).html("&nbsp;&nbsp;");
        s.append("span").html("&nbsp;Ref/Alt");
        s = row.append("span").style("padding-left", "10px");
        s.append("div").style("display", "inline-block").style("background", tk.genotype2color.aa).html("&nbsp;&nbsp;");
        s.append("span").html("&nbsp;Alt/Alt");
      }
      if (tk.populationfrequencyfilter) {
        const err = ctrlui_populationfrequency(tk, block);
        if (err) {
          delete tk.populationfrequencyfilter;
          block.error(tk.name + ": " + err);
        }
      }
      if (tk.ds.cohort && tk.ds.cohort.sampleattribute) {
        const err = ctrlui_sampleattribute(tk, block);
        if (err) {
          delete tk.ds.cohort.sampleattribute;
          block.error(tk.name + ": " + err);
        }
      }
    }
  }
}
function mlstfilter(tk, block) {
  const lst = [];
  for (const m of tk.mlst) {
    if (block.legend) {
      if (block.legend.mclasses.has(m.class) && block.legend.mclasses.get(m.class).hidden) continue;
      if (block.legend.morigins.has(m.origin) && block.legend.morigins.get(m.origin).hidden) continue;
    }
    lst.push(m);
  }
  return lst;
}
function downloadmlst(tk, block) {
  const mlst = mlstfilter(tk, block);
  const exported = [];
  if (tk.ds.id2vcf) {
    const txt = [];
    for (const vcfid in tk.ds.id2vcf) {
      const lst2 = [];
      for (const m of mlst) {
        if (m.vcfid == vcfid) lst2.push(m);
      }
      if (lst2.length == 0) continue;
      const vcf = tk.ds.id2vcf[vcfid];
      txt.push("CHROM	POS	REF	ALT	INFO-locus	INFO-altAllele	class	name");
      for (const m of lst2) {
        const info = [];
        if (m.info) {
          for (const k in m.info) info.push(k + "=" + m.info[k]);
        }
        const altinfo = [];
        if (m.altinfo) {
          for (const k in m.altinfo) altinfo.push(k + "=" + m.altinfo[k]);
        }
        txt.push(
          `${m.chr}	${m.pos}	${m.ref}	${m.alt}	${info.join(";")}	${altinfo.join(";")}	${mclass[m.class].label}	${m.mname}`
        );
      }
    }
    exported.push({ text: txt.join("\n") });
  } else {
    const dt2lst = /* @__PURE__ */ new Map();
    for (const m of mlst) {
      if (!dt2lst.has(m.dt)) {
        dt2lst.set(m.dt, []);
      }
      dt2lst.get(m.dt).push(m);
    }
    for (const [dt, mlst2] of dt2lst) {
      let atlst = null;
      switch (dt) {
        case dtsnvindel:
          if (!tk.snvindelattr) {
            runtimeattr_snvindel(tk, mlst2);
          }
          atlst = tk.snvindelattr;
          break;
        case dtsv:
        case dtfusionrna:
          if (!tk.svattr) {
            runtimeattr_sv(tk, mlst2);
          }
          atlst = tk.svattr;
          break;
        case dtitd:
          if (!tk.itdattr) {
            runtimeattr_itd(tk, mlst2);
          }
          atlst = tk.itdattr;
          break;
        case dtnloss:
        case dtcloss:
          if (!tk.truncattr) {
            runtimeattr_trunc(tk, mlst2);
          }
          atlst = tk.truncattr;
          break;
        case dtdel:
          if (!tk.delattr) {
            runtimeattr_del(tk, mlst2);
          }
          atlst = tk.delattr;
          break;
        case dtcnv:
          break;
      }
      if (!atlst) {
        continue;
      }
      const head = [];
      for (const a of atlst) {
        if (a.lst) {
          for (const b of a.lst) {
            if (b.ismaf) {
              head.push(b.label + " mutant allele fraction");
            } else {
              head.push(b.label);
            }
          }
        } else {
          if (a.ismaf) {
            head.push(a.label + " mutant allele fraction");
          } else {
            head.push(a.label);
          }
        }
      }
      const content = [head.join("	")];
      for (const m of mlst2) {
        const lst = [];
        for (const a of atlst) {
          if (a.lst) {
            for (const b of a.lst) {
              if (b.ismaf) {
                const v = b.get(m);
                if (v && Number.isFinite(v.f)) {
                  lst.push(v.f.toFixed(2));
                } else {
                  lst.push("n/a");
                }
              } else {
                lst.push(b.get(m));
              }
            }
          } else {
            if (a.ismaf) {
              const v = a.get(m);
              if (v && Number.isFinite(v.f)) {
                lst.push(v.f.toFixed(2));
              } else {
                lst.push("n/a");
              }
            } else {
              lst.push(a.get(m));
            }
          }
        }
        content.push(lst.join("	"));
      }
      exported.push({
        label: dt2label[dt],
        text: content.join("\n")
      });
    }
  }
  export_data(tk.ds.label, exported);
}
function getmlstattrnames(tk) {
  const skip = /* @__PURE__ */ new Set([
    "__x",
    "isrim1",
    "isrim2",
    "aapos",
    "alt",
    "chr",
    "class",
    "dt",
    "isoform",
    "mname",
    "origin",
    "pos",
    "ref",
    "rnapos",
    "rnaposition",
    "gene",
    "rnaduplength",
    "rnadellength"
  ]);
  if (tk.ds.cohort && tk.ds.cohort.levels) {
    for (const l of tk.ds.cohort.levels) {
      skip.add(l.k);
      if (l.full) {
        skip.add(l.full);
      }
    }
  }
  const attrnames = /* @__PURE__ */ new Set();
  for (const m of tk.mlst) {
    for (const k in m) {
      if (skip.has(k)) continue;
      const v = m[k];
      if (typeof v == "object") {
        continue;
      }
      attrnames.add(k);
    }
  }
  const low2name = /* @__PURE__ */ new Map();
  for (const i of attrnames) {
    low2name.set(i.toLowerCase(), i);
  }
  const lst = [];
  if (low2name.has("sample")) lst.push(low2name.get("sample"));
  if (low2name.has("samplename")) lst.push(low2name.get("samplename"));
  if (low2name.has("patient")) lst.push(low2name.get("patient"));
  if (low2name.has("patientname")) lst.push(low2name.get("patientname"));
  if (low2name.has("sampletype")) lst.push(low2name.get("sampletype"));
  if (low2name.has("person")) lst.push(low2name.get("person"));
  if (low2name.has("individual")) lst.push(low2name.get("individual"));
  for (const [i, j] of low2name) {
    if (lst.indexOf(j) == -1) {
      lst.push(j);
    }
  }
  return lst;
}
function mlststratifyui(tk, holder, block) {
  const div = holder.append("div").style("margin", "20px");
  const row1 = div.append("div").style("margin-bottom", "5px");
  row1.append("span").style("font-size", ".7em").html("Stratify by&nbsp;&nbsp;");
  const attrnames = getmlstattrnames(tk);
  const select2 = row1.append("select").on("change", () => {
    const sn = select2.node();
    const k = sn.options[sn.selectedIndex].innerHTML;
    freestratify(k, tk, block, resultdiv);
  });
  const resultdiv = div.append("div");
  for (const attrname of attrnames) {
    select2.append("option").text(attrname);
  }
  if (attrnames[0]) {
    freestratify(attrnames[0], tk, block, resultdiv);
  }
}
function freestratify(key, tk, block, div) {
  const map = /* @__PURE__ */ new Map();
  for (const m of tk.mlst) {
    let v = m[key];
    if (v == void 0) {
      continue;
    }
    if (typeof v == "boolean") {
      if (v) {
        v = "true";
      } else {
        v = "false";
      }
    }
    if (map.has(v)) {
      map.get(v).push(m);
    } else {
      map.set(v, [m]);
    }
  }
  const resultlst = [...map];
  resultlst.sort((a, b) => b[1].length - a[1].length);
  div.selectAll("*").remove();
  if (map.size > 10) {
    div.style("height", "200px").style("overflow-y", "scroll").style("resize", "vertical").style("padding", "5px");
  }
  const table = div.append("table").style("border-spacing", "1px").style("border-collapse", "separate").style("font-size", ".8em");
  for (const [v, mlst] of resultlst) {
    const tr = table.append("tr");
    tr.append("td").text(mlst.length).style("text-align", "right");
    const td = tr.append("td").classed("sja_menuoption", true);
    td.text(v);
    td.on("click", () => {
      const thisdsname = tk.ds.label + " - " + key + " - " + v;
      if (block.ownds[thisdsname]) {
        block.deletecustomdsbyname(thisdsname);
      } else {
        const _ds = {
          label: thisdsname,
          bulkdata: {},
          parentname: tk.ds.label,
          iscustom: true,
          sampleselectable: tk.ds.sampleselectable
        };
        _ds.bulkdata[block.usegm.name.toUpperCase()] = mlst;
        block.addchilddsnoload(_ds);
        const childtk = block.block_addtk_template({ type: tkt2.ds, ds: _ds });
        dstkload(childtk, block);
      }
    });
    const td3 = tr.append("td");
    summarizemclass(mlst, td3);
  }
}
function summarizemclass(mlst, holder) {
  const map = /* @__PURE__ */ new Map();
  for (const m of mlst) {
    if (map.has(m.class)) {
      map.set(m.class, map.get(m.class) + 1);
    } else {
      map.set(m.class, 1);
    }
  }
  const lst = [...map];
  lst.sort((a, b) => b[1] - a[1]);
  for (const c of lst) {
    holder.append("span").html(c[1] == 1 ? "&nbsp;" : c[1]).style("background-color", mclass[c[0]].color).classed("sja_mcdot", true);
  }
}
function label_mcount_fillpane(tk, block, handle, tip) {
  tip.clear();
  const holder = tip.d;
  if (!tk.mlst) {
    console.error(".mlst missing for " + tk.name);
    return;
  }
  if (tk.mlst.length == 0) {
    return;
  }
  if (tk.ds.id2vcf) {
  } else {
    if (tk.mlst.length < 1e3) {
      mlststratifyui(tk, holder, block);
    } else {
      holder.append("div").text("Stratify " + tk.mlst.length + " variants").attr("class", "sja_menuoption").on("click", () => {
        holder.selectAll("*").remove();
        mlststratifyui(tk, holder, block);
      });
    }
  }
  if (block.samplecart && tk.ds && tk.ds.sampleselectable) {
    const sampleset = /* @__PURE__ */ new Set();
    for (const m of tk.mlst) {
      if (m.sample) {
        sampleset.add(m.sample);
      }
    }
    block.samplecart.setBtns({
      samplelst: [...sampleset],
      id: block.usegm ? block.usegm.name : "",
      basket: "Gene Mutation",
      container: holder.append("div")
    });
  }
  if (tk.numericmode) {
  } else {
    let hasshown = false;
    for (const i of tk.data) {
      if (i.showmode == 1) {
        hasshown = true;
        break;
      }
    }
    if (hasshown) {
      holder.append("div").text("Fold").attr("class", "sja_menuoption").on("click", () => {
        tip.hide();
        fold_glyph(tk.data, tk);
      });
    } else {
      holder.append("div").text("Expand").classed("sja_menuoption", true).on("click", () => {
        tip.hide();
        settle_glyph(tk, block);
      });
    }
  }
  if (tk.ds.cohort) {
    holder.append("div").text("To sunburst").classed("sja_menuoption", true).on("click", async () => {
      tip.hide();
      const mlst = mlstfilter(tk, block);
      await block_sunburst_default(mlst.length, mlst, 100, tk.height_main / 2, tk, block);
    });
  }
  holder.append("div").text("To table").classed("sja_menuoption", true).on("click", () => {
    const p = holder.node().getBoundingClientRect();
    tip.hide();
    const mlst = mlstfilter(tk, block);
    itemtable({
      mlst,
      pane: true,
      x: p.left,
      y: p.top,
      tk,
      block
    });
  });
  holder.append("div").text("Download").classed("sja_menuoption", true).on("click", () => {
    tip.hide();
    downloadmlst(tk, block);
  });
  tip.showunder(handle.node());
}
function label_strat_fillpane(tk, block, strat, tip) {
  tip.clear();
  const mlst = mlstfilter(tk, block);
  let levels = [];
  if (strat.bycohort) {
    if (!tk.ds || !tk.ds.cohort || !tk.ds.cohort.levels) {
      console.error("some part is missing: tk.ds.cohort.levels");
      return;
    }
    levels = tk.ds.cohort.levels;
  } else {
    if (strat.attr1) {
      levels.push({ label: strat.attr1.label, k: strat.attr1.k });
    }
    if (strat.attr2) {
      levels.push({ label: strat.attr2.label, k: strat.attr2.k });
    }
    if (strat.attr3) {
      levels.push({ label: strat.attr3.label, k: strat.attr3.k });
    }
  }
  const root = stratify()(stratinput(mlst, levels));
  root.sum((i) => i.value);
  const table = tip.d.append("table");
  const tr = table.append("tr").style("font-size", ".9em").style("color", "#858585");
  tr.append("td").text(strat.label.toUpperCase());
  if (strat.bycohort && tk.ds.cohort.root) {
    tr.append("td").text("% TUMOR");
  }
  tr.append("td");
  tr.append("td").text("MUTATIONS");
  root.eachBefore((n) => {
    if (!n.parent) return;
    const thisdsname = tk.ds.label + " - " + n.data.name;
    const tr2 = table.append("tr").classed("sja_clb", true);
    if (block.ownds[thisdsname]) {
      tr2.style("background-color", hotcolor);
    }
    tr2.append("td").style("padding-left", (n.depth - 1) * 15 + "px").html(
      n.data.name + (n.data.full ? '&nbsp;<span style="font-size:.7em;color:#858585">' + n.data.full + "</span>" : "")
    );
    if (strat.bycohort && tk.ds.cohort.root) {
      const td2 = tr2.append("td");
      let cohortsize = 0;
      tk.ds.cohort.root.each((i) => {
        if (i.id == n.id) {
          cohortsize = i.value;
        }
      });
      if (cohortsize == 0) {
        td2.text("not found").style("font-size", ".7em");
      } else {
        fillbar(
          td2,
          { f: n.value / cohortsize, v1: n.value, v2: cohortsize },
          { fillbg: tk.ds.cohort.fbarbg, fill: tk.ds.cohort.fbarfg }
        );
      }
    }
    tr2.append("td").style("text-align", "right").style("font-size", ".8em").text(n.value);
    const td4 = tr2.append("td");
    summarizemclass(n.data.lst, td4);
    tr2.on("click", () => {
      if (block.ownds[thisdsname]) {
        block.deletecustomdsbyname(thisdsname);
        tr2.style("background-color", "transparent");
      } else {
        tr2.style("background-color", hotcolor);
        const _ds = {
          label: thisdsname,
          bulkdata: {},
          parentname: tk.ds.label,
          iscustom: true,
          sampleselectable: tk.ds.sampleselectable
        };
        _ds.bulkdata[block.usegm.name.toUpperCase()] = n.data.lst;
        block.addchilddsnoload(_ds);
        const childtk = block.block_addtk_template({ type: tkt2.ds, ds: _ds });
        dstkload(childtk, block);
      }
    });
  });
  tip.showunder(strat.svglabel.node());
}
function ctrlui_vcfinfofilter(tk, block) {
  const err = validate_vcfinfofilter(tk.vcfinfofilter);
  if (err) return err;
  const obj = tk.vcfinfofilter;
  obj.tip = new Menu({ padding: "0px" });
  if (obj.setidx4mclass != void 0) {
    if (!Number.isInteger(obj.setidx4mclass)) return ".setidx4mclass value should be array index (non-negative integer)";
    const set = obj.lst[obj.setidx4mclass];
    if (!set) return ".setidx4mclass value out of bound";
    if (!set.autocategory) {
      if (!set.categories) return ".setidx4mclass does not point to a categorical set";
    }
  }
  if (obj.setidx4numeric != void 0) {
    if (!Number.isInteger(obj.setidx4numeric))
      return ".setidx4numeric value should be array index (non-negative integer)";
    const set = obj.lst[obj.setidx4numeric];
    if (!set) return ".setidx4numeric value out of bound";
    if (set.categories) return ".setidx4numeric does not point to a numeric set";
  }
  obj.holder = tk.td_legend.append("table").style("border-spacing", "5px");
  for (let i = 0; i < obj.lst.length; i++) {
    const set = obj.lst[i];
    const row = obj.holder.append("tr");
    set.namebutton = row.append("td").text(set.name).attr("class", "sja_clb").style("text-align", "right").on("click", () => {
      let usethisset = true;
      if (set.categories) {
        for (const s2 of obj.lst) {
          if (s2.categories) {
            s2.namebutton.style("background-color", null).style("border-bottom", null);
          }
        }
        if (i == obj.setidx4mclass) {
          delete obj.setidx4mclass;
          usethisset = false;
        } else {
          obj.setidx4mclass = i;
        }
      } else {
        for (const s2 of obj.lst) {
          if (!s2.categories) {
            s2.namebutton.style("background-color", null).style("border-bottom", null);
          }
        }
        if (i == obj.setidx4numeric) {
          delete obj.setidx4numeric;
          usethisset = false;
        } else {
          obj.setidx4numeric = i;
        }
      }
      if (usethisset) {
        set.namebutton.style("background-color", "#f1f1f1").style("border-bottom", "solid 2px #ccc");
      }
      dstkrender(tk, block);
    });
    if (i == obj.setidx4mclass || i == obj.setidx4numeric) {
      set.namebutton.style("background-color", "#f1f1f1").style("border-bottom", "solid 2px #ccc");
    }
    set.holder = row.append("td");
  }
  return null;
}
function ctrlui_populationfrequency(tk, block) {
  if (!tk.populationfrequencyfilter.lst) return ".lst[] missing for .populationfrequencyfilter";
  const lst = [];
  for (const v of tk.populationfrequencyfilter.lst) {
    if (typeof v == "number") {
      lst.push({ value: v });
      continue;
    }
    if (v.value == void 0 || typeof v.value != "number") {
      return ".populationfrequencyfilter.lst[].value is not a number";
    }
    lst.push({ value: v.value });
  }
  tk.populationfrequencyfilter.lst = lst;
  const div = tk.td_legend.append("div");
  if (tk.populationfrequencyfilter.name) {
    div.append("div").text(tk.populationfrequencyfilter.name).style("display", "inline-block").style("color", "#858585").style("margin-right", "10px");
  }
  tk.populationfrequencyfilter.holder = div.append("div").style("display", "inline-block");
}
function ctrlui_sampleattribute(tk, block) {
  const smat = tk.ds.cohort.sampleattribute;
  if (!smat.lst) return ".lst[] missing for .cohort.sampleattribute";
  const div = tk.td_legend.append("div");
  smat.holder = div;
  smat.tip = new Menu({ padding: "0px" });
}

// src/block.js
var basecolorunknown = "#858585";
var baseheight = 16;
var ntpxwidth = 20;
var hlregioncolor = "#ccffff";
var rulergrabzindex = 1e3;
var headerTip = new Menu();
var blockId = 1;
var Block = class _Block {
  constructor(arg) {
    this.blockId = blockId++;
    this.mclassOverride = arg.mclassOverride;
    this.cache = {};
    if (arg.debugmode) {
      window.bb = this;
      this.debugmode = true;
    }
    this.hostURL = sessionStorage.getItem("hostURL");
    if (!arg.style) {
      arg.style = {};
    }
    if (arg.style.margin == void 0) {
      arg.style.margin = "20px";
    }
    if (arg.cohort) {
      this.cohort = arg.cohort;
    }
    this.busy = true;
    if (arg.hidedatasetexpression) this.hidedatasetexpression = arg.hidedatasetexpression;
    if (arg.variantPageCall_snv) this.variantPageCall_snv = arg.variantPageCall_snv;
    if (arg.samplecart) this.samplecart = arg.samplecart;
    this.pannedpx = void 0;
    this.zoomedin = false;
    this.resized = false;
    if (!arg.hidegenelegend) {
      this.legend = {
        mclasses: /* @__PURE__ */ new Map(),
        // two special legend that cover all dstk on display
        morigins: /* @__PURE__ */ new Map(),
        legendcolor: "#7D6836",
        headtextcolor: "#555",
        vpad: "5px"
      };
    }
    this.ctrl = {};
    this.ds2handle = {};
    this.ownds = {};
    this.rglst = [];
    this.tklst = [];
    this.rotated = arg.rotated;
    this.showreverse = arg.showreverse;
    this.onloadalltk = [];
    this.onloadalltk_always = arg.onloadalltk_always;
    this.onpanning = arg.onpanning;
    this.onsetheight = arg.onsetheight;
    if (arg.onAddRemoveTk) {
      if (typeof arg.onAddRemoveTk != "function") throw "onAddRemoveTk() not function";
      this.onAddRemoveTk = arg.onAddRemoveTk;
    }
    this.onCoordinateChange = arg.onCoordinateChange;
    this.exonsf = 1;
    this.labelfontsize = 14;
    this.tkleftlabel_xshift = -10;
    this.genome = arg.genome;
    this.holder0 = arg.holder;
    this.errdiv = arg.holder.append("div");
    this.blocktip = new Menu({ padding: "0px" });
    this.tip = new Menu({ padding: "0px" });
    if (!this.genome) {
      this.error("no genome");
      return;
    }
    if (arg.width) {
      this.width = arg.width;
    } else {
      const minwidth = 800;
      const w = arg.holder.node().getBoundingClientRect().width;
      this.width = ntpxwidth * Math.ceil(Math.max(w * 0.63, minwidth) / ntpxwidth);
      if (arg.datasetlst?.includes("pediatric")) this.width -= 100;
    }
    if (arg.usegm) {
      this.usegm = arg.usegm;
      if (!this.usegm.pdomains) {
        this.usegm.pdomains = [];
      }
      this.allgm = arg.allgm;
      if (!this.allgm) {
        this.allgm = [arg.usegm];
      }
      if (!arg.tklst) {
        arg.tklst = [];
      }
      const gmtk = arg.tklst.find((i) => i.type == tkt2.usegm);
      if (gmtk) {
        gmtk.name = arg.usegm.name;
      } else {
        arg.tklst.push({
          type: tkt2.usegm,
          name: arg.usegm.name,
          //model:arg.usegm,
          stackheight: arg.gmstackheight
        });
      }
    } else if (arg.rglst) {
      this.rglst = copyArgRglst(arg.rglst);
      this.regionspace = 10;
    } else {
      const e = invalidcoord(this.genome, arg.chr, arg.start, arg.stop);
      if (e) {
        this.error(e);
        return;
      }
      const _chr = this.genome.chrlookup[arg.chr.toUpperCase()];
      const minspan = Math.ceil(this.width / ntpxwidth);
      if (arg.stop - arg.start < minspan) {
        const h = Math.ceil(minspan / 2);
        const m = Math.floor((arg.start + arg.stop) / 2);
        arg.start = m - h;
        arg.stop = m + h;
      }
      this.rglst = [
        {
          chr: _chr.name,
          bstart: 0,
          bstop: _chr.len,
          start: arg.start,
          stop: arg.stop,
          reverse: this.showreverse
        }
      ];
      this.regionspace = 0;
    }
    this.startidx = 0;
    this.stopidx = this.rglst.length - 1;
    this.holder = arg.holder.append("div").style("margin", arg.style.margin).style("display", "inline-block").attr("class", "sja_Block_div");
    if (!arg.nobox) {
      this.holder.style("border", "solid 1px #ccc");
    }
    if (arg.bgcolor) {
      this.holder.style("background-color", arg.bgcolor);
    }
    if (this.genome.hasIdeogram) {
      this.initIdeogram(arg);
    }
    let butrow;
    if (!arg.butrowbottom) {
      butrow = this.holder.append("div");
    }
    {
      const inlinediv = this.holder.append("div").style("position", "relative").style("display", "inline-block");
      this.svg = inlinediv.append("svg").attr("data-testid", "sjpp_block_svg").on("mousedown", (event) => {
        event.preventDefault();
      });
      if (!arg.noresize) {
        this.resizewidthbutton = inlinediv.append("div").text("drag to resize").attr("class", "sja_clbtext").style("position", "absolute").style("bottom", "-5px").style("font-size", ".7em").on("mousedown", (event) => {
          event.preventDefault();
          const x = event.clientX;
          const body = select(document.body);
          body.on("mousemove", (event2) => {
            this.resizewidthbutton.style("right", this.rpad + this.rightheadw + x - event2.clientX + "px");
          });
          body.on("mouseup", (event2) => {
            this.resizewidthbutton.style("right", this.rpad + this.rightheadw + "px");
            body.on("mousemove", null).on("mouseup", null);
            if (this.busy) {
              return;
            }
            this.zoomedin = false;
            this.pannedpx = void 0;
            this.resized = true;
            this.width += event2.clientX - x;
            this.block_coord_updated();
          });
        });
      }
    }
    if (arg.butrowbottom) {
      butrow = this.holder.append("div").style("margin-top", "5px");
    }
    if (arg.hidegenecontrol) {
      this.hidegenecontrol = true;
      butrow.style("display", "none");
    }
    if (this.legend) {
      const div = this.holder.append("div").style("margin-top", "5px");
      let shown = !arg.foldlegend;
      div.append("div").text("LEGEND").attr("class", "sja_clb").style("display", "inline-block").style("font-size", ".7em").style("color", this.legend.legendcolor).on("click", () => {
        if (shown) {
          shown = false;
          disappear(div2);
        } else {
          shown = true;
          appear(div2);
        }
      });
      const div2 = this.holder.append("div").style("border-top", "solid 1px " + this.legend.legendcolor);
      if (arg.foldlegend) {
        div2.style("display", "none");
      }
      this.legend.holder = div2.append("table").style("border-spacing", "15px").style("border-collapse", "separate");
      const [tr1, td1] = legend_newrow(
        this,
        //Allows user to set left-side group designation for classes
        arg.mclassOverride ? arg.mclassOverride.className : "CLASS"
      );
      this.legend.tr_mclass = tr1.style("display", "none");
      this.legend.td_mclass = td1;
      const [tr2, td2] = legend_newrow(this, "ORIGIN");
      this.legend.tr_morigin = tr2.style("display", "none");
      this.legend.td_morigin = td2;
      if (arg.legendimg) {
        const [tr, td] = legend_newrow(this, arg.legendimg.name || "");
        this.make_legend_img(arg.legendimg, td);
      }
    }
    if (arg.usegm) {
      this.setgmmode(arg.gmmode || gmmode2.genomic);
      if (arg.aarange) {
        const a = aa2gmcoord(arg.aarange[0], this.usegm);
        const b = aa2gmcoord(arg.aarange[1], this.usegm);
        if (!Number.isInteger(a) || !Number.isInteger(b)) throw new Error("invalid aarange");
        for (const [i, r] of this.rglst.entries()) {
          if (a >= r.start && a <= r.stop) {
            this.startidx = i;
            if (r.reverse) {
              r.stop = a;
            } else {
              r.start = a;
            }
          }
          if (b >= r.start && b <= r.stop) {
            this.stopidx = i;
            if (r.reverse) {
              r.start = b;
            } else {
              r.stop = b;
            }
          }
        }
      }
    }
    if (this.ideogram) {
      if (this.ideogram.visible) this.updateIdeogram();
      else this.ideogram.div.style("display", "none");
    }
    if (arg.nobox) {
    } else {
      butrow.append("div").html(arg.dogtag ? arg.dogtag : arg.chr).style("display", "inline-block").style("padding", "5px").style("background-color", "#bbb").style("color", "white");
    }
    if (this.usegm) {
      this.usegmtip = new Menu({ padding: "none" });
      this.ctrl.namebutt = butrow.append("span").attr("class", "sja_clbtext").html(
        '<span data-testid="sja_block_usegm_name" style="font-size:1.5em;font-weight:bold">' + this.usegm.name + "</span> " + this.usegm.isoform
      ).on("click", (event) => {
        event.stopPropagation();
        this.genemenu();
      });
      butrow.append("span").html("&nbsp;&nbsp;&nbsp;");
      butrow.append("div").text(this.genome.name).attr("class", "sjpp-active-tiny-button");
      this.ctrl.dshandleholder = butrow.append("span");
      if (!arg.hide_dsHandles) {
        if (this.genome.datasets) {
          for (const n in this.genome.datasets) {
            if (this.genome.datasets[n].isMds) {
              continue;
            }
            if (this.genome.datasets[n].noHandleOnClient) continue;
            this.old_dshandle_new(n);
          }
        }
        butrow.append("div").attr("class", "sja_opaque8 sjpp-plus-button").text("+").on("click", (event) => {
          const p = event.target.getBoundingClientRect();
          this.tip.clear().show(p.left - 150, p.top + p.height - 15);
          import("./customdata.inputui-HLVNIM4B.js").then((q) => q.default(this));
        });
      }
      butrow.append("span").html("&nbsp;&nbsp;&nbsp;");
    }
    this.coord = {
      height: 0
    };
    if (this.usegm) {
    } else {
      makecoordinput(this, butrow);
      this.coordwidthsays = butrow.append("span").style("padding", "0px 10px 0px 5px").style("font-size", "80%");
      butrow.append("div").style("display", "inline-block").text(this.genome.name).style("background", "#465f75").style("font-size", ".8em").style("color", "white").style("padding", "1px 5px").style("margin-right", "5px").style("border-radius", "4px");
    }
    if (!arg.hide_dsHandles && this.genome.datasets) {
      const lst = [];
      for (const n in this.genome.datasets) {
        if (this.genome.datasets[n].isMds && !this.genome.datasets[n].noHandleOnClient) {
          lst.push(n);
        }
      }
      if (lst.length) {
        this.ctrl.mdsHandleHolder = butrow.append("span").style("margin-right", "10px");
        for (const i of lst) this.mds_handle_make(i);
      }
    }
    this.ctrl.zinbutt = butrow.append("button").html("In").on("click", () => this.zoomblock(2)).on("mouseover", () => this.zoombutton_mouseover(2, false, this.ctrl.zinbutt.node()));
    this.ctrl.zobutt1 = butrow.append("button").html("Out &times;2").on("click", () => this.zoomblock(2, true)).on("mouseover", () => this.zoombutton_mouseover(2, true, this.ctrl.zobutt1.node()));
    this.ctrl.zobutt2 = butrow.append("button").html("&times;10").attr("data-testid", "sjpp-block-zoombtnx10").on("click", () => this.zoomblock(10, true)).on("mouseover", () => this.zoombutton_mouseover(10, true, this.ctrl.zobutt2.node()));
    this.ctrl.zobutt3 = butrow.append("button").html("&times;50").attr("data-testid", "sjpp-block-zoombtnx50").on("click", () => this.zoomblock(50, true)).on("mouseover", () => this.zoombutton_mouseover(50, true, this.ctrl.zobutt3.node()));
    {
      const button = butrow.append("button").text("Tracks").style("margin-left", "10px");
      const tip = new Menu({ padding: "none" });
      button.on("click", (event) => {
        this.pannedpx = void 0;
        this.zoomedin = false;
        this.resized = false;
        const p = event.target.getBoundingClientRect();
        import("./block.tk.menu-TMMCNCG2.js").then((q) => {
          q.default(this, tip, p.left - 100, p.top + p.height - 15, button.node());
        });
      });
    }
    {
      const moreBtn = butrow.append("button").style("margin-left", "10px").text("More").on("click", (event) => {
        headerTip.clear();
        const p = event.target.getBoundingClientRect();
        this.moremenu(headerTip);
        headerTip.show2(p.left - 50, p.top + p.height - 15, { elem: moreBtn.node() });
      });
    }
    this.gdcBamSliceDownloadBtn = butrow.append("button").style("margin-left", "10px").style("display", "none").text("Download GDC BAM slice").on("click", async () => {
      const block = this;
      const tks = this.tklst.filter((i) => i.type == "bam" && i.gdcFile);
      if (tks.length == 0) return;
      if (tks.length == 1) {
        downloadOneFile(tks[0], this.gdcBamSliceDownloadBtn);
        return;
      }
      headerTip.clear().showunder(this.gdcBamSliceDownloadBtn.node());
      for (const t of tks) {
        const button = headerTip.d.append("button").text(t.name).style("display", "block").style("margin", "4px").on("click", () => downloadOneFile(t, button));
      }
      async function downloadOneFile(tk, button) {
        button.property("disabled", true);
        const headers = {
          "Content-Type": "application/json",
          Accept: "application/json"
        };
        if (tk.gdcToken) {
          headers["X-Auth-Token"] = tk.gdcToken;
        }
        let data;
        try {
          data = await dofetch3("tkbam", {
            headers,
            body: {
              clientdownloadgdcslice: 1,
              gdcFileUUID: tk.gdcFile.uuid,
              gdcFilePosition: tk.gdcFile.position
            }
          });
        } catch (e) {
          data = { error: e.message || e };
        }
        button.property("disabled", false);
        if (data.error) {
          if (data.error == "BAM slice no longer available") {
            const msg = select(button.node().parentNode).insert("span", () => button.node()).attr("style", button.attr("style")).text(data.error);
            if (button.node() == block.gdcBamSliceDownloadBtn.node()) {
              block.gdcBamSliceUnavailable?.remove();
              block.gdcBamSliceUnavailable = msg;
              button.style("display", "none");
            } else {
              button.remove();
            }
          } else {
            block.error("Cannot download GDC BAM slice: " + data.error);
          }
          return;
        }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(data);
        a.download = tk.aboutThisFile ? tk.aboutThisFile[0].v + ".bam" : "gdc.bam";
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    });
    this.gbase = this.svg.append("g").attr("transform", "translate(0,0)");
    this.gCloak = this.svg.append("g").attr("transform", "scale(0)");
    this.gCloakRect = this.gCloak.append("rect").attr("fill", "white");
    this.gCloakWord = this.gCloak.append("text").attr("id", "loadinggCloak").text("Loading ...").attr("fill", defaultcolor).attr("fill-opacity", 0).attr("font-weight", "bold").attr("font-size", "18px").attr("text-anchor", "middle").attr("dominant-baseline", "middle");
    this.pica = { g: this.svg.append("g") };
    this.hlregion = {
      g: this.gbase.append("g"),
      lst: []
    };
    init_cursorhlbar(this);
    this.leftheadw = arg.leftheadw || 100;
    this.rightheadw = arg.rightheadw || 100;
    this.rulerheight = 20;
    this.rulerfontsize = 13;
    this.rulerticksize = 6;
    this.lpad = 3;
    this.rpad = 10;
    this.coordyp1 = 3;
    this.coordyp2 = 3;
    this.coord.g0 = this.gbase.append("g").attr("transform", "translate(" + (this.leftheadw + this.lpad) + "," + (this.coordyp1 + this.rulerheight) + ")");
    this.coord.g = this.coord.g0.append("g");
    this.coord.gcoordsubpanels = this.coord.g0.append("g");
    this.coord.name = this.coord.g.append("text").attr("text-anchor", "end").attr("x", -this.lpad + this.tkleftlabel_xshift).attr("y", -this.rulerheight / 2).attr("dominant-baseline", "central").attr("font-size", 13);
    if (this.hidegenecontrol) {
      this.coord.name.text("Zoom out").classed("sja_clbtext", true).on("click", () => {
        if (this.busy) return;
        if (this.nozoomout()) {
          return;
        }
        this.zoomblock(2, true);
      });
    }
    this.coord.axesg = this.coord.g.append("g");
    this.coord.grab = this.coord.g.append("rect").attr("fill", "white").attr("fill-opacity", 0).attr("x", 0).attr("y", -this.coordyp1 - this.rulerheight).attr("width", this.width).on("mousedown", (event) => {
      this.rulermousedown(event, this).then((tmp) => {
        const [toofine, startpx, spanpx] = tmp;
        if (this.toselecthlregion) {
          this.busy = false;
          delete this.toselecthlregion;
          const [startidx, startpos] = this.pxoff2region(startpx);
          const [stopidx, stoppos] = this.pxoff2region(startpx + spanpx);
          const chr = this.rglst[startidx].chr;
          if (chr == this.rglst[stopidx].chr) {
            this.addhlregion(chr, Math.min(startpos, stoppos), Math.max(startpos, stoppos));
          }
          return;
        }
        if (toofine) {
          this.busy = false;
          return;
        }
        this.zoomedin = true;
        this.zoom2px(startpx, startpx + spanpx);
      }).catch((e) => {
        if (e == "busy") return;
        this.error(e.message);
        console.log(e.stack);
      });
    });
    this.subpanels = [];
    if (arg.subpanels) {
      this.subpanels = arg.subpanels;
      for (const [idx, p] of this.subpanels.entries()) {
        p.exonsf = p.width / (p.stop - p.start);
        this.init_coord_subpanel(p);
      }
    }
    this.updateruler();
    if (arg.hlregions) {
      for (const r of arg.hlregions) {
        this.addhlregion(r.chr, r.start, r.stop, r.color);
      }
    }
    if (arg.tklst) {
      for (const _tk of arg.tklst) {
        if (!_tk.type) {
          this.error("missing type in a track");
          continue;
        }
        let pre_tk = _tk;
        const hidden = pre_tk.hidden;
        delete pre_tk.hidden;
        if (pre_tk.type == "vcf") {
          const [err, dstk] = vcf2dstk(pre_tk);
          if (err) {
            this.error("VCF track error: " + err);
            continue;
          }
          pre_tk = dstk;
          pre_tk.iscustom = _tk.iscustom;
        }
        if (pre_tk.iscustom) {
          if (!tkexists(pre_tk, this.genome.tracks)) {
            pre_tk.tkid = Math.random().toString();
            this.genome.tracks.push(pre_tk);
          }
        }
        if (!hidden) {
          this.block_addtk_template(pre_tk);
        }
      }
    }
    if (arg.nativetracks) {
      const tklookup = /* @__PURE__ */ new Map();
      if (this.genome.tracks) {
        for (const t of this.genome.tracks) {
          if (t.iscustom) continue;
          tklookup.set(t.name.toLowerCase(), t);
        }
      }
      let lst = [];
      if (Array.isArray(arg.nativetracks)) {
        for (const nt of arg.nativetracks) {
          if (typeof nt == "string") {
            const t2 = tklookup.get(nt.toLowerCase());
            if (t2) {
              lst.push(t2);
            }
          } else {
            if (!nt.name) continue;
            if (typeof nt.name != "string") continue;
            const t2 = tklookup.get(nt.name.toLowerCase());
            if (t2) {
              for (const k in nt) {
                if (k == "name") continue;
                t2[k] = nt[k];
              }
              lst.push(t2);
            }
          }
        }
      } else if (typeof arg.nativetracks == "string") {
        for (const n of arg.nativetracks.split(",")) {
          const t = tklookup.get(n.toLowerCase());
          if (t) {
            lst.push(t);
          }
        }
      } else {
        this.error("invalid value for nativetracks");
      }
      for (const t of lst) {
        if (!tkexists(t, this.tklst)) {
          this.block_addtk_template(t);
        }
      }
    }
    if (this.tklst.find((i) => i.type == tkt2.bam)) {
      const bedtkidx = this.tklst.findIndex((i) => i.type == tkt2.bedj);
      if (bedtkidx != -1) {
        const t = this.tklst[bedtkidx];
        this.tklst.splice(bedtkidx, 1);
        this.tklst.unshift(t);
      }
    }
    this.tk_load_all();
    if (arg.mset) {
      for (const set of arg.mset) {
        const ds = {
          iscustom: true,
          mlst: set.mlst,
          label: set.name
        };
        this.ownds[set.name] = ds;
        const tk = this.block_addtk_template({
          type: tkt2.ds,
          ds
        });
        dstkload(tk, this);
      }
    }
    if (arg.datasetlst) {
      for (const n of arg.datasetlst) {
        let ds = null;
        for (const a in this.genome.datasets) {
          if (a.toUpperCase() == n.toUpperCase()) {
            ds = this.genome.datasets[a];
            break;
          }
        }
        if (!ds) {
          this.error("Invalid dataset to load: " + n);
          continue;
        }
        if (ds.isMds3) {
          const tk2 = this.block_addtk_template({ type: tkt2.mds3, dslabel: n });
          this.tk_load(tk2);
          continue;
        }
        const tk = this.block_addtk_template({ type: tkt2.ds, ds });
        if (arg.hlaachange) {
          tk.hlaachange = arg.hlaachange;
        }
        if (arg.hlvariants) {
          tk.hlvariants = arg.hlvariants;
        }
        tk.legacyDsFilter = arg.legacyDsFilter;
        dstkload(tk, this);
      }
    }
    let hasMdsDatasets = false;
    if (arg.datasetqueries) {
      if (!Array.isArray(arg.datasetqueries)) {
        this.error("datasetqueries should be array");
      } else {
        arg.datasetqueries.forEach((q) => {
          if (!q.dataset) return this.error("datasetqueries error: .dataset missing from a query");
          if (!q.querykey) return this.error("datasetqueries error: .querykey missing from a query");
          const ds = this.genome.datasets[q.dataset];
          if (!ds) return this.error("invalid dataset name: " + q.dataset);
          if (!ds.isMds) return this.error("query not supported in dataset: " + q.dataset);
          this.mds_load_query_bykey(ds, q);
          hasMdsDatasets = true;
        });
      }
    }
    this.ifbusy();
    if (this.tklst.length == 0 && !hasMdsDatasets) {
      this.error(
        `No tracks specified. If you don't expect to see this, delete the "block:true" from runproteinpaint() argument.`
      );
    }
  }
  /****** end of constructor ***/
  async make_legend_img(arg, div) {
    const data = await dofetch3("img?file=" + arg.file);
    if (data.error) {
      div.text(data.error);
      return;
    }
    let fold = true;
    const img = div.append("img").attr("class", "sja_clbb").attr("src", data.src).style("height", "80px");
    img.on("click", () => {
      if (fold) {
        fold = false;
        img.transition().style("height", arg.height ? arg.height + "px" : "auto");
      } else {
        fold = true;
        img.transition().style("height", "80px");
      }
    });
  }
  regioncumlen(ridx, notincludethisregion) {
    let c = 0;
    if (!notincludethisregion) {
      const r = this.rglst[ridx];
      c = r.reverse ? r.bstop - r.stop : r.start - r.bstart;
    }
    for (let i = 0; i < ridx; i++) {
      const r = this.rglst[i];
      c += r.bstop - r.bstart;
    }
    return c;
  }
  blocksetw() {
    const width = this.leftheadw + this.lpad + this.width + this.subpanels.reduce((i, j) => i + j.width + j.leftpad, 0) + this.rpad + this.rightheadw;
    this.svg.attr("width", width);
    this.coord.gcoordsubpanels.transition().attr("transform", "translate(" + this.width + ",0)");
    let x = 0;
    for (const p of this.subpanels) {
      p.coord.g0.transition().attr("transform", "translate(" + (x + p.leftpad) + ",0)");
      x += p.leftpad + p.width;
      p.coord.grab.attr("width", p.width);
      p.subpanelbgrect.attr("width", p.width);
    }
    for (const t of this.tklst) {
      if (t.hidden) continue;
      t.gtksubpanels.transition().attr("transform", "translate(" + (this.leftheadw + this.lpad + this.width) + ",0)");
      let x2 = 0;
      for (const p of t.subpanels) {
        p.gtksubpanel.transition().attr("transform", "translate(" + (x2 + p.leftpad) + ",0)");
        x2 += p.leftpad + p.width;
      }
      t.gright.transition().attr("transform", "translate(" + (width - this.rightheadw) + ",0)");
    }
    if (this.resizewidthbutton) {
      this.resizewidthbutton.style("right", this.rpad + this.rightheadw + "px");
    }
  }
  /******* __ruler ****/
  updateruler() {
    this.coord.g.attr("transform", "translate(0,0)");
    this.coord.grab.attr("width", this.width);
    this.blocksetw();
    if (this.coord.input && this.startidx == this.stopidx) {
      const r = this.rglst[this.startidx];
      this.coord.input.property("value", `${r.chr}:${r.start + 1}-${r.stop + 1}`);
      this.coordwidthsays.text(bplen(r.stop - r.start));
    }
    for (let i = this.startidx; i <= this.stopidx; i++) {
      const r = this.rglst[i];
      if (i != this.startidx) {
        if (r.reverse) {
          r.stop = r.bstop;
        } else {
          r.start = r.bstart;
        }
      }
      if (i != this.stopidx) {
        if (r.reverse) {
          r.start = r.bstart;
        } else {
          r.stop = r.bstop;
        }
      }
    }
    let exonlen = 0;
    for (let i = this.startidx; i <= this.stopidx; i++) {
      exonlen += this.rglst[i].stop - this.rglst[i].start;
    }
    this.exonsf = (this.width - this.regionspace * (this.stopidx - this.startidx)) / exonlen;
    for (let i = this.startidx; i <= this.stopidx; i++) {
      const r = this.rglst[i];
      r.width = (r.stop - r.start) * this.exonsf;
    }
    this.update_ruler_height();
    this.coord.grab.attr("height", this.coord.height);
    this.coord.axesg.selectAll("*").remove();
    if (!this.gmmode || this.gmmode == gmmode2.genomic) {
      {
        const __g = this.coord.axesg.append("g").attr("transform", "translate(0,0)");
        this.region_makeruler(__g);
      }
      for (let i = this.startidx; i <= this.stopidx; i++) {
        let x = 0;
        for (let j = this.startidx; j < i; j++) {
          x += this.rglst[j].width + this.regionspace;
        }
        const r = this.rglst[i];
        if (r.stop - r.start <= r.width) {
          if (this.usegm && this.gmmode != gmmode2.genomic) {
            continue;
          }
          const __g = this.coord.axesg.append("g").attr("transform", "translate(" + x + "," + this.coordyp2 + ")");
          this.getntsequence4ruler(r, __g);
        }
      }
    } else {
      if (this.gmmode == gmmode2.exononly || this.gmmode == gmmode2.protein) {
        const rna = this.gmmode == gmmode2.exononly;
        if (!this.hidegenecontrol) {
          this.coord.name.text(rna ? "RNA bp len" : "Protein length");
        }
        let r = this.rglst[this.startidx];
        const exoncumbp = this.regioncumlen(this.startidx);
        const scale = linear().domain(
          rna ? [exoncumbp, exoncumbp + exonlen] : [Math.floor(exoncumbp / 3) + 1, Math.floor((exoncumbp + exonlen) / 3) + 1]
        ).range([0, this.width]);
        const axis = axisTop().scale(scale).tickFormat(format("d"));
        const __g = this.coord.axesg.append("g").attr("transform", "translate(0,0)");
        axisstyle({
          axis: __g.call(axis),
          color: "black",
          showline: true
        });
      } else {
        const domain = [], range = [];
        let tickformat;
        if (this.gmmode == gmmode2.splicingrna) {
          if (!this.hidegenecontrol) {
            this.coord.name.text("RNA bp len");
          }
          let exonbp = this.regioncumlen(this.startidx);
          let x = 0;
          for (let i = this.startidx; i <= this.stopidx; i++) {
            const r = this.rglst[i];
            domain.push(exonbp);
            range.push(x);
            exonbp += r.stop - r.start;
            domain.push(exonbp);
            range.push(x + r.width);
            x += r.width + this.regionspace;
          }
          tickformat = format(",d");
        } else if (this.gmmode == gmmode2.gmsum) {
          if (!this.hidegenecontrol) {
            this.coord.name.text("Genomic");
          }
          let x = 0;
          for (let i = this.startidx; i <= this.stopidx; i++) {
            const r = this.rglst[i];
            domain.push(r.reverse ? r.stop : r.start);
            range.push(x);
            domain.push(r.reverse ? r.start : r.stop);
            range.push(x + r.width);
            x += r.width + this.regionspace;
          }
          tickformat = format(",d");
        } else {
          this.error("unknown gmmode for making single ruler: " + this.gmmode);
          return;
        }
        const scale = linear().domain(domain).range(range);
        const axis = axisTop().scale(scale).tickFormat(tickformat);
        const __g = this.coord.axesg.append("g").attr("transform", "translate(0,0)");
        axisstyle({
          axis: __g.call(axis),
          color: "black",
          showline: true
        });
      }
    }
    const noout = this.nozoomout();
    this.ctrl.zobutt1.attr("disabled", noout ? "true" : null);
    this.ctrl.zobutt2.attr("disabled", noout ? "true" : null);
    this.ctrl.zobutt3.attr("disabled", noout ? "true" : null);
    this.ctrl.zinbutt.attr("disabled", this.exonsf >= ntpxwidth ? 1 : null);
  }
  update_ruler_height() {
    let atbplevel = false;
    if (this.gmmode && this.gmmode != gmmode2.genomic) {
    } else {
      for (let i = this.startidx; i <= this.stopidx; i++) {
        const r = this.rglst[i];
        if (r.stop - r.start <= r.width) atbplevel = true;
      }
    }
    for (const p of this.subpanels) {
      if (p.stop - p.start <= p.width) atbplevel = true;
    }
    this.coord.height = this.coordyp1 + this.rulerheight + this.coordyp2 + (atbplevel ? baseheight + 2 : 0);
  }
  async getntsequence4ruler(r, g) {
    r.busy = true;
    try {
      const data = await dofetch3("ntseq", {
        method: "POST",
        body: JSON.stringify({
          genome: this.genome.name,
          coord: r.chr + ":" + (r.start + 1) + "-" + r.stop
        })
      });
      g.selectAll("*").remove();
      if (data.error) throw data.error;
      const basewidth = r.width / data.seq.length;
      let _fs = Math.min(this.rulerheight, basewidth / textlensf);
      if (_fs > 6) {
        for (let i = 0; i < data.seq.length; i++) {
          let nt = data.seq[r.reverse ? data.seq.length - 1 - i : i];
          if (r.reverse) {
            nt = basecompliment(nt);
          }
          g.append("text").text(nt).attr("font-family", "Courier").attr("font-size", _fs).attr("dominant-baseline", "hanging").attr("x", basewidth * i + basewidth / 2).attr("text-anchor", "middle");
        }
      } else {
        _fs = 0;
      }
      for (let i = 0; i < data.seq.length; i++) {
        let nt = data.seq[r.reverse ? data.seq.length - 1 - i : i];
        if (r.reverse) {
          nt = basecompliment(nt);
        }
        g.append("rect").attr("x", i * basewidth).attr("y", Math.min(baseheight - 2, _fs)).attr("width", basewidth).attr("height", Math.max(2, baseheight - _fs)).attr("fill", basecolor[nt.toUpperCase()] || basecolorunknown);
      }
    } catch (e) {
      g.append("text").text(e.message || e);
      if (e.stack) console.log(e.stack);
    }
    r.busy = false;
    this.ifbusy();
  }
  nozoomout() {
    let noout = false;
    const r1 = this.rglst[this.startidx], r2 = this.rglst[this.stopidx];
    if (this.startidx == 0 && this.stopidx == this.rglst.length - 1) {
      let r1over = false, r2over = false;
      const r12 = this.rglst[this.startidx];
      if (r12.reverse ? r12.stop >= r12.bstop : r12.start <= r12.bstart) {
        const r22 = this.rglst[this.stopidx];
        if (r22.reverse ? r22.start <= r22.bstart : r22.stop >= r22.bstop) {
          noout = true;
        }
      }
    }
    return noout;
  }
  region_makeruler(g) {
    if (this.usegm && this.gmmode != gmmode2.genomic) return;
    const rulerg = g.append("g");
    if (!this.hidegenecontrol) {
      this.coord.name.text("Genomic");
    }
    const domain = [], range = [];
    let x = 0;
    for (let i = this.startidx; i <= this.stopidx; i++) {
      const r2 = this.rglst[i];
      if (r2.reverse) {
        domain.push(r2.stop);
        domain.push(r2.start + 1);
      } else {
        domain.push(r2.start + 1);
        domain.push(r2.stop);
      }
      range.push(x + this.exonsf / 2);
      range.push(x + r2.width - this.exonsf / 2);
      x += r2.width + this.exonsf / 2;
    }
    let maxticknumber;
    {
      const pos = Math.max(this.rglst[this.startidx].stop, this.rglst[this.stopidx].stop);
      const t = rulerg.append("text").text(pos > 1e6 ? format("s")(pos) : format(",d")(pos)).attr("font-size", this.rulerfontsize);
      maxticknumber = Math.floor(this.width / (t.node().getBBox().width + 60));
      t.remove();
    }
    const r = this.rglst[this.startidx];
    const scale = linear().domain(domain).range(range);
    const axis = axisTop().scale(scale).tickSize(this.rulerticksize).ticks(maxticknumber);
    if (r.stop - r.start > 1e6) {
      axis.tickFormat(format("s"));
    } else {
      axis.tickFormat(format(",d"));
    }
    axisstyle({
      axis: rulerg.call(axis),
      color: "black",
      showline: true,
      fontsize: this.rulerfontsize
    });
  }
  rulermousedown(event, panel) {
    return new Promise((resolve, reject) => {
      if (panel.busy) reject("busy");
      panel.busy = true;
      panel.pannedpx = void 0;
      panel.resized = false;
      const size = 1;
      const istoofine = (w) => {
        return w / panel.exonsf < panel.width / ntpxwidth;
      };
      const color = istoofine(size) ? "#ccc" : "#ff6633";
      const body = select(document.body);
      const svg = body.append("svg").style("display", "block").style("position", "absolute").style("z-index", rulergrabzindex);
      const rect = svg.append("rect").attr("fill", color).attr("fill-opacity", 0.2).attr("stroke", color);
      const text0 = svg.append("text").attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("font-size", "18px").attr("fill", "none").attr("stroke", "white").attr("stroke-width", 3);
      const text = svg.append("text").attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("font-size", 18).attr("fill", "black");
      const printwidth = (w) => {
        if (w <= 0) {
          text.text("");
          text0.text("");
          return;
        }
        const bpc = Math.ceil(w / panel.exonsf);
        const t = format(".2s")(panel.gmmode == gmmode2.protein ? Math.ceil(bpc / 3) : bpc);
        text0.text(t);
        text.text(t);
      };
      let xleft, ytop, blockheight, x0;
      let r_xleft, r_ytop, y0;
      if (panel.rotated) {
        const tmp = panel.coord.g0.node().getBoundingClientRect();
        r_xleft = tmp.left;
        r_ytop = event.target.getBoundingClientRect().top;
        blockheight = this.totalheight();
        y0 = event.clientY;
      } else {
        xleft = event.target.getBoundingClientRect().left;
        const tmp = panel.coord.g0.node().getBoundingClientRect();
        ytop = tmp.top;
        blockheight = this.totalheight();
        x0 = event.clientX;
      }
      if (panel.rotated) {
        svg.attr("width", blockheight).attr("height", size).style("left", window.pageXOffset + r_xleft + "px").style("top", window.pageYOffset + y0 + "px");
        rect.attr("width", blockheight).attr("height", size);
        text0.attr("y", 0).attr("x", blockheight / 2);
        text.attr("y", 0).attr("x", blockheight / 2);
      } else {
        svg.attr("width", size).attr("height", blockheight).style("left", window.pageXOffset + x0 + "px").style("top", window.pageYOffset + ytop + "px");
        rect.attr("width", size).attr("height", blockheight);
        text0.attr("x", 0).attr("y", blockheight / 2);
        text.attr("x", 0).attr("y", blockheight / 2);
      }
      body.on("mousemove", (event2) => {
        event2.preventDefault();
        if (panel.rotated) {
          const my = event2.clientY;
          let h = 0;
          if (my > y0) {
            h = size + Math.min(r_ytop + panel.width, my) - y0;
          } else if (my < y0) {
            h = size + y0 - Math.max(r_ytop, my);
            svg.style("top", window.pageYOffset + y0 + Math.max(r_ytop, my) - y0 + "px");
          }
          svg.attr("height", h);
          rect.attr("height", h);
          const color2 = istoofine(h) ? "#ccc" : "#ff6633";
          text0.attr("y", h / 2);
          text.attr("y", h / 2);
          rect.attr("fill", color2).attr("stroke", color2);
          printwidth(h);
        } else {
          const mx = event2.clientX;
          let w = 0;
          if (mx > x0) {
            w = size + Math.min(xleft + panel.width, mx) - x0;
          } else if (mx < x0) {
            w = size + x0 - Math.max(xleft, mx);
            svg.style("left", window.pageXOffset + x0 + Math.max(xleft, mx) - x0 + "px");
          }
          svg.attr("width", w);
          rect.attr("width", w);
          const color2 = istoofine(w) ? "#ccc" : "#ff6633";
          text0.attr("x", w / 2);
          text.attr("x", w / 2);
          rect.attr("fill", color2).attr("stroke", color2);
          printwidth(w);
        }
      }).on("mouseup", () => {
        let startpx, spanpx;
        if (panel.rotated) {
          const h = Number.parseInt(svg.attr("height"));
          startpx = panel.width - (h + Number.parseInt(svg.style("top")) - r_ytop - window.pageYOffset);
          spanpx = h;
        } else {
          spanpx = Number.parseInt(svg.attr("width"));
          startpx = Number.parseInt(svg.style("left")) - xleft - window.pageXOffset;
        }
        svg.remove();
        body.on("mousemove", null).on("mouseup", null);
        resolve([istoofine(spanpx), startpx, spanpx]);
      });
    });
  }
  /******* __ruler ends ****/
  highlight_1basedcoordinate(s) {
    const l = s.split(/[:-]/);
    if (l.length != 3) return;
    const start = Number.parseInt(l[1]);
    const stop = Number.parseInt(l[2]);
    if (Number.isNaN(start) || Number.isNaN(stop)) {
      return;
    }
    this.addhlregion(l[0], start - 1, stop - 1);
  }
  addhlregion(chr, start, stop, color) {
    const t1 = this.seekcoord(chr, start)[0];
    if (!t1) {
      return;
    }
    const t2 = this.seekcoord(chr, stop)[0];
    if (!t2) {
      return;
    }
    let x1, x2;
    if (t1.x > t2.x) {
      x1 = t2.x - this.exonsf / 2;
      x2 = t1.x + this.exonsf / 2;
    } else {
      x1 = t1.x - this.exonsf / 2;
      x2 = t2.x + this.exonsf / 2;
    }
    const hl = {
      chr,
      start,
      stop,
      x: x1,
      color: color || hlregioncolor,
      rect: this.hlregion.g.append("rect").attr("x", x1).attr("y", 0).attr("width", x2 - x1).attr("fill", color || hlregioncolor)
    };
    this.hlregion.lst.push(hl);
    this.block_setheight();
  }
  /*
  reverseorient() {
  	this.coord.reverse=!this.coord.reverse
  	this.ctrl.revbutt.html(this.coord.reverse ? 'Reverse &laquo;' : 'Forward &raquo;')
  	this.block_coord_updated(false)
  }
  */
  pxoff2region(px) {
    let ridx = this.startidx;
    let r = this.rglst[ridx];
    if (px == 0) return [ridx, r.reverse ? r.stop : r.start];
    const px0 = px;
    if (px > 0) {
      while (1) {
        if (ridx >= this.rglst.length) {
          const r3 = this.rglst[this.rglst.length - 1];
          return [this.rglst.length - 1, r3.reverse ? r3.bstart : r3.bstop];
        }
        const r2 = this.rglst[ridx];
        let availablepx;
        if (r2.reverse) {
          const lookstart = ridx >= this.startidx && ridx <= this.stopidx ? r2.stop : r2.bstop;
          availablepx = (lookstart - r2.bstart) * this.exonsf;
          if (availablepx + this.regionspace >= px) {
            return [ridx, lookstart - Math.floor(px / this.exonsf)];
          }
        } else {
          const lookstart = ridx >= this.startidx && ridx <= this.stopidx ? r2.start : r2.bstart;
          availablepx = (r2.bstop - lookstart) * this.exonsf;
          if (availablepx + this.regionspace >= px) {
            return [ridx, lookstart + Math.floor(px / this.exonsf)];
          }
        }
        px -= availablepx + this.regionspace;
        ridx++;
      }
    }
    px = -px;
    r = this.rglst[this.startidx];
    if (r.reverse) {
      const availablepx = (r.bstop - r.stop) * this.exonsf;
      if (availablepx + this.regionspace >= px) {
        return [ridx, r.stop + Math.floor(px / this.exonsf)];
      }
    } else {
      const availablepx = (r.start - r.bstart) * this.exonsf;
      if (availablepx + this.regionspace >= px) {
        return [ridx, r.start - Math.floor(px / this.exonsf)];
      }
    }
    ridx--;
    while (1) {
      if (ridx < 0) {
        const r3 = this.rglst[0];
        return [0, r3.reverse ? r3.bstop : r3.bstart];
      }
      const r2 = this.rglst[ridx];
      const availablepx = (r2.bstop - r2.bstart) * this.exonsf;
      if (availablepx + this.regionspace >= px) {
        if (r2.reverse) return [ridx, r2.bstart + Math.floor(px / this.exonsf)];
        return [ridx, r2.bstop - Math.floor(px / this.exonsf)];
      }
      px -= availablepx + this.regionspace;
      ridx--;
    }
  }
  zoomblock(fold, zoomout) {
    if (this.busy) return;
    this.pannedpx = void 0;
    this.resized = false;
    let px1, px2;
    if (zoomout) {
      this.zoomedin = false;
      const span = Math.floor(this.width * (fold - 1) / 2);
      px1 = -span;
      px2 = this.width + span;
    } else {
      this.zoomedin = true;
      const span = Math.max(this.width / ntpxwidth * this.exonsf, this.width / fold);
      px1 = Math.floor(this.width / 2 - span / 2);
      px2 = Math.floor(this.width / 2 + span / 2);
    }
    this.zoom2px(px1, px2);
  }
  zoom2px(px1, px2) {
    const [startidx, startpos] = this.pxoff2region(px1);
    const [stopidx, stoppos] = this.pxoff2region(px2);
    this.startidx = startidx;
    this.stopidx = stopidx;
    const r1 = this.rglst[startidx];
    if (r1.reverse) {
      r1.stop = startpos;
    } else {
      r1.start = startpos;
    }
    const r2 = this.rglst[stopidx];
    if (r2.reverse) {
      r2.start = stoppos;
    } else {
      r2.stop = stoppos;
    }
    this.block_coord_updated();
  }
  block_coord_updated(panned) {
    this.busy = true;
    this.updateruler();
    this.tk_load_all();
    if (this.tklst.length == 0) {
      this.busy = false;
    }
    let blockh = this.coord.height;
    for (const t of this.tklst) {
      if (t.hidden) continue;
      blockh += t.height;
    }
    for (const hl of this.hlregion.lst) {
      const hit1 = this.seekcoord(hl.chr, hl.start)[0];
      const hit2 = this.seekcoord(hl.chr, hl.stop)[0];
      if (!hit1 || !hit2) {
        hl.rect.attr("width", 0);
        continue;
      }
      const startx = Math.min(hit1.x, hit2.x) - this.exonsf / 2;
      const stopx = Math.max(hit1.x, hit2.x) + this.exonsf / 2;
      if (startx >= this.width || stopx <= 0) {
        hl.rect.attr("width", 0);
        continue;
      }
      hl.x = startx;
      hl.rect.attr("x", Math.max(0, startx)).attr("width", Math.max(2, Math.min(this.width, stopx) - Math.max(0, startx))).attr("height", blockh);
    }
    if (this.onCoordinateChange) {
      this.onCoordinateChange(this.rglst);
    }
  }
  async jump_1basedcoordinate(s) {
    if (this.busy) return;
    this.zoomedin = false;
    this.pannedpx = void 0;
    this.resized = false;
    if (typeof s == "string") {
      const pos = string2pos(s, this.genome);
      if (pos) {
        this.rglst = [
          {
            chr: pos.chr,
            bstart: 0,
            bstop: pos.chrlen,
            start: Math.max(0, pos.start - 1),
            stop: pos.stop - 1,
            reverse: this.showreverse
          }
        ];
        if (pos.actualposition && pos.actualposition.len <= 40) {
          this.addhlregion(
            pos.chr,
            pos.actualposition.position - 1,
            pos.actualposition.position - 1 + pos.actualposition.len - 1
          );
        }
        this.startidx = this.stopidx = 0;
        this.block_coord_updated();
        return;
      }
    } else if (typeof s == "object" && s.chr && Number.isInteger(s.start)) {
      const _chr = this.genome.chrlookup[s.chr.toUpperCase()];
      if (_chr) {
        let start = s.start, stop = Number.isInteger(s.stop) ? s.stop : s.start;
        const actualstart = start, actualstop = stop;
        const minspan = Math.ceil(this.width / ntpxwidth);
        if (stop - start < minspan) {
          const h = Math.ceil(minspan / 2);
          const m = Math.floor((start + stop) / 2);
          start = m - h;
          stop = m + h;
        }
        this.rglst = [
          {
            chr: _chr.name,
            bstart: 0,
            bstop: _chr.len,
            start: start - 1,
            stop: stop - 1,
            reverse: this.showreverse
          }
        ];
        this.startidx = this.stopidx = 0;
        if (actualstop - actualstart < 40) {
          this.addhlregion(s.chr, actualstart - 1, actualstop - 1);
        }
        this.block_coord_updated();
        return;
      } else {
        this.error("Invalid chr: " + s.chr);
        return;
      }
    }
    await this.block_jump_gene(s);
  }
  async block_jump_gene(s) {
    try {
      const data = await dofetch3("genelookup", {
        body: { genome: this.genome.name, input: s, deep: 1 }
      });
      if (data.error) throw data.error;
      if (!data.gmlst || data.gmlst.length == 0) {
        if (this.genome.hasSNP) {
          if (s.toLowerCase().startsWith("rs")) {
            this.block_jump_snp(s);
          } else {
            this.inputerr("Not a gene or SNP: " + s);
          }
        } else {
          this.inputerr("Unknown gene name: " + s);
        }
        return;
      }
      for (const t of this.tklst) {
        if (t.type == tkt2.pgv) {
          t.genename = s;
        }
      }
      const locs = gmlst2loci(data.gmlst);
      if (locs.length == 1) {
        const r = locs[0];
        const e = invalidcoord(this.genome, r.chr, r.start, r.stop);
        if (e) {
          this.inputerr("this should not happen: gene error: " + e);
          return;
        }
        this.rglst = [
          {
            chr: r.chr,
            bstart: 0,
            bstop: this.genome.chrlookup[r.chr.toUpperCase()].len,
            start: r.start,
            stop: r.stop,
            reverse: this.showreverse
          }
        ];
        this.startidx = this.stopidx = 0;
        this.block_coord_updated();
        return;
      }
      this.coord.inputtipshow();
      for (const r of locs) {
        this.coord.inputtip.d.append("div").attr("class", "sja_menuoption").text(r.name + " " + r.chr + ":" + r.start + "-" + r.stop).on("click", () => {
          this.coord.inputtip.hide();
          this.rglst = [
            {
              chr: r.chr,
              bstart: 0,
              bstop: this.genome.chrlookup[r.chr.toUpperCase()].len,
              start: r.start,
              stop: r.stop,
              reverse: this.showreverse
            }
          ];
          this.startidx = this.stopidx = 0;
          this.block_coord_updated();
        });
      }
    } catch (e) {
      this.inputerr(e.message || e);
    }
  }
  block_jump_snp(s) {
    string2snp(this.genome, s).then((r) => {
      const span = Math.ceil(this.width / ntpxwidth);
      this.rglst = [
        {
          chr: r.chr,
          bstart: 0,
          bstop: this.genome.chrlookup[r.chr.toUpperCase()].len,
          start: Math.max(0, r.start - Math.ceil(span / 2)),
          stop: r.start + span,
          reverse: this.showreverse
        }
      ];
      this.startidx = this.stopidx = 0;
      this.addhlregion(r.chr, r.start, r.stop - 1);
      this.block_coord_updated();
    }).catch((err) => {
      this.inputerr(s + ": not a gene or SNP");
      if (err.stack) console.log(err.stack);
    });
  }
  inputerr(msg) {
    this.coord.inputtipshow();
    this.coord.inputtip.d.append("div").text(msg).style("border", "solid 1px red").style("padding", "10px 20px");
  }
  genemenu() {
    for (const tk of this.tklst) {
      if (tk.type == tkt2.usegm) {
        if (tk.controller) {
          tk.controller.paneoff();
        }
        break;
      }
    }
    const gm = this.usegm;
    if (!gm) {
      console.log("usegm missing!!");
      return;
    }
    this.usegmtip.clear();
    const menu = this.usegmtip.d;
    const sec1 = menu.append("div").style("padding", "20px").style("background-color", "#E6EEF5").style("margin-bottom", "20px");
    const description_div = sec1.append("div").style("width", "580px");
    if (!gm.description) {
      description_div.html(`${gm.name}: No description`);
    } else if (gm.description.length >= 120) {
      const truncDescrip = gm.description.substring(0, 100);
      let activeDesc = false;
      description_div.html(`${gm.name}: <strong>${truncDescrip}</strong> ...`);
      const a = sec1.append("a");
      a.text("Show More").style("display", "inline-block").on("click", () => {
        activeDesc = !activeDesc;
        description_div.html(
          activeDesc == true ? `${gm.name}: <strong>${gm.description}</strong>` : `${gm.name}: <strong>${truncDescrip}</strong> ...`
        );
        a.text(activeDesc == true ? "Hide" : "Show More");
      });
    } else {
      description_div.html(`${gm.name}: <strong>${gm.description}</strong>`);
    }
    const p2 = sec1.append("div").style("margin-top", "10px");
    p2.append("span").text(gm.isoform).style("padding-right", "10px");
    p2.append("a").attr("target", "_blank").attr("href", "https://www.ncbi.nlm.nih.gov/gene/?term=" + gm.isoform).style("padding-right", "10px").text("NCBI");
    p2.append("a").attr("target", "_blank").attr("href", "https://genome.ucsc.edu/cgi-bin/hgTracks?db=" + this.genome.name + "&position=" + gm.isoform).text("UCSC");
    p2.append("span").style("padding-left", "30px").html(
      gm.chr + ":" + (gm.start + 1) + "-" + gm.stop + '&nbsp;&nbsp;<span style="font-size:.7em">' + (gm.strand == "+" ? "FORWARD" : "REVERSE") + '</span>&nbsp;&nbsp;<span style="color:#555">' + bplen(gm.stop - gm.start) + "</span>"
    );
    const sec2 = menu.append("div").style("margin", "20px 30px 40px 30px");
    sec2.append("div").text("Switch display").style("font-size", "1.5em").style("color", "#555").style("margin-bottom", "20px");
    this.showgmmode4switch(sec2, true);
    if (this.allgm.length > 1) {
      const sec3 = menu.append("div").style("padding", "20px 30px 40px 30px");
      sec3.append("div").style("color", "#555").style("font-size", "1.5em").style("margin-bottom", "20px").text("Switch isoform");
      this.showisoform4switch(sec3, true);
    }
    this.usegmtip.showunder(this.ctrl.namebutt.node());
  }
  old_dshandle_new(dsname) {
    let ds = this.genome.datasets[dsname];
    if (!ds) {
      ds = this.ownds[dsname];
    }
    if (!ds) {
      this.error("unknown dsname " + dsname);
      return;
    }
    const box = this.ctrl.dshandleholder.append("div").attr("class", "sjpp-dshandleholder");
    const says = box.append("div").attr("class", "sja_opaque8 sjpp-dslabel").text(ds.label).on("click", async () => {
      this.pannedpx = void 0;
      this.resized = false;
      let tk = this.tklst.find((t) => {
        if (ds.isMds3) {
          if (t.type == tkt2.mds3 && t.mds && t.mds.label == ds.label) return t;
        } else if (t.type == tkt2.ds && t.ds && t.ds.label == ds.label) {
          return t;
        }
      });
      if (tk) {
        if (tk.hidden) {
          tk.hidden = false;
          this.tk_load(tk);
          this.setllabel();
        } else {
          this.tk_hide(tk);
        }
        this.tkchangeaffectlegend(tk);
        return;
      }
      if (ds.busy) return;
      if (ds.isMds3) {
        tk = this.block_addtk_template({ type: tkt2.mds3, dslabel: ds.label });
        this.tk_load(tk);
        return;
      }
      if (ds.legacyDsIsUninitiated) {
        const d = await dofetch3(`legacyDs?genome=${this.genome.name}&dsname=${ds.label}`);
        if (d.error) throw "invalid name";
        if (!d.ds) throw ".ds missing";
        Object.assign(ds, d.ds);
        const _ = await import("./legacyDataset-WFMH2UG3.js");
        _.validate_oldds(ds);
        delete ds.legacyDsIsUninitiated;
      }
      tk = this.block_addtk_template({ ds, type: tkt2.ds });
      dstkload(tk, this);
    }).on("mouseover", (event) => {
      if (ds.iscustom) {
        return;
      }
      if (!ds.dsinfo) {
        return;
      }
      this.blocktip.showunder(event.target).clear().d.append("div").style("font-size", "80%").style("padding", "10px").style("color", "#858585").attr("class", "sja_clb").text("ABOUT").on("click", () => {
        this.blocktip.clear();
        make_table_2col(this.blocktip.d, ds.dsinfo).style("padding", "10px");
      });
    });
    this.ds2handle[dsname] = {
      handle: box,
      handlesays: says
    };
  }
  viewrangeabovelimit(span) {
    if (span == void 0) {
      return false;
    }
    let len = 0;
    for (let i = this.startidx; i <= this.stopidx; i++) {
      const r = this.rglst[i];
      len += r.stop - r.start;
    }
    return len >= span;
  }
  seekcoord(chr, pos) {
    pos += 0.5;
    const hits = [];
    const overgene = this.usegm && chr == this.usegm.chr && this.gmmode != gmmode2.genomic;
    for (let i = 0; i < this.rglst.length; i++) {
      const r = this.rglst[i];
      if (r.chr != chr) continue;
      if (pos >= r.bstart && pos < r.bstop) {
        hits.push({
          ridx: i,
          x: (this.regioncumlen(i, true) + (r.reverse ? r.bstop - pos : pos - r.bstart)) * this.exonsf + i * this.regionspace
        });
        break;
      } else if (i > 0 && overgene) {
        const r0 = this.rglst[i - 1];
        if (r0.chr != chr) continue;
        if (r.reverse) {
          if (pos < r0.bstart && pos >= r.bstop) {
            hits.push({
              ridx: i,
              x: this.regioncumlen(i, true) * this.exonsf + i * this.regionspace - this.regionspace / 2
            });
            break;
          }
        } else {
          if (pos < r.bstart && pos >= r0.bstop) {
            hits.push({
              ridx: i,
              x: this.regioncumlen(i, true) * this.exonsf + i * this.regionspace - this.regionspace / 2
            });
            break;
          }
        }
      }
    }
    if (hits.length == 0 && overgene) {
      let startidx = null, stopidx = 0;
      for (let i = 0; i < this.rglst.length; i++) {
        if (startidx == null) {
          startidx = i;
        }
        stopidx = i;
      }
      if (startidx == null) {
        console.error("seekcoord: null startidx");
      } else {
        const r1 = this.rglst[startidx];
        const r2 = this.rglst[stopidx];
        if (this.usegm.strand == "+") {
          if (pos < r1.bstart) {
            hits.push({
              ridx: startidx,
              x: this.regioncumlen(startidx, true) * this.exonsf + startidx * this.regionspace
            });
          } else if (pos >= r2.bstop) {
            hits.push({
              ridx: stopidx,
              x: this.exonsf * (this.regioncumlen(stopidx, true) + r2.bstop - r2.bstart) + stopidx * this.regionspace
            });
          } else {
            console.error(chr + ":" + pos + " not mapped to gene");
          }
        } else {
          if (pos < r2.bstart) {
            hits.push({
              ridx: stopidx,
              x: this.exonsf * (this.regioncumlen(stopidx, true) + r2.bstop - r2.bstart) + stopidx * this.regionspace
            });
          } else if (pos >= r1.bstop) {
            hits.push({
              ridx: startidx,
              x: this.regioncumlen(startidx, true) * this.exonsf + startidx * this.regionspace
            });
          } else {
            console.error(chr + ":" + pos + " not mapped to gene");
          }
        }
      }
    }
    const reduct = this.regioncumlen(this.startidx) * this.exonsf + this.startidx * this.regionspace;
    for (const h of hits) {
      h.x -= reduct;
    }
    if (this.subpanels.length) {
      let x = this.width;
      for (const [idx, r] of this.subpanels.entries()) {
        x += r.leftpad;
        if (chr == r.chr && pos >= r.start && pos <= r.stop) {
          hits.push({
            subpanelidx: idx,
            x: x + r.exonsf * (pos - r.start)
          });
        }
        x += r.width;
      }
    }
    return hits;
  }
  /*
  seekrange(chr,start,stop) {
  	// not in use
  	let startpx=-1,
  		stoppx=-1
  	for(let i=this.startidx; i<=this.stopidx; i++) {
  		const r=this.rglst[i]
  		if(r.chr!=chr) continue
  		const start0=Math.max(start,r.start)
  		const stop0 =Math.min(stop,r.stop)
  		if(start0 < stop0) {
  			const bp=this.regioncumlen(i)
  			if(startpx==-1) {
  				startpx=(bp+(r.reverse ? r.stop-stop0 : start0-r.start))*this.exonsf+i*this.regionspace
  			}
  			stoppx=(bp+(r.reverse ? r.stop-start0 : stop0-r.start))*this.exonsf+i*this.regionspace
  		}
  	}
  	return [startpx,stoppx]
  }
  */
  /** __tk__ **/
  setllabel() {
    let w = 10;
    for (const tk of this.tklst) {
      if (tk.hidden) {
        continue;
      }
      w = Math.max(w, 100, tk.leftLabelMaxwidth + 20);
    }
    this.leftheadw = w;
    this.hlregion.g.transition().attr("transform", "translate(" + (this.leftheadw + this.lpad) + ",0)");
    this.coord.g0.transition().attr("transform", "translate(" + (this.leftheadw + this.lpad) + "," + (this.coordyp1 + this.rulerheight) + ")");
    const entirewidth = this.leftheadw + this.lpad + this.width + this.subpanels.reduce((i, j) => i + j.leftpad + j.width, 0) + this.rpad;
    for (const tk of this.tklst) {
      tk.gleft.transition().attr("transform", "translate(" + this.leftheadw + ",0)");
      tk.gmiddle.transition().attr("transform", "translate(" + (this.leftheadw + this.lpad) + ",0)");
      tk.gright.transition().attr("transform", "translate(" + entirewidth + ",0)");
    }
    this.blocksetw();
  }
  tk_remove(i) {
    const oldt = this.tklst[i];
    if (oldt.type == tkt2.ds && oldt.ds && oldt.ds.iscustom) {
      delete this.genome.datasets[oldt.ds.label];
      const ds = this.ownds[oldt.ds.label];
      if (ds) {
        delete this.ownds[ds.label];
        if (ds.parentname) {
          const parenthandle = this.ds2handle[ds.parentname];
          if (parenthandle && parenthandle.childicon) {
            const count = Number.parseInt(parenthandle.childicon.text());
            if (count == 1) {
              parenthandle.childicon.remove();
              delete parenthandle.childicon;
            } else {
              parenthandle.childicon.text(count - 1);
            }
          }
        }
      }
    }
    this.tklst[i].g.remove();
    this.tklst.splice(i, 1);
    this.setllabel();
    this.block_setheight();
    if (oldt.type == tkt2.ds) {
      const dshandle = this.ds2handle[oldt.name];
      if (dshandle) {
        dshandle.handlesays.style("background-color", "white").style("color", "black");
      }
      if (oldt.eplst) {
        for (const ep of oldt.eplst) {
          if (ep.handle) {
            ep.handle.remove();
          }
          if (ep.pane) {
            ep.pane.pane.remove();
          }
        }
      }
    }
    if (oldt.tr_legend) {
      disappear(oldt.tr_legend, true);
    }
    if (this.onAddRemoveTk) this.onAddRemoveTk(oldt);
  }
  deletecustomdsbyname(dsname) {
    for (let i = 0; i < this.tklst.length; i++) {
      const t = this.tklst[i];
      if (t.type == tkt2.ds && t.ds.label == dsname) {
        this.tk_remove(i);
        break;
      }
    }
  }
  addchilddsnoload(childds) {
    const paname = childds.parentname;
    const parenthandle = this.ds2handle[paname];
    if (parenthandle) {
      const d = parenthandle.childicon;
      if (d) {
        d.text(Number.parseInt(d.text()) + 1);
      } else {
        parenthandle.childicon = parenthandle.handle.append("div").style("display", "inline-block").style("margin-left", "1px").style("padding", "2px 5px").style("background-color", "#ccc").classed("sja_opaque8", true).text(1).on("click", (event) => {
          const div = this.tip.clear().showunder(event.target).d.append("div").style("padding", "20px");
          div.append("div").text("Click to remove").style("font-size", ".9em").style("color", "#858585").style("margin-bottom", "10px");
          for (const tk of this.tklst) {
            if (!tk.ds || tk.ds.parentname != paname) continue;
            const row = div.append("div").classed("sja_menuoption", true).text(tk.ds.label);
            row.on("click", () => {
              row.remove();
              this.deletecustomdsbyname(tk.ds.label);
            });
          }
        });
      }
    }
    this.ownds[childds.label] = childds;
  }
  block_addtk_template(template) {
    const tk = {
      height_main: 25,
      height: 30,
      // template.tkid will override
      tkid: Math.random().toString(),
      toppad: 5,
      bottompad: 5,
      yoff: 0,
      axisfontsize: 12,
      busy: false,
      leftLabelMaxwidth: 0,
      rightheadw_tk: this.rightheadw,
      subpanels: []
      // to keep in sync with block.subpanels
    };
    for (const k in template) {
      tk[k] = template[k];
    }
    switch (template.type) {
      case tkt2.bampile:
        bampilefromtemplate(tk, template);
        break;
      case tkt2.ds:
        if (!tk.ds) {
          this.error("dstk template missing .ds");
          return;
        }
        if (!tk.ds.label) {
          this.error("dstk template missing .ds.label");
          return;
        }
        tk.name = tk.ds.label;
        tk.dsuninitiated = true;
        break;
      case tkt2.pgv:
        const e1 = pgvfromtemplate(tk, template);
        if (e1) {
          this.error(e1);
          return;
        }
        break;
      case tkt2.ld:
        const e14 = ldfromtemplate(tk, template);
        if (e14) {
          this.error(e14);
          return;
        }
        break;
      case tkt2.bam:
        const e12 = bamfromtemplate(tk, template);
        if (e12) {
          this.error(e12);
          return;
        }
        break;
      case tkt2.usegm:
        gmtkfromtemplate(tk);
        break;
      case tkt2.bedj:
        const e2 = bedjfromtemplate(tk, template);
        if (e2) {
          this.error(e2);
        }
        break;
      case tkt2.junction:
        const e3 = junctionfromtemplate(tk, template);
        if (e3) {
          this.error(e3);
          return;
        }
        break;
      /*
      case client.tkt.ai:
      	tk.covermax=tk.readdepthcutoff
      	delete tk.readdepthcutoff
      	const h=Math.max(60,(document.body.clientHeight-200)/12)
      	tk.rowheight=Math.ceil(h)
      	tk.barheight=Math.ceil(h/2)
      	tk.rowspace=5
      	tk.uninit=true
      	break
      */
      case tkt2.aicheck:
        aicheckfromtemplate(tk, template);
        break;
      case tkt2.bigwig:
        bigwigfromtemplate(tk, template);
        break;
      case tkt2.bigwigstranded:
        bigwigstrandedfromtemplate(tk, template);
        break;
      case tkt2.bam:
        tk.stackheight = tk.stackheight || 10;
        tk.barheight = tk.barheight || 80;
        tk.fcolor = tk.fcolor || "#005EBD";
        tk.rcolor = tk.rcolor || "#D66B00";
        tk.mmcolor = tk.mmcolor || "#FF3D3D";
        break;
      case tkt2.mdsjunction:
        const e6 = mdsjunctionfromtemplate(tk, template);
        if (e6) {
          this.error(e6);
          return;
        }
        break;
      case tkt2.mdssvcnv:
        const e7 = mdssvcnvfromtemplate(tk, template);
        if (e7) {
          this.error(e7);
          return;
        }
        break;
      case tkt2.mds3:
        const e13 = mds3_fromtemplate(tk, template);
        if (e13) {
          this.error(e13);
          return;
        }
        break;
      case tkt2.j2:
        const e15 = j2_fromtemplate(tk, template);
        if (e15) {
          this.error(e15);
          return;
        }
        break;
      case tkt2.dnameth:
        break;
      case tkt2.mdsexpressionrank:
        const e8 = mdsexpressionrankfromtemplate(tk, template, this);
        if (e8) {
          this.error(e8);
          return;
        }
        break;
      case tkt2.hicstraw:
        const e4 = hicstrawfromtemplate(tk, template);
        if (e4) {
          this.error(e4);
          return;
        }
        break;
      default:
        this.error("addtk: unknown template tk type " + template.type);
    }
    this.tklst.push(tk);
    this.block_maketk(tk);
    this.blocksetw();
    return tk;
  }
  block_maketk(tk) {
    tk.tktip = new Menu({ padding: "15px" });
    tk.tkconfigtip = new Menu({ padding: "15px" });
    tk.g = this.gbase.append("g").attr("data-testid", "sja_sample_menu_opener").attr("transform", "translate(0,0)");
    tk.gtksubpanels = tk.g.append("g");
    tk.gmiddle = tk.g.append("g").attr("transform", "translate(" + (this.leftheadw + this.lpad) + ",0)");
    tk.tkbodybgrect = tk.gmiddle.append("rect").attr("fill", "white").attr("fill-opacity", 0);
    tk.glider = tk.gmiddle.append("g").attr("transform", "translate(0,0)").style("cursor", "default");
    tk.gleft = tk.g.append("g").attr("transform", "translate(" + this.leftheadw + ",0)");
    tk.gright = tk.g.append("g").attr("transform", "translate(" + (this.leftheadw + this.lpad + this.width + this.rpad) + ",0)");
    tk.tklabel = this.maketklefthandle(tk).attr("class", null).attr("font-weight", "bold");
    if (tk.name) {
      const labeltruncated = tk.name.length >= 25;
      if (labeltruncated) {
        tk.tklabel.text(tk.name.substring(0, 20) + " ...");
      } else {
        tk.tklabel.text(tk.name);
      }
      if (labeltruncated || tk.list_description) {
        let tktip_active = false;
        tk.tktip.onHide = () => {
          tktip_active = false;
        };
        tk.tklabel.on("mouseover", (event) => {
          if (tktip_active == true) return;
          showTkLabelTooltip(event, tk, labeltruncated);
          tktip_active = false;
        });
        tk.tklabel.on("mouseout", () => {
          if (tktip_active == true) return;
          tk.tktip.hide();
        });
        tk.tklabel.on("click", (event) => {
          tktip_active = !tktip_active;
          if (tktip_active == true) {
            showTkLabelTooltip(event, tk, labeltruncated);
          }
        });
      }
      tk.leftLabelMaxwidth = tk.tklabel.node().getBBox().width;
    } else {
    }
    function showTkLabelTooltip(event, tk2, labeltruncated) {
      tk2.tktip.clear().show(event.clientX, event.clientY - 30);
      if (labeltruncated) {
        const d = tk2.tktip.d.append("div").text(tk2.name);
        if (tk2.list_description) d.style("margin-bottom", "5px");
      }
      if (tk2.list_description) {
        make_table_2col(tk2.tktip.d.append("div"), tk2.list_description).style("margin", "0px");
      }
    }
    tk.pica = {
      g: tk.gmiddle.append("g")
    };
    tk.cloak = tk.gmiddle.append("g").attr("transform", "scale(0)");
    tk.cloakbox = tk.cloak.append("rect").attr("fill", "white").attr("fill-opacity", 0);
    tk.cloaktext = tk.cloak.append("text").attr("data-testid", "loading_message").text("Loading ...").attr("fill", defaultcolor).attr("fill-opacity", 0).attr("font-weight", "bold").attr("font-size", "18px").attr("text-anchor", "middle").attr("dominant-baseline", "middle");
    tk.cloakline = tk.cloak.append("line").attr("stroke", defaultcolor).attr("stroke-width", "2px");
    switch (tk.type) {
      case tkt2.bampile:
        bampilemaketk(tk, this);
        break;
      case tkt2.ds:
        dsmaketk(tk, this);
        break;
      case tkt2.pgv:
        pgvmaketk(tk, this);
        break;
      case tkt2.ld:
        ldmaketk(tk, this);
        break;
      case tkt2.bam:
        bammaketk(tk, this);
        break;
      case tkt2.usegm:
        gmtkmaketk(tk, this);
        break;
      case tkt2.bedj:
        bedjmaketk(tk, this);
        break;
      case tkt2.junction:
        junctionmaketk(tk, this);
        break;
      case tkt2.aicheck:
        aicheckmaketk(tk, this);
        break;
      case tkt2.bigwig:
        bigwigmaketk(tk, this);
        break;
      case tkt2.bigwigstranded:
        bigwigstrandedmaketk(tk, this);
        break;
      case tkt2.mdsjunction:
        mdsjunctionmaketk(tk, this);
        break;
      case tkt2.mdssvcnv:
        mdssvcnvmaketk(tk, this);
        break;
      case tkt2.mds3:
        mds3_maketk(tk, this);
        break;
      case tkt2.j2:
        j2_maketk(tk, this);
        break;
      case tkt2.dnameth:
        break;
      case tkt2.mdsexpressionrank:
        mdsexpressionrankmaketk(tk, this);
        break;
      case tkt2.hicstraw:
        hicstrawmaketk(tk, this);
        break;
      default:
        this.error("maketk: unknown template tk type " + tk.type);
    }
    this.setllabel();
    tk.gmiddle.on("mousedown", (event) => {
      if (this.busy) return;
      if (event.which == 3) {
        return;
      }
      this.busy = true;
      this.resized = false;
      event.preventDefault();
      const body = select(document.body);
      const x0 = this.rotated ? event.clientY : event.clientX;
      body.on("mousemove", (event2) => {
        const xoff = (this.rotated ? event2.clientY : event2.clientX) - x0;
        this.panning(xoff);
      });
      body.on("mouseup", (event2) => {
        body.on("mousemove", null).on("mouseup", null);
        const xoff = (this.rotated ? event2.clientY : event2.clientX) - x0;
        this.pannedby(xoff);
      });
    });
    tk.gleft.on("mousedown", (event) => {
      event.preventDefault();
      const body = select(document.body);
      let y0 = event.clientY;
      body.on("mousemove", (event2) => {
        const dy = event2.clientY - y0;
        tk.g.attr("transform", "translate(0," + (tk.yoff + dy) + ")");
        let tkidx = 0;
        for (let i = 0; i < this.tklst.length; i++) {
          if (this.tklst[i].tkid == tk.tkid) {
            tkidx = i;
            break;
          }
        }
        if (dy < 0 && tkidx > 0) {
          let t2idx = tkidx - 1, t2 = this.tklst[t2idx];
          while (t2.hidden) {
            t2idx--;
            if (t2idx < 0) {
              return;
            }
            t2 = this.tklst[t2idx];
          }
          if (!t2) {
            return;
          }
          if (-dy >= t2.height) {
            this.tklst[t2idx] = tk;
            this.tklst[tkidx] = t2;
            tk.yoff = t2.yoff - t2.toppad + tk.toppad;
            t2.yoff += tk.height;
            t2.g.transition().attr("transform", "translate(0," + t2.yoff + ")");
            y0 = event2.clientY;
            if (tk.type == tkt2.usegm && t2.type == tkt2.ds && t2.aboveprotein) {
              skewer_flip(t2);
            } else if (t2.type == tkt2.usegm && tk.type == tkt2.ds && !tk.aboveprotein) {
              skewer_flip(tk);
            }
          }
        } else if (dy > 0 && tkidx < this.tklst.length - 1) {
          let t2idx = tkidx + 1, t2 = this.tklst[t2idx];
          while (t2.hidden) {
            t2idx++;
            if (t2idx >= this.tklst.length) {
              return;
            }
            t2 = this.tklst[t2idx];
          }
          if (!t2) {
            return;
          }
          if (dy >= t2.height) {
            this.tklst[t2idx] = tk;
            this.tklst[tkidx] = t2;
            t2.yoff = tk.yoff - tk.toppad + t2.toppad;
            tk.yoff += t2.height;
            t2.g.transition().attr("transform", "translate(0," + t2.yoff + ")");
            y0 = event2.clientY;
            if (tk.type == tkt2.usegm && t2.type == tkt2.ds && !t2.aboveprotein) {
              skewer_flip(t2);
            } else if (t2.type == tkt2.usegm && tk.type == tkt2.ds && tk.aboveprotein) {
              skewer_flip(tk);
            }
          }
        }
      });
      body.on("mouseup", () => {
        tk.g.transition().attr("transform", "translate(0," + tk.yoff + ")");
        body.on("mousemove", null).on("mouseup", null);
      });
    });
  }
  panning(xoff) {
    if (this.showreverse) {
      xoff *= -1;
    }
    this.coord.g.attr("transform", "translate(" + xoff + ",0)");
    for (const tk of this.tklst) {
      tk.glider.attr("transform", "translate(" + xoff + ",0)");
      if (tk.type == tkt2.pgv) {
        for (const t of tk.tracks) {
          t.immobileg.attr("transform", "translate(" + -xoff + ",0)");
        }
      }
    }
    for (const r of this.hlregion.lst) {
      r.rect.attr("x", r.x + xoff);
    }
    if (this.onpanning) {
      this.onpanning(xoff);
    }
  }
  pannedby(xoff) {
    if (xoff == 0) {
      this.busy = false;
      this.pannedpx = void 0;
      return;
    }
    if (this.showreverse) {
      xoff *= -1;
    }
    let back = false;
    if (xoff < 0) {
      if (this.stopidx == this.rglst.length - 1) {
        const r = this.rglst[this.stopidx];
        if (r.reverse) {
          if (r.start <= r.bstart) back = true;
        } else {
          if (r.stop >= r.bstop) back = true;
        }
      }
    } else {
      if (this.startidx == 0) {
        const r = this.rglst[0];
        if (r.reverse) {
          if (r.stop >= r.bstop) back = true;
        } else {
          if (r.start <= r.bstart) back = true;
        }
      }
    }
    if (back) {
      this.coord.g.transition().attr("transform", "translate(0,0)");
      for (const t of this.tklst) {
        t.glider.transition().attr("transform", "translate(0,0)");
      }
      this.busy = false;
      this.pannedpx = void 0;
      for (const r of this.hlregion.lst) {
        r.rect.transition().attr("x", r.x);
      }
      if (this.onpanning) {
        this.onpanning(0);
      }
      return;
    }
    this.pannedpx = xoff;
    this.zoomedin = false;
    this.zoom2px(-xoff, this.width - xoff);
  }
  tk_hide(tk) {
    tk.hidden = true;
    tk.g.remove();
    if (tk.eplst) {
      for (const ep of tk.eplst) {
        if (ep.pane && ep.pane.pane && ep.pane.pane.style("display") != "none") {
          ep.epaintfold(this);
        }
      }
    }
    this.setllabel();
    this.block_setheight();
    if (tk.type == tkt2.ds) {
      const hd = this.ds2handle[tk.name];
      if (hd) {
        hd.handlesays.style("background-color", "#999").style("color", "white");
      }
    }
    if (tk.tr_legend) {
      disappear(tk.tr_legend);
    }
  }
  tkchangeaffectlegend(tk) {
    if (!this.legend) return;
    if (tk.type == tkt2.ds) {
      let dsshown = false;
      for (const t of this.tklst) {
        if (!t.hidden && t.type == tkt2.ds) {
          dsshown = true;
          break;
        }
      }
      if (dsshown) {
        this.legend.tr_mclass.style("display", "table-row");
        legend_mclass(this);
        this.legend.tr_morigin.style("display", "table-row");
        legend_morigin(this);
      } else {
        this.legend.tr_mclass.style("display", "none");
        this.legend.tr_morigin.style("display", "none");
      }
    }
  }
  tk_load_all() {
    for (const t of this.tklst) {
      t.busy = true;
    }
    for (const t of this.tklst) {
      this.tk_load(t);
    }
  }
  tk_load(tk) {
    if (tk.hidden) {
      if (tk.g) {
        tk.g.remove();
      }
      return;
    }
    if (!tk.g.node().parentNode) {
      this.gbase.node().appendChild(tk.g.node());
    }
    if (tk.tr_legend && tk.tr_legend.style("display") == "none") {
      appear(tk.tr_legend, "table-row");
    }
    tk.busy = true;
    switch (tk.type) {
      case tkt2.bampile:
        bampileload(tk, this);
        break;
      case tkt2.pgv:
        pgvload(tk, this);
        break;
      case tkt2.ld:
        ldload(tk, this);
        break;
      case tkt2.bam:
        bamload(tk, this);
        break;
      case tkt2.ds:
        const hd = this.ds2handle[tk.name];
        if (hd) {
          hd.handlesays.style("background-color", "#ddd").style("color", "black");
        }
        if (tk.dsuninitiated || !this.usegm || this.gmmode == gmmode2.genomic || this.gmmodepast == gmmode2.genomic) {
          dstkload(tk, this);
          return;
        }
        dstkrender(tk, this);
        break;
      case tkt2.usegm:
        gmtkrender(tk, this);
        break;
      case tkt2.bigwig:
        bigwigload(tk, this);
        break;
      case tkt2.aicheck:
        aicheckload(tk, this);
        break;
      case tkt2.bigwigstranded:
        bigwigstrandedload(tk, this);
        break;
      case tkt2.junction:
        junctionload(tk, this);
        break;
      case tkt2.bam:
        this.loadtk_bam(tk);
        break;
      case tkt2.bedj:
        bedjload(tk, this);
        break;
      case tkt2.mdsjunction:
        mdsjunctionload(tk, this);
        break;
      case tkt2.mdssvcnv:
        mdssvcnvload(tk, this);
        break;
      case tkt2.mds3:
        mds3_load(tk, this);
        break;
      case tkt2.j2:
        j2_load(tk, this);
        break;
      case tkt2.dnameth:
        import("./tk-EFO3RXRX.js").then((_) => _.loadTk(tk, this));
        break;
      case tkt2.mdsexpressionrank:
        mdsexpressionrankload(tk, this);
        break;
      case tkt2.hicstraw:
        hicstrawload(tk, this);
        break;
      default:
        this.error("tk_load: unknown tk type");
    }
    if (this.onAddRemoveTk) this.onAddRemoveTk(tk, true);
  }
  cloakOn() {
    const w = Number(this.svg.attr("width")), h = Number(this.svg.attr("height"));
    this.gCloak.attr("transform", "scale(1)");
    this.gCloakRect.attr("width", w).attr("height", h).transition().duration(600).attr("fill-opacity", 0.5);
    this.gCloakWord.attr("x", w / 2).attr("y", h / 2).transition().duration(600).attr("fill-opacity", 1);
  }
  cloakOff() {
    this.gCloak.attr("transform", "scale(0)");
  }
  tkcloakon(tk) {
    tk.busy = true;
    this.busy = true;
    tk.cloak.attr("transform", "scale(1)");
    tk.cloakbox.attr("width", this.width).attr("height", tk.height).transition().duration(600).attr("fill-opacity", 0.5);
    tk.cloaktext.attr("x", this.width / 2).attr("y", tk.height / 2).transition().duration(600).attr("fill-opacity", 1);
    tk.cloakline.attr("y1", tk.height).attr("y2", tk.height).attr("x2", 0);
    if (tk.gerror) {
      tk.gerror.remove();
    }
  }
  tkcloakoff(tk, data) {
    tk.busy = false;
    this.ifbusy();
    tk.cloak.attr("transform", "scale(0)");
    tk.cloakbox.attr("fill-opacity", 0).attr("height", 0);
    tk.cloaktext.attr("fill-opacity", 0);
    tk.cloakline.attr("x2", 0);
    tk.glider.attr("transform", "translate(0,0)");
    if (tk.gerror) {
      tk.gerror.remove();
    }
    if (!data) {
      this.tkerror(tk, "Server error ...");
    } else if (data.error) {
      this.tkerror(tk, data.error);
    }
  }
  ifbusy() {
    let quiet = true;
    for (const t of this.tklst) {
      if (!t.hidden && t.busy) quiet = false;
    }
    for (const r of this.rglst) {
      if (r.busy) quiet = false;
    }
    if (quiet) {
      this.busy = false;
      this.add_subpanel();
      while (this.onloadalltk.length > 0) {
        const task = this.onloadalltk.pop();
        task();
      }
      if (this.onloadalltk_always) {
        this.onloadalltk_always(this);
      }
    }
  }
  tkprogress(tk, percent) {
    tk.cloakline.attr("x2", this.width * percent);
  }
  tkerror(tk, msg, y) {
    tk.gerror = tk.glider.append("text").text(msg.length > this.width / 10 ? msg.substring(0, this.width / 10 - 20) + "..." : msg).attr("x", this.width / 2).attr("text-anchor", "middle").attr("y", y ? y : (tk.height_main - tk.toppad - tk.bottompad) / 2).attr("dominant-baseline", "central").attr("font-size", "14px");
  }
  block_setheight() {
    let h = this.coord.height;
    for (const t of this.tklst) {
      if (t.hidden) continue;
      t.yoff = h + t.toppad;
      t.g.transition().attr("transform", "translate(0," + t.yoff + ")");
      if (!Number.isFinite(t.height_main)) {
        if (this.debugmode) {
          console.log("block_setheight: invalid height_main for " + t.name);
        }
        continue;
      }
      {
        const lst = t.subpanels.map((i) => i.height);
        lst.push(t.height_main);
        t.height = Math.max(...lst);
      }
      h += t.height;
      t.tkbodybgrect.attr("width", this.width).attr("height", t.height);
      for (const [i, p] of t.subpanels.entries()) {
        p.subpaneltkbgrect.attr("width", this.subpanels[i].width).attr("height", t.height);
      }
    }
    for (const p of this.subpanels) {
      p.subpanelbgrect.attr("height", h);
      p.subpanelleftborder.attr("height", h);
    }
    this.svg.transition().attr("height", h);
    for (const r of this.hlregion.lst) {
      r.rect.attr("height", h);
    }
    if (this.onsetheight) {
      this.onsetheight(h);
    }
  }
  tkarg_bedj(tk) {
    const par = {
      name: tk.name,
      genome: this.genome.name,
      rglst: this.tkarg_rglst(),
      stackheight: tk.stackheight,
      stackspace: tk.stackspace,
      regionspace: this.regionspace,
      width: this.width,
      devicePixelRatio: window.devicePixelRatio > 1 ? window.devicePixelRatio : 1
    };
    if (tk.bedItems) {
      par.bedItems = tk.bedItems;
    } else if (tk.file) {
      par.file = tk.file;
      par.isCache = tk.isCache;
    } else {
      par.url = tk.url;
      if (tk.indexURL) par.indexURL = tk.indexURL;
    }
    if (tk.color) par.color = tk.color;
    if (tk.categories) par.categories = tk.categories;
    if (tk.translatecoding) par.translatecoding = 1;
    if (tk.onerow) par.onerow = 1;
    if (tk.usevalue) par.usevalue = tk.usevalue;
    if (tk.bplengthUpperLimit) par.bplengthUpperLimit = tk.bplengthUpperLimit;
    if (tk.hideItemNames) par.hideItemNames = tk.hideItemNames;
    if (tk.filterByName) par.filterByName = tk.filterByName;
    if (this.usegm && this.gmmode != gmmode2.genomic) {
      par.gmregion = this.tkarg_maygm(tk)[0];
      par.isoform = this.usegm.isoform;
    }
    return par;
  }
  bedj_tooltip(tk, data, panel) {
    let tipnum = 0;
    if (data.mapisoform) tipnum += data.mapisoform.length;
    if (data.mapexon) tipnum += data.mapexon.length;
    if (data.mapaa) tipnum += data.mapaa.length;
    const img = (panel || tk).img;
    if (tipnum) {
      img.on("mousemove", (event) => {
        if (this.busy) return;
        const lst = [];
        const p = pointer(event, img.node());
        let stacknumber;
        if (data.mapisoform) {
          for (const i of data.mapisoform) {
            const y = (i.y - 1) * (tk.stackheight + tk.stackspace);
            if (i.x1 < p[0] && i.x2 > p[0] && y < p[1] && y + tk.stackheight > p[1]) {
              stacknumber = i.y;
              lst.push(
                i.name + ' <span style="font-size:.7em">' + i.chr + ":" + (i.start + 1) + "-" + i.stop + " " + bplen(i.stop - i.start) + "</span>"
              );
            }
          }
        }
        if (data.mapexon) {
          for (const i of data.mapexon) {
            const y = (i.y - 1) * (tk.stackheight + tk.stackspace);
            if (i.x1 < p[0] && i.x2 > p[0] && y < p[1] && y + tk.stackheight > p[1]) {
              stacknumber = i.y;
              lst.push(
                i.name + ' <span style="font-size:.7em">' + i.chr + ":" + (i.start + 1) + "-" + i.stop + " " + bplen(i.stop - i.start) + "</span>"
              );
            }
          }
        }
        if (data.mapaa) {
          for (const i of data.mapaa) {
            const y = (i.y - 1) * (tk.stackheight + tk.stackspace);
            if (i.x1 < p[0] && i.x2 > p[0] && y < p[1] && y + tk.stackheight > p[1]) {
              stacknumber = i.y;
              lst.push(i.name);
              break;
            }
          }
        }
        if (lst.length) {
          tk.tktip.clear();
          for (const i of lst) {
            tk.tktip.d.append("div").html(i);
          }
          tk.tktip.show(
            event.clientX,
            img.node().getBoundingClientRect().top + stacknumber * (tk.stackheight + tk.stackspace) - 10
          );
        } else {
          tk.tktip.hide();
        }
      }).on("mouseout", () => {
        tk.tktip.hide();
      });
      if (data.mapisoform) {
        if (tk.itemurl_appendname) {
          img.on("click", (event) => {
            const p = pointer(event, img.node());
            for (const i of data.mapisoform) {
              const y = (i.y - 1) * (tk.stackheight + tk.stackspace);
              if (i.x1 < p[0] && i.x2 > p[0] && y < p[1] && y + tk.stackheight > p[1] && i.name) {
                window.open(tk.itemurl_appendname + i.name);
                return;
              }
            }
          });
        } else if (data.mapisoform.find((i) => i.isoform)) {
          if (tk.__isgene) {
            if (this.tklst.find((i) => i.type == "bam")) {
            } else {
              img.on("click", (event) => {
                const p = pointer(event, img.node());
                for (const i of data.mapisoform) {
                  const y = (i.y - 1) * (tk.stackheight + tk.stackspace);
                  if (i.x1 < p[0] && i.x2 > p[0] && y < p[1] && y + tk.stackheight > p[1] && i.isoform) {
                    tk.tkconfigtip.clear().show(event.clientX - 40, event.clientY).d.append("div").attr("class", "sja_menuoption").text("Gene/protein view for " + i.isoform).on("click", () => {
                      tk.tkconfigtip.hide();
                      this.to_proteinview(i.isoform, tk);
                    });
                    return;
                  }
                }
              });
            }
          }
        } else {
          img.on("click", null);
        }
      } else {
        img.on("click", null);
      }
    } else {
      img.on("mouseover", null).on("click", null);
    }
  }
  /* show protein view for a given isoform
  and bring along current tracks
  if fromgenetk is provided, will skip this track
  */
  to_proteinview(isoform, fromgenetk) {
    const sandbox = newSandboxDiv(this.tklst.find((i) => i.type == "mds3")?.newChartHolder || this.holder0);
    sandbox.header.text(isoform);
    const arg = {
      genome: this.genome,
      debugmode: this.debugmode,
      holder: sandbox.body,
      tklst: [],
      query: isoform
    };
    let has_mds3 = false;
    for (const tk of this.tklst) {
      if (fromgenetk && tk.tkid == fromgenetk.tkid) {
        continue;
      }
      if (tk.type == tkt.mdsexpressionrank) {
        continue;
      }
      if (tk.type == "mds3") {
        has_mds3 = true;
        arg.tklst.push(tk.duplicateTk());
        continue;
      }
      arg.tklst.push(tk);
      console.log("tk used as-is");
    }
    if (!has_mds3 && this.genome.datasets) {
      for (const dslabel in this.genome.datasets) {
        const ds = this.genome.datasets[dslabel];
        if (!ds || !(ds.isMds || ds.isMds3) || ds.noHandleOnClient) continue;
        arg.tklst.push({ type: tkt2.mds3, dslabel });
      }
    }
    block_init_default(arg);
  }
  tkarg_rglst() {
    const lst = [];
    for (let i = this.startidx; i <= this.stopidx; i++) {
      const r = this.rglst[i];
      lst.push({
        chr: r.chr,
        start: r.start,
        stop: r.stop,
        width: r.width,
        reverse: r.reverse
      });
    }
    return lst;
  }
  tkarg_maygm(tk) {
    if (!this.usegm || this.gmmode == gmmode2.genomic) {
      return this.tkarg_rglst();
    }
    const r = this.rglst[this.startidx];
    const reverse = r.reverse;
    if (tk.type == tkt2.ds || tk.mds) {
      return [
        {
          chr: this.usegm.chr,
          start: this.usegm.start,
          stop: this.usegm.stop,
          width: this.width,
          reverse
        }
      ];
    }
    let min = Math.min(r.start, r.stop);
    let max = Math.max(r.start, r.stop);
    for (let i = this.startidx + 1; i <= this.stopidx; i++) {
      const r2 = this.rglst[i];
      min = Math.min(min, r2.start, r2.stop);
      max = Math.max(max, r2.start, r2.stop);
    }
    return [
      {
        chr: this.usegm.chr,
        start: min,
        stop: max,
        width: this.width,
        reverse
      }
    ];
  }
  tkarg_q(tk) {
    const a = {
      genome: this.genome.name,
      name: tk.name,
      rglst: this.tkarg_rglst(),
      regionspace: this.regionspace,
      width: this.width,
      file: tk.file,
      url: tk.url,
      indexURL: tk.indexURL,
      // for bedgraph
      barheight: tk.barheight,
      minv: tk.scale.min,
      maxv: tk.scale.max,
      percentile: tk.scale.percentile,
      autoscale: tk.scale.auto,
      pcolor: tk.pcolor,
      pcolor2: tk.pcolor2,
      ncolor: tk.ncolor,
      ncolor2: tk.ncolor2,
      devicePixelRatio: window.devicePixelRatio > 1 ? window.devicePixelRatio : 1
    };
    if (tk.normalize && !tk.normalize.disable) {
      a.dividefactor = tk.normalize.dividefactor;
    }
    return a;
  }
  maketkconfighandle(tk) {
    return tk.gright.append("text").text("CONFIG").attr("fill", "#555").attr("font-size", this.labelfontsize).attr("y", this.labelfontsize).attr("class", "sja_clbtext2");
  }
  /* clears tk.tkconfigtip and shows it under the CONFIG handle. The handle is at the right edge of the block, often of
  the window, so the panel shifts left as needed to fit in the window, for an assumed width: it is still empty when
  shown, so Menu.show() cannot measure it. width: of a panel wider than most */
  showtkconfigtip(tk, width = 300) {
    const margin = 20;
    const handle = tk.config_handle.node();
    const left = handle.getBoundingClientRect().left;
    const offsetX = Math.max(-left, Math.min(0, window.innerWidth - margin - width - left));
    return tk.tkconfigtip.clear().showunder(handle, { offsetX });
  }
  maketklefthandle(tk, y) {
    return tk.gleft.append("text").attr("font-size", this.labelfontsize).attr("y", this.labelfontsize / 2 + (y || 0)).attr("text-anchor", "end").attr("dominant-baseline", "central").attr("class", "sja_clbtext2").attr("fill", "black").attr("x", this.tkleftlabel_xshift);
  }
  /** __tk__ end **/
  /** __gm__ **/
  setgmmode(mode, willupdate) {
    if (!mode) return this.error("setgmmode: no given mode");
    if (typeof mode != "string") return this.error("setgmmode: mode value is not string");
    if (!this.usegm) return this.error("setgmmode: this.usegm missing");
    this.rglst = [];
    const c = this.genome.chrlookup[this.usegm.chr.toUpperCase()];
    if (!c) {
      this.error("invalid chr of usegm: " + this.usegm.chr);
      return true;
    }
    if (this.gmmode == mode) {
      return;
    }
    if (this.gmmode) {
      this.gmmodepast = this.gmmode;
    }
    this.gmmode = mode;
    let addgene = false;
    switch (this.gmmode) {
      case gmmode2.genomic:
        this.rglst = [
          {
            chr: this.usegm.chr,
            bstart: 0,
            bstop: c.len,
            start: this.usegm.start,
            stop: this.usegm.stop,
            reverse: this.usegm.strand == "-"
          }
        ];
        this.regionspace = 0;
        addgene = true;
        break;
      case gmmode2.splicingrna:
        for (const e of this.usegm.exon) {
          this.rglst.push({
            chr: this.usegm.chr,
            bstart: e[0],
            bstop: e[1],
            start: e[0],
            stop: e[1],
            reverse: this.usegm.strand == "-"
          });
        }
        this.regionspace = 10;
        break;
      case gmmode2.exononly:
        for (const e of this.usegm.exon) {
          this.rglst.push({
            chr: this.usegm.chr,
            bstart: e[0],
            bstop: e[1],
            start: e[0],
            stop: e[1],
            reverse: this.usegm.strand == "-"
          });
        }
        this.regionspace = 0;
        break;
      case gmmode2.protein:
        for (const e of this.usegm.coding) {
          this.rglst.push({
            chr: this.usegm.chr,
            bstart: e[0],
            bstop: e[1],
            start: e[0],
            stop: e[1],
            reverse: this.usegm.strand == "-"
          });
        }
        this.regionspace = 0;
        break;
      case gmmode2.gmsum:
        this.rglst = allgm2sum(this.allgm)[0];
        this.regionspace = 10;
        break;
      default:
        this.error("setgmmode: unknown mode " + this.gmmode);
        this.gmmode = this.gmmodepast;
        return;
    }
    this.startidx = 0;
    this.stopidx = this.rglst.length - 1;
    if (this.rglst.length > 1 && this.regionspace > 0) {
      if (this.regionspace * (this.rglst.length - 1) > this.width * 0.3) {
        this.regionspace = Math.max(2, this.width * 0.3 / (this.rglst.length - 1));
      }
      const inw = this.regionspace * (this.rglst.length - 1);
      const exonlen = this.rglst.reduce((a, b) => a + b.stop - b.start, 0);
      this.exonsf = (this.width - (inw > this.width * 0.4 ? 0 : inw)) / exonlen;
      this.width = exonlen * this.exonsf + inw;
    }
    if (this.gbase) {
      let hasgene = false;
      for (const tk of this.tklst) {
        if (tk.__isgene) hasgene = true;
      }
      if (addgene) {
        if (!hasgene) {
          for (const tk of this.genome.tracks) {
            if (tk.__isgene) {
              this.block_addtk_template(tk);
              break;
            }
          }
        }
      } else {
        if (hasgene) {
          while (hasgene) {
            for (let i = 0; i < this.tklst.length; i++) {
              if (this.tklst[i].__isgene) {
                this.tk_remove(i);
                break;
              }
            }
            hasgene = false;
          }
        }
      }
      if (willupdate) {
        delete this.pannedpx;
        this.block_coord_updated();
      }
    } else {
    }
  }
  showgmmode4switch(holder, hideuponselect) {
    let row1, row2, row3, row4, row5;
    const width = 400;
    if (this.allowGenomeMode()) {
      row1 = holder.append("div").style("margin", "1px").attr("class", this.gmmode == gmmode2.genomic ? "sja_inset_a" : "sja_menuoption").on("click", () => {
        this.setgmmode(gmmode2.genomic, true);
        if (hideuponselect) {
          this.usegmtip.fadeout();
        } else {
          row1.attr("class", "sja_inset_a");
          if (row2) row2.attr("class", "sja_menuoption");
          if (row3) row3.attr("class", "sja_menuoption");
          if (row4) row4.attr("class", "sja_menuoption");
          if (row5) row5.attr("class", "sja_menuoption");
        }
      });
      sketchGene(
        row1.append("div").style("vertical-align", "middle").style("display", "inline-block"),
        this.usegm,
        width,
        20,
        this.usegm.start,
        this.usegm.stop,
        exoncolor,
        true,
        this.usegm.strand == "-"
      );
      row1.append("div").style("display", "inline-block").style("padding", "13px").text(gmmode2.genomic);
    }
    if (this.usegm.exon.length > 1) {
      row2 = holder.append("div").style("margin", "1px").attr("class", this.gmmode == gmmode2.splicingrna ? "sja_inset_a" : "sja_menuoption").on("click", () => {
        this.setgmmode(gmmode2.splicingrna, true);
        if (hideuponselect) {
          this.usegmtip.fadeout();
        } else {
          row2.attr("class", "sja_inset_a");
          if (row1) row1.attr("class", "sja_menuoption");
          if (row3) row3.attr("class", "sja_menuoption");
          if (row4) row4.attr("class", "sja_menuoption");
          if (row5) row5.attr("class", "sja_menuoption");
        }
      });
      sketchSplicerna(
        row2.append("div").style("vertical-align", "middle").style("display", "inline-block").style("padding", "0px"),
        this.usegm,
        width,
        exoncolor
      );
      row2.append("div").style("display", "inline-block").style("padding", "13px").text(gmmode2.splicingrna);
    }
    row3 = holder.append("div").style("margin", "1px").attr("class", this.gmmode == gmmode2.exononly ? "sja_inset_a" : "sja_menuoption").on("click", () => {
      if (hideuponselect) {
        this.usegmtip.fadeout();
      } else {
        row3.attr("class", "sja_inset_a");
        if (row1) row1.attr("class", "sja_menuoption");
        if (row2) row2.attr("class", "sja_menuoption");
        if (row4) row4.attr("class", "sja_menuoption");
        if (row5) row5.attr("class", "sja_menuoption");
      }
      this.setgmmode(gmmode2.exononly, true);
    });
    sketchRna(
      row3.append("div").style("vertical-align", "middle").style("display", "inline-block").style("padding", "0px"),
      this.usegm,
      width,
      exoncolor
    );
    row3.append("div").style("display", "inline-block").style("padding", "13px").text(this.usegm.exon.length == 1 ? "RNA" : gmmode2.exononly);
    if (this.usegm.coding) {
      row4 = holder.append("div").style("margin", "1px").attr("class", this.gmmode == gmmode2.protein ? "sja_inset_a" : "sja_menuoption").on("click", () => {
        if (hideuponselect) {
          this.usegmtip.fadeout();
        } else {
          row4.attr("class", "sja_inset_a");
          if (row1) row1.attr("class", "sja_menuoption");
          if (row2) row2.attr("class", "sja_menuoption");
          if (row3) row3.attr("class", "sja_menuoption");
          if (row5) row5.attr("class", "sja_menuoption");
        }
        this.setgmmode(gmmode2.protein, true);
      });
      sketchProtein2(
        row4.append("div").style("vertical-align", "middle").style("display", "inline-block").style("padding", "0px"),
        this.usegm,
        width
      );
      row4.append("div").style("display", "inline-block").style("padding", "13px").text(gmmode2.protein);
    }
    if (this.allgm.length > 1) {
      row5 = holder.append("div").style("margin", "1px").attr("class", this.gmmode == gmmode2.gmsum ? "sja_inset_a" : "sja_menuoption").on("click", () => {
        if (hideuponselect) {
          this.usegmtip.fadeout();
        } else {
          row5.attr("class", "sja_inset_a");
          if (row1) row1.attr("class", "sja_menuoption");
          if (row2) row2.attr("class", "sja_menuoption");
          if (row3) row3.attr("class", "sja_menuoption");
          if (row4) row4.attr("class", "sja_menuoption");
        }
        this.setgmmode(gmmode2.gmsum, true);
      });
      row5.append("div").style("padding", "13px").style("text-align", "center").text("Aggregation of " + this.allgm.length + " isoforms");
    }
  }
  allowGenomeMode() {
    for (const t of this.tklst) {
      if (t.type == "mds3" && t.mds?.termdbConfig?.noGenomicMode4lollipopTk) return false;
    }
    return true;
  }
  showisoform4switch(holder, hideuponselect) {
    if (!this.allgm) {
      this.error("this.allgm[] missing");
      return;
    }
    if (!this.usegm) {
      this.error("this.usegm missing");
      return;
    }
    isoformSelect({
      holder,
      allgm: this.allgm,
      usegm: this.usegm,
      onSelect: async (gm1) => {
        if (hideuponselect) {
          this.usegmtip.fadeout();
        }
        this.holder0.selectAll("*").remove();
        if (!gm1.genomicseq) {
          const data = await dofetch3("ntseq", {
            method: "POST",
            body: JSON.stringify({
              genome: this.genome.name,
              coord: gm1.chr + ":" + (gm1.start + 1) + "-" + gm1.stop
            })
          });
          if (data.error) {
            this.error(data.error);
            return;
          }
          gm1.genomicseq = data.seq;
          gm1.aaseq = nt2aa(gm1);
        }
        const tklst = [];
        for (const t of this.tklst) {
          if (t.type == tkt2.usegm) continue;
          if (t.type == tkt2.mds3) delete t.mds;
          tklst.push(t);
        }
        new _Block({
          holder: this.holder0,
          genome: this.genome,
          hostURL: this.hostURL,
          nobox: true,
          gmstackheight: 37,
          usegm: gm1,
          allgm: this.allgm,
          tklst,
          gmmode: gm1.cdslen ? gmmode2.protein : gmmode2.exononly,
          hidedatasetexpression: this.hidedatasetexpression,
          hidegenecontrol: this.hidegenecontrol,
          hidegenelegend: this.hidegenelegend,
          variantPageCall_snv: this.variantPageCall_snv,
          samplecart: this.samplecart,
          debugmode: this.debugmode
        });
      }
    });
  }
  /** __gm__ ends **/
  /** __subpanel **/
  add_subpanel() {
    if (this.subpanels.length == 0) {
      this.clean_subpanel();
      return;
    }
    const hicstrawtks = /* @__PURE__ */ new Set();
    for (let panelidx = 0; panelidx < this.subpanels.length; panelidx++) {
      const panelrecord = this.subpanels[panelidx];
      for (const tk of this.tklst) {
        if (tk.hidden) continue;
        if (!tk.subpanels[panelidx]) {
          tk.subpanels[panelidx] = this.new_tk_subpanel(tk, panelrecord);
        }
        const thispanel = tk.subpanels[panelidx];
        {
          let x = panelrecord.leftpad;
          for (let i = 0; i < panelidx; i++) {
            x += this.subpanels[i].leftpad + this.subpanels[i].width;
          }
          thispanel.gtksubpanel.transition().attr("transform", "translate(" + x + ",0)");
        }
        if (thispanel.chr == panelrecord.chr && thispanel.start == panelrecord.start && thispanel.stop == panelrecord.stop && thispanel.width == panelrecord.width) {
          continue;
        }
        thispanel.chr = panelrecord.chr;
        thispanel.start = panelrecord.start;
        thispanel.stop = panelrecord.stop;
        thispanel.width = panelrecord.width;
        thispanel.leftpad = panelrecord.leftpad;
        this.updateruler_subpanel(panelrecord);
        switch (tk.type) {
          case tkt2.bam:
            bamload(tk, this);
            break;
          case tkt2.bedj:
            bedjloadsubpanel(tk, this, thispanel);
            break;
          case tkt2.bigwig:
            bigwigloadsubpanel(tk, this, thispanel);
            break;
          case tkt2.bigwigstranded:
            bigwigstrandedloadsubpanel(tk, this, thispanel);
            break;
          case tkt2.hicstraw:
            hicstrawtks.add(tk);
            break;
          case tkt2.mdsjunction:
            mdsjunctionload(tk, this);
            break;
          case tkt2.mdssvcnv:
            mdssvcnvload(tk, this);
            break;
          case tkt2.mds3:
            mds3_load(tk, this);
            break;
          case tkt2.j2:
            j2_load(tk, this);
            break;
          case tkt2.mdsexpressionrank:
            mdsexpressionrankload(tk, this);
            break;
          case tkt2.aicheck:
            aicheckloadsubpanel(tk, this, thispanel);
            break;
        }
      }
    }
    for (const tk of hicstrawtks) hicstrawloadsubpanels(tk, this);
    this.clean_subpanel();
  }
  new_tk_subpanel(tk, panelrecord) {
    const obj = {
      height: 30
      // default dummy height
    };
    obj.gtksubpanel = tk.gtksubpanels.append("g").on("mousedown", (event) => {
      event.preventDefault();
      const body = select(document.body);
      const x = event.clientX;
      body.on("mousemove", (event2) => {
        panelrecord.coord.g.attr("transform", "translate(" + (event2.clientX - x) + ",0)");
        for (const t2 of this.tklst) {
          if (t2.hidden) continue;
          const t2panel = t2.subpanels.find(
            (i) => i.chr == panelrecord.chr && i.start == panelrecord.start && i.stop == panelrecord.stop
          );
          if (t2panel) {
            t2panel.glider.attr("transform", "translate(" + (event2.clientX - x) + ",0)");
          } else {
            console.log(panelrecord.chr, panelrecord.start, panelrecord.stop);
          }
        }
      }).on("mouseup", (event2) => {
        body.on("mousemove", null).on("mouseup", null);
        const xoff = event2.clientX - x;
        if (xoff == 0) return;
        const bpspan = panelrecord.stop - panelrecord.start;
        const dist = Math.ceil(Math.abs(xoff) * bpspan / panelrecord.width);
        let shiftback = false;
        if (xoff > 0) {
          if (panelrecord.start <= 0) {
            shiftback = true;
          } else {
            if (panelrecord.start < dist) {
              panelrecord.start = 0;
              panelrecord.stop = dist;
            } else {
              panelrecord.start -= dist;
              panelrecord.stop -= dist;
            }
          }
        } else {
          const l = this.genome.chrlookup[panelrecord.chr.toUpperCase()].len;
          if (panelrecord.stop >= l) {
            shiftback = true;
          } else {
            if (panelrecord.stop + dist > l) {
              panelrecord.stop = l;
              panelrecord.start = panelrecord.stop - bpspan;
            } else {
              panelrecord.start += dist;
              panelrecord.stop += dist;
            }
          }
        }
        if (shiftback) {
          panelrecord.coord.g.transition().attr("transform", "translate(0,0)");
          for (const t2 of this.tklst) {
            if (t2.hidden) continue;
            const t2panel = t2.subpanels.find(
              (i) => i.chr == panelrecord.chr && i.start == panelrecord.start && i.stop == panelrecord.stop
            );
            if (t2panel) {
              t2panel.glider.transition().attr("transform", "translate(0,0)");
            }
          }
          return;
        }
        delete this.pannedpx;
        this.add_subpanel();
      });
    });
    obj.subpaneltkbgrect = obj.gtksubpanel.append("rect").attr("fill", "white").attr("fill-opacity", 0);
    obj.glider = obj.gtksubpanel.append("g");
    if (tk.type == tkt2.bedj) {
      obj.img = obj.glider.append("image");
    } else if (tk.type == tkt2.bigwig) {
      obj.img = obj.glider.append("image");
    } else if (tk.type == tkt2.bigwigstranded) {
      obj.strand1 = {
        img: obj.glider.append("image")
      };
      obj.strand2 = {
        img: obj.glider.append("image")
      };
    } else if (tk.type == tkt2.aicheck) {
      obj.img = obj.glider.append("image");
    }
    obj.cloak = obj.gtksubpanel.append("g").attr("transform", "scale(0)");
    obj.cloakbox = obj.cloak.append("rect").attr("fill", "white").attr("fill-opacity", 0);
    obj.cloaktext = obj.cloak.append("text").attr("id", "loadingCloak2").text("Loading ...").attr("fill", defaultcolor).attr("fill-opacity", 0).attr("font-weight", "bold").attr("font-size", "18px").attr("text-anchor", "middle").attr("dominant-baseline", "middle");
    return obj;
  }
  clean_subpanel() {
    let removed = false;
    for (const tk of this.tklst) {
      if (tk.hidden) continue;
      while (tk.subpanels.length > this.subpanels.length) {
        const p = tk.subpanels.pop();
        p.gtksubpanel.remove();
        removed = true;
      }
    }
    if (removed) {
      this.blocksetw();
    }
  }
  tkcloakon_subpanel(panel) {
    panel.cloak.attr("transform", "scale(1)");
    panel.cloakbox.attr("width", panel.width).attr("height", panel.height).transition().duration(600).attr("fill-opacity", 0.5);
    panel.cloaktext.attr("x", panel.width / 2).attr("y", panel.height / 2).transition().duration(600).attr("fill-opacity", 1);
    if (panel.gerror) {
      panel.gerror.remove();
    }
  }
  tkcloakoff_subpanel(panel, data) {
    panel.cloak.attr("transform", "scale(0)");
    panel.cloakbox.attr("fill-opacity", 0);
    panel.cloaktext.attr("fill-opacity", 0);
    panel.glider.attr("transform", "translate(0,0)");
    if (!data) {
      this.tkerror_subpanel(panel, "Server error ...");
    } else if (data.error) {
      this.tkerror_subpanel(panel, data.error);
    }
  }
  tkerror_subpanel(panel, msg) {
    panel.gerror = panel.glider.append("text").text(msg).attr("x", panel.width / 2).attr("text-anchor", "middle").attr("y", panel.height / 2).attr("dominant-baseline", "central").attr("font-size", "14px");
  }
  zoombutton_mouseover(fold, zoomout, button) {
    if (this.subpanels.length == 0) return;
    {
      const p = button.getBoundingClientRect();
      this.blocktip.clear().showunder(button).d.style("top", null).style("bottom", window.innerHeight - p.top - window.pageYOffset + 3 + "px");
    }
    this.blocktip.d.append("div").html("ZOOM " + (zoomout ? "OUT" : "IN") + " " + fold + " FOLDS ON A SUB PANEL").style("font-size", ".7em").style("color", "#858585").style("margin", "5px");
    const table = this.blocktip.d.append("table");
    for (const [panelidx, panel] of this.subpanels.entries()) {
      const tr = table.append("tr");
      tr.append("td").attr("class", "sja_menuoption").text(panel.chr + ":" + panel.start + "-" + panel.stop).on("click", () => {
        const mid = Math.ceil((panel.start + panel.stop) / 2);
        const span = Math.ceil(
          Math.max((panel.stop - panel.start) * (zoomout ? fold : 1 / fold), panel.width / ntpxwidth)
        );
        const chrlen = this.genome.chrlookup[panel.chr.toUpperCase()].len;
        if (mid < span / 2) {
          panel.start = 0;
          panel.stop = span;
        } else if (mid + span / 2 > chrlen) {
          panel.stop = chrlen;
          panel.start = chrlen - span;
        } else {
          panel.start = mid - Math.ceil(span / 2);
          panel.stop = panel.start + span;
        }
        panel.start = Math.max(0, panel.start);
        panel.stop = Math.min(panel.stop, chrlen);
        panel.exonsf = panel.width / (panel.stop - panel.start);
        this.blocktip.hide();
        this.add_subpanel();
      });
    }
  }
  init_coord_subpanel(panel) {
    panel.coord = {};
    panel.coord.g0 = this.coord.gcoordsubpanels.append("g");
    panel.subpanelbgrect = panel.coord.g0.append("rect").attr("y", -this.coordyp1 - this.rulerheight);
    if (panel.background) {
      panel.subpanelbgrect.attr("fill", panel.background);
    } else {
      panel.subpanelbgrect.attr("fill", "white").attr("fill-opacity", 0);
    }
    panel.subpanelleftborder = panel.coord.g0.append("rect").attr("y", -this.coordyp1 - this.rulerheight).attr("x", -panel.leftpad).attr("width", panel.leftpad);
    if (panel.leftborder) {
      panel.subpanelleftborder.attr("fill", panel.leftborder);
    } else {
      panel.subpanelleftborder.attr("fill", "white").attr("fill-opacity", 0);
    }
    panel.coord.g = panel.coord.g0.append("g");
    panel.coord.axesg = panel.coord.g.append("g");
    panel.coord.grab = panel.coord.g.append("rect").attr("fill", "white").attr("fill-opacity", 0).attr("y", -this.coordyp1 - this.rulerheight).on("mousedown", (event) => {
      this.rulermousedown(event, panel).then((tmp) => {
        panel.busy = false;
        const [toofine, startpx, spanpx] = tmp;
        if (toofine) {
          return;
        }
        panel.zoomedin = true;
        panel.start += Math.ceil(startpx / panel.exonsf);
        panel.stop = panel.start + Math.ceil(spanpx / panel.exonsf);
        panel.exonsf = panel.width / (panel.stop - panel.start);
        delete this.pannedpx;
        this.add_subpanel();
      }).catch((e) => {
        if (e == "busy") return;
        this.error(e.message);
        console.log(e.stack);
      });
    });
  }
  updateruler_subpanel(panel) {
    panel.coord.g.attr("transform", "translate(0,0)");
    panel.coord.height = this.coordyp1 + this.rulerheight + this.coordyp2 + (panel.stop - panel.start <= panel.width ? baseheight + 2 : 0);
    this.update_ruler_height();
    panel.coord.grab.attr("height", panel.coord.height);
    panel.coord.axesg.selectAll("*").remove();
    const pxpernt = panel.width / (panel.stop - panel.start);
    {
      const rulerg = panel.coord.axesg.append("g");
      const domain = [panel.start + 1, panel.stop + 1];
      const range = [pxpernt / 2, panel.width - pxpernt / 2];
      let maxticknumber;
      {
        let w;
        const pos = panel.stop;
        rulerg.append("text").text(pos > 1e6 ? format("s")(pos) : format(",d")(pos)).attr("font-size", this.rulerfontsize).each(function() {
          w = this.getBBox().width;
        }).remove();
        maxticknumber = Math.floor(panel.width / (w + 60));
      }
      const scale = linear().domain(domain).range(range);
      const axis = axisTop().scale(scale).tickSize(this.rulerticksize).ticks(maxticknumber);
      if (panel.stop - panel.start > 1e6) {
        axis.tickFormat(format("s"));
      } else {
        axis.tickFormat(format(",d"));
      }
      axisstyle({
        axis: rulerg.call(axis),
        color: "black",
        showline: true,
        fontsize: this.rulerfontsize
      });
    }
    if (panel.stop - panel.start <= panel.width) {
      const seqg = panel.coord.axesg.append("g").attr("transform", "translate(0," + this.coordyp2 + ")");
      this.getntsequence4ruler(panel, seqg);
    }
  }
  /** __subpanel ends **/
  error(m) {
    sayerror(this.errdiv, m);
  }
  /* show or hide the block button to download gdc bam slices, when a gdc bam tk is created or deleted;
  either way, remove the message that had replaced the button when a slice was no longer available */
  showGdcBamSliceDownloadBtn(show) {
    this.gdcBamSliceUnavailable?.remove();
    delete this.gdcBamSliceUnavailable;
    this.gdcBamSliceDownloadBtn.style("display", show ? "inline-block" : "none");
  }
  moremenu(tip) {
    {
      const row = tip.d.append("div").style("margin-bottom", "10px");
      row.append("button").text("Export SVG").on("click", () => {
        tip.hide();
        import("./block.svg-EM3BIGMV.js").then((p) => {
          p.default(this);
        });
      });
      if (this.legend)
        row.append("button").text("Export SVG with legend").on("click", () => {
          tip.hide();
          import("./block.svg-EM3BIGMV.js").then((p) => {
            p.default(this, { legend: true });
          });
        });
      row.append("button").text("Reference DNA sequence").on("click", () => {
        maygetdna(this, tip);
      });
      if (this.genome.hasIdeogram) {
        row.append("button").text((this.ideogram.visible ? "Hide" : "Show") + " ideogram").on("click", () => {
          this.toggleIdeogram();
          tip.hide();
        });
      }
    }
    {
      const div = tip.d.append("div").style("border", "solid 1px #eee").style("padding", "10px").style("margin", "20px 0px 20px 0px");
      const row = div.append("div");
      row.append("span").text("Highlight").style("opacity", 0.75).style("padding-right", "10px");
      row.append("button").text("Select a region").on("click", () => {
        tip.clear();
        tip.d.append("div").html("&#9660; drag on the ruler");
        tip.d.transition().style("top", Number.parseInt(tip.d.style("top")) - 60 + "px");
        this.toselecthlregion = true;
      });
      row.append("button").text("Enter regions").on("click", () => {
        tip.clear();
        const ta = tip.d.append("textarea").attr("rows", 5).attr("cols", 30);
        const row2 = tip.d.append("div").style("margin-top", "3px");
        row2.append("button").text("Submit").on("click", () => {
          const str = ta.property("value").trim();
          if (!str) return;
          for (const line of str.split("\n")) {
            const l = line.split(" ");
            if (!l[0]) continue;
            const r = string2pos(
              l[0],
              this.genome,
              true
              // do not extend
            );
            if (!r) continue;
            this.addhlregion(r.chr, r.start, r.stop, l[1] || hlregioncolor);
          }
          this.moremenu(tip.clear());
        });
        row2.append("button").text("Clear").on("click", () => {
          ta.property("value", "");
        });
        tip.d.append("div").html(
          '<ul><li>Limited to adding regions to the current chromosome</li><li>One row per region</li><li>Example row: "chr1:123-456 #96FAF8"</li><li>Color is optional, must be hex format</li><li>If provided, separate coordinate and color by space</ul>'
        );
      });
      if (this.hlregion.lst.length) {
        const div2 = div.append("div").style("margin-top", "10px");
        for (const h of this.hlregion.lst) {
          const row2 = div2.append("div");
          row2.append("div").html("&#10005;").style("display", "inline-block").attr("class", "sja_menuoption").on("click", () => {
            for (let i = 0; i < this.hlregion.lst.length; i++) {
              const h2 = this.hlregion.lst[i];
              if (h2.chr == h.chr && h2.start == h.start && h2.stop == h.stop) {
                this.hlregion.lst.splice(i, 1);
                h2.rect.remove();
                break;
              }
            }
            row2.remove();
          });
          row2.append("span").style("color", "#858585").html("&nbsp;&nbsp;" + h.chr + ":" + h.start + "-" + h.stop + "&nbsp;&nbsp;");
          row2.append("input").attr("type", "color").property("value", h.color).on("change", (event) => {
            h.color = event.target.value;
            h.rect.transition().attr("fill", h.color);
          });
        }
      }
    }
    if (!JSON.parse(sessionStorage.getItem("optionalFeatures")).disableBlockExperimentFeatures) {
      tip.d.append("div").text("EXPERIMENTAL").style("font-size", ".7em").style("margin", "10px 0px 2px 0px").style("opacity", 0.5);
      tip.d.append("button").text("Customize mutation class color").on("click", () => {
        tip.clear();
        mclasscolorchangeui(tip);
      });
    }
  }
  initIdeogram(arg) {
    const vpad = 5;
    this.ideogram = {
      width: 800,
      height: 20,
      visible: arg.showIdeogram,
      // boolean, if ideogram is showing or not
      chr: null
      // current chr, to be set when rglst is available
    };
    this.ideogram.div = this.holder.append("div").style("position", "relative").style("width", this.ideogram.width + "px").style("margin", "5px");
    this.ideogram.canvas = this.ideogram.div.append("canvas").attr("width", this.ideogram.width).attr("height", this.ideogram.height).style("margin-top", vpad + "px");
    this.ideogram.ctx = this.ideogram.canvas.node().getContext("2d");
    this.ideogram.blueBox = this.ideogram.div.append("div").style("border", "solid 1px blue").style("position", "absolute").style("height", this.ideogram.height + vpad * 2 + "px").style("top", "0px");
  }
  toggleIdeogram() {
    if (!this.ideogram) return;
    this.ideogram.visible = !this.ideogram.visible;
    if (!this.ideogram.visible) {
      disappear(this.ideogram.div);
      return;
    }
    appear(this.ideogram.div);
    this.updateIdeogram();
  }
  async updateIdeogram() {
    if (!this.ideogram) return;
    const currentChr = this.rglst[0].chr;
    if (currentChr != this.ideogram.chr) await this.plotIdeogram(currentChr);
  }
  async plotIdeogram(chr) {
    if (!this.ideogram) return;
    try {
      if (!chr) throw "unknonw chr to show ideogram";
      this.ideogram.chr = chr;
      const data = await dofetch3("ideogram?genome=" + this.genome.name + "&chr=" + chr);
      if (data.error) throw data.error;
      if (!Array.isArray(data)) throw "data is not array";
      console.log(data);
    } catch (e) {
      this.error(e.message || e);
    }
  }
  mds_handle_make(key) {
    const ds = this.genome.datasets[key];
    if (!ds) return;
    const d0 = this.ctrl.mdsHandleHolder.append("div").style("display", "inline-block").style("margin-right", "2px").style("border", "solid 1px black");
    ds.handle = {
      holder: d0
    };
    ds.handle.labelButton = d0.append("div").text(ds.label).attr("class", "sja_handle_green").on("click", async (event) => {
      this.blocktip.clear().showunder(event.target);
      if (ds.mdsIsUninitiated) {
        const d = await dofetch3(`legacyDs?genome=${this.genome.name}&dsname=${ds.label}`);
        if (d.error) throw d.error;
        if (!d.ds) throw "ds missing";
        Object.assign(ds, d.ds);
        delete ds.mdsIsUninitiated;
      }
      if (ds.queries) {
        const table = this.blocktip.d.append("table");
        for (const querykey in ds.queries) {
          if (ds.queries[querykey].hideforthemoment) continue;
          const findtkindex = this.tklst.findIndex((t) => t.mds && t.mds.label == key && t.querykey == querykey);
          const tr = table.append("tr");
          const td1 = tr.append("td");
          if (findtkindex != -1) {
            td1.html("&nbsp;&nbsp;SHOWN").style("color", "#858585").style("font-size", ".8em");
          }
          tr.append("td").append("div").style("padding", "10px 15px").attr("class", "sja_menuoption").text(ds.queries[querykey].name).on("click", () => {
            this.blocktip.hide();
            if (findtkindex != -1) {
              this.tk_remove(findtkindex);
              return;
            }
            this.mds_load_query_bykey(ds, { querykey });
          });
        }
      }
      if (ds.about) {
        this.blocktip.d.append("div").style("margin", "10px").append("span").attr("class", "sja_clbtext").style("color", "#858585").text("About this dataset").on("click", () => {
          this.blocktip.clear();
          make_table_2col(this.blocktip.d, ds.about);
        });
      }
    });
  }
  async mds_load_query_bykey(ds, q) {
    if (ds.mdsIsUninitiated) {
      const d = await dofetch3(`legacyDs?genome=${this.genome.name}&dsname=${ds.label}`);
      if (d.error) throw d.error;
      if (!d.ds) throw "ds missing";
      Object.assign(ds, d.ds);
      delete ds.mdsIsUninitiated;
    }
    if (!ds.queries) return console.log("ds.queries{} missing");
    const tk0 = ds.queries[q.querykey];
    if (!tk0) return console.log("querykey not found in ds.queries: " + q.querykey);
    if (tk0.isgenenumeric) {
      return;
    }
    if (this.tklst.find((t) => t.mds && t.mds.label == ds.label && t.querykey == q.querykey)) {
      return;
    }
    if (q.singlesample && q.getsampletrackquickfix) {
      const data = await dofetch3("mdssvcnv", {
        method: "POST",
        body: JSON.stringify({
          genome: this.genome.name,
          dslabel: ds.label,
          querykey: q.querykey,
          gettrack4singlesample: q.singlesample.name
        })
      });
      if (data.error) throw data.error;
      if (data.tracks) {
        for (const t of data.tracks) {
          const tk2 = this.block_addtk_template(t);
          this.tk_load(tk2);
        }
      }
    }
    const tk = this.block_addtk_template(tk0);
    tk.mds = ds;
    tk.querykey = q.querykey;
    if (q.singlesample) {
      tk.bplengthUpperLimit = 0;
    }
    tk.customization = q;
    this.tk_load(tk);
  }
  totalheight() {
    let h = this.coord.height;
    for (const t of this.tklst) {
      if (t.hidden) continue;
      h += t.height;
    }
    return h;
  }
  newblock(arg) {
    if (!arg.holder) return this.error("holder missing");
    arg.genome = this.genome;
    arg.hostURL = this.hostURL;
    arg.nobox = true;
    return new _Block(arg);
  }
  turnOnTrack(arg) {
    const lst = Array.isArray(arg) ? arg : [arg];
    const toadd = [];
    for (const t of lst) {
      {
        const [i2, tt] = findtrack(this.tklst, t);
        if (tt) {
          continue;
        }
      }
      const [i, f] = findtrack(this.genome.tracks, t);
      if (f) {
        toadd.push(f);
      } else {
        toadd.push(t);
      }
    }
    for (const f of toadd) {
      delete f.hidden;
      const t = this.block_addtk_template(f);
      this.tk_load(t);
    }
  }
  turnOffTrack(arg) {
    const lst = Array.isArray(arg) ? arg : [arg];
    for (const t of lst) {
      const [idx, f] = findtrack(this.tklst, t);
      if (idx != -1) this.tk_remove(idx);
    }
  }
  showTrackByFile(files) {
    if (!Array.isArray(files)) {
      this.error("showTrackByFile() argument must be array");
      return;
    }
    const type2files = /* @__PURE__ */ new Map();
    for (const f of files) {
      if (!f.type) {
        this.error(".type missing from a file");
        return;
      }
      if (!f.file) {
        this.error(".file missing from a file");
        return;
      }
      if (!type2files.has(f.type)) type2files.set(f.type, /* @__PURE__ */ new Set());
      type2files.get(f.type).add(f.file);
    }
    const toremove = this.tklst.filter((t) => type2files.has(t.type) && !type2files.get(t.type).has(t.file));
    const toadd = [];
    for (const [type, files2] of type2files) {
      for (const file of files2) {
        const gt = this.genome.tracks.find((t) => t.type == type && t.file == file);
        if (gt && !this.tklst.find((t) => t.type == type && t.file == file)) {
          toadd.push(gt);
        }
      }
    }
    for (const f of toremove) {
      this.tk_remove(this.tklst.findIndex((t) => t.type == f.type && t.file == f.file));
    }
    for (const f of toadd) {
      const t = this.block_addtk_template(f);
      this.tk_load(t);
    }
  }
  /*********** end of class:Block  ************/
};
function copyArgRglst(rglst) {
  return rglst.map((r) => {
    const hasBounds = Number.isFinite(r.bstart) && Number.isFinite(r.bstop) && r.bstart <= r.start && r.bstop >= r.stop;
    return {
      chr: r.chr,
      bstart: hasBounds ? r.bstart : r.start,
      bstop: hasBounds ? r.bstop : r.stop,
      start: r.start,
      stop: r.stop,
      reverse: r.reverse
    };
  });
}
function findtrack(lst, t) {
  for (const [i, f] of lst.entries()) {
    if (f.type != t.type) continue;
    if (t.type == tkt2.junction) {
      if (t.file || t.url) {
        if (f.tracks.length == 1) {
          if (f.tracks[0].file ? f.tracks[0].file == t.file : f.tracks[0].url == t.url) {
            return [i, f];
          }
        } else {
        }
      } else if (t.tracks) {
        if (t.tracks.length == 1 && f.tracks.length == 1) {
          if (f.tracks[0].file ? f.tracks[0].file == t.tracks[0].file : f.tracks[0].url == t.tracks[0].url) {
            return [i, f];
          }
        } else {
        }
      } else {
      }
      continue;
    }
    if (f.type == t.type && (f.file ? f.file == t.file : f.url == t.url)) {
      return [i, f];
    }
  }
  return [-1, null];
}
function makecoordinput(bb, butrow) {
  bb.coord.inputtip = new Menu({
    padding: "0px",
    offsetX: 0,
    offsetY: 0
  });
  bb.coord.input = butrow.append("input").attr("type", "text").attr("size", 20).style("margin-left", "10px").style("padding-right", "20px").attr("aria-label", "Genome browser coordinates");
  bb.coord.inputtipshow = () => {
    bb.coord.inputtip.clear();
    const p = bb.coord.input.node().getBoundingClientRect();
    bb.coord.inputtip.show(p.left, p.top + p.height + 5);
  };
  bb.coord.input.on("focus", (event) => {
    event.target.select();
  }).on("keyup", (event) => {
    bb.zoomedin = false;
    bb.pannedpx = void 0;
    bb.resized = false;
    const input = event.target;
    const v = input.value.trim();
    if (v.length <= 1) {
      bb.coord.inputtip.hide();
      return;
    }
    if (keyupEnter(event)) {
      bb.coord.inputtip.hide();
      input.blur();
      bb.jump_1basedcoordinate(v);
      return;
    }
    if (event.code == "Escape") {
      bb.coord.inputtip.hide();
      if (bb.rglst.length == 1) {
        const r = bb.rglst[0];
        input.value = r.chr + ":" + (r.start + 1) + "-" + (r.stop + 1);
      }
      input.blur();
      return;
    }
    if (v.length > 6) return;
    debouncer();
  });
  async function genesearch() {
    const v = bb.coord.input.property("value");
    if (!v) return;
    bb.coord.inputtipshow();
    try {
      const data = await dofetch3("genelookup", {
        body: { genome: bb.genome.name, input: v }
      });
      if (data.error) throw data.error;
      if (!data.hits || data.hits.length == 0) return bb.coord.inputtip.hide();
      for (const s of data.hits) {
        bb.coord.inputtip.d.append("div").attr("class", "sja_menuoption").text(s).on("click", () => {
          bb.coord.inputtip.hide();
          bb.block_jump_gene(s);
        });
      }
    } catch (e) {
      bb.inputerr(e.message || e);
    }
  }
  const debouncer = debounce(genesearch, 300);
}
var dnalenlimit = 1e5;
async function maygetdna(block, tip) {
  tip.clear();
  const regions = [];
  for (let i = block.startidx; i <= block.stopidx; i++) {
    const r = block.rglst[i];
    regions.push({
      chr: r.chr,
      start: r.start,
      stop: r.stop
    });
  }
  const totallen = regions.reduce((i, j) => i + j.stop - j.start, 0);
  if (totallen > dnalenlimit) {
    tip.d.append("div").text("Please zoom in under " + bplen(dnalenlimit) + " to get DNA sequence.");
    return;
  }
  const lst = [];
  for (const r of regions) {
    const coord = r.chr + ":" + (r.start + 1) + "-" + r.stop;
    const data = await dofetch3("ntseq", {
      method: "POST",
      body: JSON.stringify({ genome: block.genome.name, coord })
    });
    lst.push(">" + coord + "\n" + data.seq);
  }
  export_data(
    "Reference DNA from " + block.genome.name,
    [{ text: lst.join("\n") }],
    1,
    1,
    10,
    100,
    tip.d.style("left", "100px")
  );
}
function init_cursorhlbar(block) {
  block.cursorhlbarFillColor = "#FFFF99";
  block.cursorhlbar = block.gbase.append("rect").attr("fill", block.cursorhlbarFillColor);
  block.gbase.on("mousemove", (event) => {
    const x = pointer(event, block.gbase.node())[0];
    let xoffset = block.leftheadw + block.lpad;
    if (x < xoffset) {
      block.cursorhlbar.attr("width", 0);
      return;
    }
    let barx, barw;
    if (x < xoffset + block.width) {
      barw = Math.max(2, block.exonsf);
      barx = x;
      if (block.exonsf >= 2) {
        barx -= (x - xoffset) % block.exonsf;
      }
    } else {
      xoffset += block.width;
      for (const panel of block.subpanels) {
        xoffset += panel.leftpad;
        if (x < xoffset + panel.leftpad) {
          break;
        }
        if (x < xoffset + panel.leftpad + panel.width) {
          barw = Math.max(2, panel.exonsf);
          barx = x;
          if (panel.exonsf >= 2) {
            barx -= (x - xoffset - panel.leftpad) % panel.exonsf;
          }
          break;
        }
        xoffset += panel.leftpad + panel.width;
      }
    }
    if (barx) {
      block.cursorhlbar.attr("x", barx).attr("width", barw).attr("height", block.totalheight());
    }
  }).on("mouseout", () => {
    block.cursorhlbar.attr("width", 0);
  });
}
export {
  Block,
  copyArgRglst
};
//# sourceMappingURL=block-7CLPMLRC.js.map
