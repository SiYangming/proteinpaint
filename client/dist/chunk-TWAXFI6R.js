import {
  schemeCategory20
} from "./chunk-V2OJLJSK.js";
import {
  duplicate
} from "./chunk-CHZW26V2.js";
import {
  appear2 as appear,
  axisstyle,
  colorinframe,
  coloroutframe,
  disappear2 as disappear,
  fillbar,
  font,
  gmmode as gmmode2,
  make_table_2col,
  may_findmatchingsnp,
  newpane,
  sayerror,
  snp_printhtml,
  textlensf,
  tkt
} from "./chunk-WUBUTTA3.js";
import {
  Menu
} from "./chunk-OTH5U3FT.js";
import {
  escapeHtml
} from "./chunk-MYV2MMQH.js";
import {
  aa2gmcoord,
  dofetch,
  dofetch2,
  genomic2gm,
  rna2gmcoord,
  vcfparseline
} from "./chunk-Q5FTV2XM.js";
import {
  alleleInGenotypeStr,
  arc_default,
  axisLeft,
  bplen,
  category10_default,
  dt2label,
  dtcloss,
  dtcnv,
  dtdel,
  dtfusionrna,
  dtitd,
  dtnloss,
  dtsnvindel,
  dtsv,
  gmmode,
  mclass,
  morigin,
  vcfcopymclass
} from "./chunk-IOMSXWGE.js";
import {
  stratinput
} from "./chunk-PF4DSFDR.js";
import {
  format,
  linear,
  ordinal,
  partition_default,
  stratify_default
} from "./chunk-HYACCC2S.js";
import {
  select_default
} from "./chunk-I6Y4O3RR.js";
import {
  rgb
} from "./chunk-BD2KF65J.js";

// src/block.ds.itemtable.ts
var separatorvp = "__";
function itemtable(arg) {
  const { mlst, tk, block } = arg;
  if (!mlst || mlst.length == 0) return;
  let holder;
  if (arg.pane) {
    const pane = newpane({ x: arg.x, y: arg.y });
    if (!pane) return;
    pane.header.html(mlst2headerhtml(mlst));
    holder = pane.body;
  } else {
    holder = arg.holder;
  }
  if (!holder) {
    console.error("no holder provided for showing table");
    return;
  }
  const dt2mlst = /* @__PURE__ */ new Map();
  for (const m of mlst) {
    if (!dt2mlst.has(m.dt)) {
      dt2mlst.set(m.dt, []);
    }
    dt2mlst.get(m.dt).push(m);
  }
  delete tk.__singlevariant_table;
  for (const [dt, lst] of dt2mlst) {
    const div = holder.append("div").style("margin", "10px");
    if (dt2mlst.size > 1) {
      div.append("p").text(dt2label[dt]).style("color", "#858585");
    }
    switch (dt) {
      case dtsnvindel:
        table_snvindel(lst, div, tk, block);
        break;
      case dtsv:
      case dtfusionrna:
        table_sv(lst, div, tk, block);
        break;
      case dtitd:
        table_itd(lst, div, tk, block.genome);
        break;
      case dtnloss:
      case dtcloss:
        table_truncation(lst, div, tk, block.genome);
        break;
      case dtdel:
        table_del(lst, div, tk, block.genome);
        break;
      case dtcnv:
        div.append("p").text("cnv not supported yet");
        break;
      default:
        div.append("p").text("unknown dt: " + dt);
    }
  }
  handle_samplecart(mlst, holder, tk, block);
}
function escapeValue(v) {
  if (Array.isArray(v)) return v.map(escapeValue);
  return typeof v == "string" ? escapeHtml(v) : v;
}
function mlst2headerhtml(mlst) {
  if (mlst.length == 1) {
    const m = mlst[0];
    const c = mclass[m.class];
    if (m.dt == dtsnvindel) {
      return '<span style="font-weight:bold;color:' + c.color + '">' + escapeHtml(m.mname ? m.mname : m.pos != void 0 ? m.chr + ":" + (m.pos + 1) : "") + '</span> <span style="font-size:80%">' + c.label + "</span>";
    }
    if (m.dt == dtsv || m.dt == dtfusionrna) {
      const names = [];
      for (let i = 0; i < m.pairlst.length; i++) {
        if (i == 0) names.push(escapeHtml(m.pairlst[i].a.name ? m.pairlst[i].a.name : m.pairlst[i].a.chr));
        names.push(escapeHtml(m.pairlst[i].b.name ? m.pairlst[i].b.name : m.pairlst[i].b.chr));
      }
      return names.join(" - ") + '&nbsp;&nbsp;<span style="font-size:80%">' + c.label + "</span>";
    }
    if (m.dt == dtnloss || m.dt == dtcloss || m.dt == dtitd || m.dt == dtdel || m.dt == dtcnv) {
      return '<span style="font-size:80%">' + c.label + "</span>";
    }
    return "unknown dt " + m.dt;
  }
  const set = /* @__PURE__ */ new Set();
  for (const m of mlst) {
    set.add(m.dt);
  }
  if (set.size == 1) {
    const dt = [...set][0];
    return mlst.length + " " + dt2label[dt];
  }
  return mlst.length + " mutations";
}
function table_snvindel(mlst, holder, tk, block) {
  if (tk.ds && tk.ds.id2vcf) {
    if (mlst.length == 1) {
      const vcfobj = tk.ds.id2vcf[mlst[0].vcfid];
      if (!vcfobj) {
        holder.append("p").text("No vcf config file (id: " + mlst[0].vcfid + ")");
        return;
      }
      vcfmdetail(mlst[0], vcfobj, holder, tk, block);
      return;
    }
    for (const m of mlst) {
      const vcfobj = tk.ds.id2vcf[m.vcfid];
      if (!vcfobj) {
        holder.append("p").text("No vcf config file (id: " + m.vcfid + ")");
        continue;
      }
      const d = holder.append("div").attr("class", "sja_menuoption").on("click", (event) => {
        const pane = newpane({ x: event.clientX + 100, y: Math.max(100, event.clientY - 100) });
        if (!pane) return;
        vcfmdetail(m, vcfobj, pane.body, tk, block);
      });
      if (m.mname) {
        d.append("span").html(
          escapeHtml(m.mname) + '	<span style="font-size:80%;color:#858585">' + mclass[m.class].label + "</span>"
        );
      } else if (m.csq) {
        d.append("span").html(
          escapeHtml(m.csq[0]._mname) + '	<span style="font-size:80%;color:#858585">' + escapeHtml(m.csq[0].Consequence) + "</span>"
        );
      }
      d.append("span").html(
        "&nbsp;&nbsp;" + escapeHtml(m.chr) + ":" + (m.pos + 1) + ' <span style="font-size:70%">REF</span> ' + escapeHtml(m.ref) + ' <span style="font-size:70%">ALT</span> ' + escapeHtml(m.alt)
      );
    }
    return;
  }
  const hasSNP = block.genome.hasSNP;
  const snpfind = {
    chr: null,
    bprange: [],
    // {start/stop}
    holder: null,
    says: null
  };
  const variantpage = {
    set: /* @__PURE__ */ new Map(),
    // k: chr SEP pos SEP ref SEP mut
    // v: {mname, class}
    butholder: null
  };
  for (const m of mlst) {
    if (hasSNP && m.chr && m.pos != void 0) {
      snpfind.chr = m.chr;
      let nf = true;
      for (const r of snpfind.bprange) {
        if (r.start <= m.pos && r.stop >= m.pos) {
          nf = false;
          break;
        }
      }
      if (nf) {
        snpfind.bprange.push({ start: m.pos, stop: m.pos + 1 });
      }
    }
  }
  if (!tk.snvindelattr) {
    runtimeattr_snvindel(tk, mlst);
  }
  if (block.variantPageCall_snv) {
    variantpage.butholder = holder.append("div").style("margin", "10px");
  }
  if (mlst.length == 1) {
    const m = mlst[0];
    snpfind.alleleLst = [m.ref, m.alt];
    if (block.variantPageCall_snv) {
      if (m.chr != void 0 && m.pos != void 0 && m.ref != void 0 && m.alt != void 0) {
        variantpage.set.set(m.chr + separatorvp + m.pos + separatorvp + m.ref + separatorvp + m.alt, {
          mname: m.mname,
          class: m.class
        });
      }
    }
    const data = [];
    for (const atr of tk.snvindelattr) {
      if (atr.lst) {
        const kvlst = [];
        for (const at of atr.lst) {
          if (at.ismaf) {
            const v = at.get(m);
            kvlst.push({
              k: at.label,
              v: v ? Number.isFinite(v.f) ? '<span style="color:' + at.fill + '">' + (v.f * 100).toFixed(0) + "% (" + v.v1 + "/" + v.v2 + ")</span>" : "n/a" : ""
            });
          } else {
            kvlst.push({ k: at.label, v: at.get(m) });
          }
        }
        if (kvlst.length) {
          data.push({ k: atr.label, kvlst });
        }
      } else if (atr.ismaf) {
        const v = atr.get(m);
        data.push({
          k: atr.label,
          v: v ? Number.isFinite(v.f) ? '<span style="color:' + atr.fill + '">' + (v.f * 100).toFixed(0) + "% (" + v.v1 + "/" + v.v2 + ")</span>" : "n/a" : ""
        });
      } else {
        let v = atr.get(m);
        if (atr.hover) {
          const hs = atr.hover(m);
          if (hs) {
            v += ' <span style="color:#aaa;font-size:80%">' + escapeValue(hs) + "</span>";
          }
        }
        data.push({ k: atr.label, v });
      }
    }
    const table = make_table_2col(holder, data);
    if (hasSNP) {
      const tr = table.append("tr");
      tr.append("td").attr("colspan", 2).style("color", "#9e9e9e").text("dbSNP");
      snpfind.says = tr.append("td").text("loading...");
    }
    const buttonrow = holder.append("div").style("margin-top", "10px");
    if (tk.eplst) {
      for (const ep of tk.eplst) {
        mayephl_butt(ep, buttonrow, mlst);
      }
    }
    if (tk.ds && tk.ds.snvindel_legend) {
      buttonrow.append("button").text("Legend").on("click", () => {
        if (legenddiv.style("display") == "none") {
          appear(legenddiv);
        } else {
          disappear(legenddiv);
        }
      });
      const legenddiv = buttonrow.append("div").style("display", "none").style("margin", "10px").style("width", "400px").html(tk.ds.snvindel_legend);
    }
  } else {
    if (block.variantPageCall_snv) {
      for (const m of mlst) {
        if (m.chr != void 0 && m.pos != void 0 && m.ref != void 0 && m.alt != void 0) {
          variantpage.set.set(m.chr + separatorvp + m.pos + separatorvp + m.ref + separatorvp + m.alt, {
            mname: m.mname,
            class: m.class
          });
        }
      }
    }
    const table = holder.append("table").style("border-spacing", "3px").style("border-collapse", "separate").style("margin", "0px 7px 7px 0px").style("font-size", "90%").style("color", "black").style("background-color", "white");
    table_sort(mlst, table, tk.snvindelattr, tk);
    const buttrow = holder.append("div").style("margin", "10px 5px");
    let h_col, h_snp, h_leg;
    buttrow.append("button").text("Table columns").on("click", function() {
      if (h_col.style("display") == "block") {
        this.style.color = "black";
        disappear(h_col);
      } else {
        this.style.color = "red";
        appear(h_col);
      }
    });
    if (hasSNP && snpfind.bprange.length) {
      snpfind.button = buttrow.append("button").text("loading...").on("click", function() {
        if (h_snp.style("display") == "block") {
          this.style.color = "black";
          disappear(h_snp);
        } else {
          this.style.color = "red";
          appear(h_snp);
        }
      });
    }
    if (tk.eplst) {
      for (const ep of tk.eplst) {
        mayephl_butt(ep, buttrow, mlst);
      }
    }
    if (tk.ds && tk.ds.snvindel_legend) {
      buttrow.append("button").text("Legend").on("click", function() {
        if (h_leg.style("display") == "block") {
          this.style.color = "black";
          disappear(h_leg);
        } else {
          this.style.color = "red";
          appear(h_leg);
        }
      });
    }
    h_col = holder.append("div").style("margin", "10px").style("display", "none");
    for (const at of tk.snvindelattr) {
      const id = Math.random();
      const check = h_col.append("input").attr("type", "checkbox").attr("id", id);
      if (!at.hide) check.attr("checked", true);
      check.on("change", () => {
        at.hide = !check.node().checked;
        table_sort(mlst, table, tk.snvindelattr, tk);
      });
      h_col.append("label").attr("for", id).text(at.label);
      h_col.append("br");
    }
    if (hasSNP) {
      h_snp = holder.append("div").style("margin", "10px").style("display", "none");
      snpfind.holder = h_snp;
      snpfind.says = h_snp;
    }
    if (tk.ds && tk.ds.snvindel_legend) {
      h_leg = holder.append("div").style("display", "none").style("width", "300px").html(tk.ds.snvindel_legend);
    }
  }
  const mayFindMatchingSnp = may_findmatchingsnp;
  if (hasSNP && snpfind.bprange.length && mayFindMatchingSnp) {
    mayFindMatchingSnp(snpfind.chr, snpfind.bprange, block.genome, snpfind.alleleLst)?.then((hits) => {
      if (!hits || hits.length == 0) throw { message: "no SNP" };
      snpfind.says.text("");
      if (snpfind.button) {
        snpfind.button.text(hits.length + " SNP" + (hits.length > 1 ? "s" : ""));
      }
      for (const item of hits) {
        const d = snpfind.says.append("div");
        snp_printhtml(item, d);
      }
    }).catch((err) => {
      snpfind.says.text(err.message);
      if (snpfind.button) {
        snpfind.button.attr("disabled", true);
      }
      if (err.stack) console.log(err.stack);
    });
  }
  if (block.variantPageCall_snv) {
    const vlst = [];
    for (const [what, m] of variantpage.set) {
      const l = what.split(separatorvp);
      vlst.push({
        chr: l[0],
        position: Number.parseInt(l[1]) + 1,
        refallele: l[2],
        altallele: l[3],
        class: m.class,
        aachange: m.mname
      });
    }
    if (vlst.length == 1) {
      const variant = vlst[0];
      variant.container = variantpage.butholder;
      block.variantPageCall_snv(variant);
    } else if (vlst.length > 1) {
      variantpage.butholder.append("div").classed("sja_variantpagesnv", true).text("Variant Page").on("click", (event) => {
        const table = tk.tktip.clear().showunder(event.target).d.append("table");
        for (const variant of vlst) {
          const tr = table.append("tr");
          tr.append("td").text(variant.aachange);
          tr.append("td").text(mclass[variant.class].label).style("font-size", ".7em").style("color", mclass[variant.class].color);
          tr.append("td").text(variant.chr + ":" + variant.position + " " + variant.refallele + ">" + variant.altallele).attr("font-size", ".7em");
          variant.container = tr.append("td");
          block.variantPageCall_snv(variant);
        }
      });
    }
  }
}
function table_sort(mlst, table, attrlst, tk, trclick = void 0) {
  table.selectAll("*").remove();
  let sortkey = null;
  for (const a1 of attrlst) {
    if (a1.lst) {
      for (const a2 of a1.lst) {
        if (a2.sort) sortkey = a2;
      }
    } else if (a1.sort) sortkey = a1;
  }
  if (sortkey) {
    mlst.sort((x, y) => {
      const a = sortkey.get(x);
      const b = sortkey.get(y);
      if (sortkey.ismaf) {
        if (a == void 0) {
          if (b == void 0) return 0;
          return 1;
        } else {
          if (b == void 0) return -1;
          return sortkey.descend ? b.f - a.f : a.f - b.f;
        }
      }
      if (a == void 0 || a === "") {
        if (b == void 0 || b === "") return 0;
        return 1;
      }
      if (b == void 0 || b === "") return -1;
      if (typeof a == "string") {
        if (a < b) return sortkey.descend ? 1 : -1;
        if (a > b) return sortkey.descend ? -1 : 1;
      }
      if (typeof a == "number") return sortkey.descend ? b - a : a - b;
      return 0;
    });
  }
  const headtr = table.append("tr");
  const headtr2 = table.append("tr");
  headtr.append("td").attr("rowspan", 2);
  for (const atr of attrlst) {
    if (atr.hide) continue;
    if (atr.lst) {
      headtr.append("td").attr("colspan", atr.lst.length).style("color", "#aaa").style("border-bottom", "solid 1px #ccc").style("text-align", "center").html(atr.label);
      for (const at of atr.lst) {
        headtr2.append("td").attr("class", "sja_clbtext").html(at.label + (at.sort ? at.descend ? " &#9660;" : " &#9650;" : "")).on("click", () => {
          if (at.sort) {
            at.descend = !at.descend;
          }
          for (const a1 of attrlst) {
            if (a1.lst) {
              for (const a2 of a1.lst) a2.sort = false;
            } else {
              a1.sort = false;
            }
          }
          at.sort = true;
          table_sort(mlst, table, attrlst, tk, trclick);
        });
      }
    } else {
      headtr.append("td").attr("rowspan", 2).attr("class", "sja_clbtext").html(atr.label + (atr.sort ? atr.descend ? " &#9660;" : " &#9650;" : "")).on("click", () => {
        if (atr.sort) {
          atr.descend = !atr.descend;
        }
        for (const a1 of attrlst) {
          if (a1.lst) {
            for (const a2 of a1.lst) a2.sort = false;
          } else {
            a1.sort = false;
          }
        }
        atr.sort = true;
        table_sort(mlst, table, attrlst, tk, trclick);
      });
    }
  }
  const showcount = mlst.length > 1e3 ? 900 : mlst.length;
  for (let i = 0; i < showcount; i++) {
    const s = mlst[i];
    const tr = table.append("tr").attr("class", "sja_tr");
    if (trclick) {
      tr.on("click", () => trclick(s));
    }
    if (tk.eplst) {
      tr.on("mouseover", (_event, _m) => {
        for (const ep of tk.eplst) ep.may_hl([s], true);
      }).on("mouseout", (_event, _m) => {
        for (const ep of tk.eplst) ep.may_hl([s], false);
      });
    }
    tr.append("td").style("font-size", ".8em").text(i + 1);
    for (const atr of attrlst) {
      if (atr.hide) continue;
      if (atr.lst) {
        for (const at of atr.lst) {
          const td = tr.append("td");
          if (at.ismaf) {
            const v = at.get(s);
            if (v && typeof v == "object") {
              if (v.v2 == 0) {
                td.text("0/0");
                td.attr("aria-label", "No coverage");
              } else {
                fillbar(td, v, at);
              }
            }
          } else {
            td.html(at.get(s));
          }
        }
      } else {
        const td = tr.append("td");
        if (atr.hover) {
          const hs = atr.hover(s);
          if (hs != void 0) {
            td.attr("aria-label", hs);
          }
        }
        if (atr.tablecellwidth) {
          td.style("width", atr.tablecellwidth).style("word-break", "break-all");
        }
        if (atr.ismaf) {
          const v = atr.get(s);
          if (v) {
            if (v.v2 == 0) {
              td.text("0/0");
              td.attr("aria-label", "No coverage");
            } else {
              fillbar(td, v, atr);
            }
          }
        } else {
          td.html(atr.get(s));
        }
      }
    }
  }
}
function tinylab(t) {
  return '<span style="font-size:70%;color:#858585">' + t + "</span>";
}
function vcfmdetail(m, vcfobj, holder, tk, block) {
  if (!vcfobj) {
    holder.append("p").text("vcfobj config object missing");
    return;
  }
  const row1 = holder.append("div").style("margin-top", "10px");
  row1.append("span").text(m.type).style("padding-right", "10px");
  row1.append("span").text(m.chr + ":" + (m.pos + 1)).style("padding-right", "10px");
  if (m.dt == dtsnvindel) {
    row1.append("span").style("padding-right", "10px").html(tinylab("REF") + " " + escapeHtml(m.ref) + " " + tinylab("ALT") + " " + escapeHtml(m.alt));
    if (block.variantPageCall_snv) {
      const variant = {
        chr: m.chr,
        position: m.pos + 1,
        refallele: m.ref,
        altallele: m.alt,
        container: row1.append("span").style("padding-left", "20px")
      };
      block.variantPageCall_snv(variant);
    }
    if (tk.button4variant) {
      make_button4variant(row1, m, tk.button4variant);
    }
    if (tk.url4variant) {
      make_url4variant(row1, m, tk.url4variant);
    }
  }
  if (vcfobj.info && vcfobj.info.CSQ && vcfobj.info.CSQ.csqheader && m.csq) {
    vcfvepbutton(m.csq, row1, tk, vcfobj.info.CSQ.csqheader);
  }
  if (vcfobj.info && vcfobj.info.ANN && vcfobj.info.ANN.annheader && m.ann) {
    vcfannbutton(m.ann, row1, tk, vcfobj.info.ANN.annheader);
  }
  if (tk.variant2img) {
    variant2imgbutton(m, row1, holder.append("div"), tk, block);
  }
  const div = holder.append("div");
  if (mayshowgenotype2boxplot(m, tk, div)) {
    div.style("margin-top", "10px");
  } else if (m.sampledata) {
    Promise.resolve().then(() => {
      if (m.sampledata.length == 0) {
        return;
      }
      if (m.sampledata.length == 1) {
        singleSample2table(m, tk, div);
        return;
      }
      if (mayshowgermline2dvaf(m, tk, div)) {
        div.style("margin-top", "10px");
      } else if (mayshowcovmafplot(m, tk, div)) {
        div.style("margin-top", "10px");
      } else if (mayshowgenotype2boxplot(m, tk, div)) {
        div.style("margin-top", "10px");
      } else {
        vcfsamplelistbutton(m, row1, tk);
      }
    }).catch((err) => {
      div.append("div").text(err);
    });
  }
  if (vcfobj.infopipejoin) {
    const lst0 = [];
    if (m.altinfo) {
      for (const k of vcfobj.infopipejoin) {
        const tmp = m.altinfo[k.key];
        if (tmp) {
          if (Array.isArray(tmp)) {
            lst0.push(tmp);
          } else {
            lst0.push(tmp.split(/[,|]/));
          }
        } else {
          lst0.push([]);
        }
      }
    }
    if (lst0.length) {
      const row2 = holder.append("div");
      for (let i = 0; i < lst0[0].length; i++) {
        const lst = [];
        for (let j = 0; j < vcfobj.infopipejoin.length; j++) {
          const k = vcfobj.infopipejoin[j];
          lst.push({
            k: k.label,
            v: escapeValue(k.values ? k.values[lst0[j][i]] : lst0[j][i])
          });
        }
        make_table_2col(row2, lst).style("display", "inline-block").style("border", "solid 1px black").style("margin", "20px");
      }
    }
  }
  may_info2singletable(m, holder, tk);
  may_info2table(m, holder, tk);
  const altkey2category = {};
  const lockey2category = {};
  if (tk.vcfinfofilter) {
    for (const mcset of tk.vcfinfofilter.lst) {
      if (mcset.categories) {
        if (mcset.altalleleinfo) {
          altkey2category[mcset.altalleleinfo.key] = mcset.categories;
        } else if (mcset.locusinfo) {
          lockey2category[mcset.locusinfo.key] = mcset.categories;
        }
      }
    }
  }
  {
    const lst = [];
    for (const k in m.altinfo) {
      const infovalue = Array.isArray(m.altinfo[k]) ? m.altinfo[k] : [m.altinfo[k]];
      let showvalue;
      if (altkey2category[k]) {
        showvalue = infovalue.map((i) => {
          const cat = altkey2category[k][i];
          if (cat) {
            return '<span style="padding:1px 3px;background:' + cat.color + ";color:" + (cat.textcolor || "black") + ';">' + escapeHtml(i) + "</span>";
          }
          return escapeHtml(i);
        });
      } else {
        showvalue = infovalue.map((i) => escapeHtml(i));
      }
      lst.push({
        k,
        v: showvalue.join(", ") + (vcfobj.info && vcfobj.info[k] ? ' <span style="font-size:70%;color:#858585">' + escapeHtml(vcfobj.info[k].Description) + "</span>" : "")
      });
    }
    if (lst.length) {
      holder.append("h3").text("Alternative allele:");
      make_table_2col(holder, lst);
    }
  }
  {
    const lst = [];
    for (const k in m.info) {
      if (tk.info2table && tk.info2table[k]) {
        continue;
      }
      const infovalue = Array.isArray(m.info[k]) ? m.info[k] : [m.info[k]];
      let showvalue;
      if (lockey2category[k]) {
        showvalue = infovalue.map((i) => {
          const cat = lockey2category[k][i];
          if (cat) {
            return '<span style="padding:1px 3px;background:' + cat.color + ";color:" + (cat.textcolor || "black") + ';">' + escapeHtml(i) + "</span>";
          }
          return escapeHtml(i);
        });
      } else {
        showvalue = infovalue.map((i) => escapeHtml(i));
      }
      lst.push({
        k,
        v: showvalue.join(", ") + (vcfobj.info && vcfobj.info[k] ? ' <span style="font-size:70%;color:#858585">' + escapeHtml(vcfobj.info[k].Description) + "</span>" : "")
      });
    }
    if (lst.length) {
      holder.append("h3").text("This locus:");
      make_table_2col(holder, lst);
    }
  }
}
function may_info2singletable(m, holder, tk) {
  if (!tk.info2singletable) return;
  for (const infokey in tk.info2singletable) {
    const icfg = tk.info2singletable[infokey];
    const rawvaluelst = m.info[infokey];
    if (!rawvaluelst || !rawvaluelst[0]) continue;
    const table = [];
    const lst = rawvaluelst[0].split(icfg.col_separator);
    for (let i = 0; i < icfg.fields.length; i++) {
      if (icfg.fields[i].hide) continue;
      table.push({
        k: icfg.fields[i].name,
        v: info2table_value(icfg, lst, i)
      });
    }
    make_table_2col(holder, table);
  }
}
function may_info2table(m, holder, tk) {
  if (!tk.info2table) return;
  for (const infokey in tk.info2table) {
    const icfg = tk.info2table[infokey];
    const rawvaluelst = m.info[infokey];
    if (!rawvaluelst) continue;
    if (icfg.separate_tables) {
      const tables = JSON.parse(JSON.stringify(icfg.separate_tables));
      tables.forEach((i) => i.rows = []);
      for (const row of rawvaluelst) {
        const lst = row.split(icfg.col_separator);
        const field2value = /* @__PURE__ */ new Map();
        for (let i = 0; i < icfg.fields.length; i++) {
          field2value.set(icfg.fields[i].name, lst[i]);
        }
        for (const t of tables) {
          if (t.groupers.reduce((i, j) => field2value.get(j.field) == j.value ? i : false, true)) {
            t.rows.push(field2value);
          }
        }
      }
      for (const t of tables) {
        if (t.rows.length == 0) continue;
        holder.append("h3").html(t.headhtml);
        const table2 = holder.append("table").style("border-spacing", "2px").style("border-collapse", "separate").style("font-size", "90%");
        const tr2 = table2.append("tr");
        for (const field of icfg.fields) {
          if (field.hide) continue;
          tr2.append("td").text(field.name);
        }
        for (const row of t.rows) {
          const tr3 = table2.append("tr").attr("class", "sja_tr");
          const lst = icfg.fields.map((i) => row.get(i.name));
          for (let i = 0; i < icfg.fields.length; i++) {
            if (icfg.fields[i].hide) continue;
            const td = tr3.append("td");
            td.html(info2table_value(icfg, lst, i));
          }
        }
      }
      continue;
    }
    const table = holder.append("table").style("border-spacing", "2px").style("border-collapse", "separate").style("font-size", "90%");
    const tr = table.append("tr");
    for (const field of icfg.fields) {
      if (field.hide) continue;
      tr.append("td").text(field.name);
    }
    for (const row of rawvaluelst) {
      const tr2 = table.append("tr").attr("class", "sja_tr");
      const lst = row.split(icfg.col_separator);
      for (let i = 0; i < icfg.fields.length; i++) {
        if (icfg.fields[i].hide) continue;
        const td = tr2.append("td");
        td.html(info2table_value(icfg, lst, i));
      }
    }
  }
}
function info2table_value(icfg, lst, i) {
  const field = icfg.fields[i];
  if (field.hide) return;
  let value = lst[i];
  if (value == void 0) return;
  if (field.eval) {
    value = String(value).replace(
      /\\(?:x([0-9a-fA-F]{2})|u([0-9a-fA-F]{4}))/g,
      (_m, x, u) => String.fromCharCode(parseInt(x || u, 16))
    );
  }
  const link = (url, text) => '<a href="' + escapeHtml(url) + '" target=_blank rel="noopener noreferrer">' + escapeHtml(text) + "</a>";
  if (field.isurl) return /^https?:\/\//i.test(value) ? link(value, value) : escapeHtml(value);
  if (field.appendUrl) {
    if (field.separator) {
      return value.split(field.separator).map((v) => link(field.appendUrl + encodeURIComponent(v), v)).join(", ");
    }
    return link(field.appendUrl + encodeURIComponent(value), value);
  }
  if (field.insert2url) {
    return link(field.insert2url.left + encodeURIComponent(value) + field.insert2url.right, value);
  }
  if (field.ampersand2br) {
    return value.split("&").map((v) => escapeHtml(v)).join("<br>");
  }
  if (field.urlMatchLst) {
    const lowervalue = value.toLowerCase();
    const id = lowervalue.split(field.urlMatchLst.separator)[field.urlMatchLst.idIndex];
    if (id) {
      for (const type of field.urlMatchLst.types) {
        if (lowervalue.indexOf(type.type) != -1) {
          if (type.appendUrl) {
            return '<span style="font-size:.7em">' + escapeHtml(type.type.toUpperCase()) + "</span> " + link(type.appendUrl + encodeURIComponent(id), id);
          }
        }
      }
    }
  }
  return escapeHtml(value);
}
function mayephl_butt(ep, holder, mlst) {
  let notfound = true;
  for (const m of mlst) {
    if (m[ep.p.sampletype] in ep.sampletype2value) {
      notfound = false;
      break;
    }
  }
  if (notfound) {
    return;
  }
  let hl = false;
  holder.append("button").text("Highlight in " + ep.p.name).on("click", () => {
    hl = !hl;
    ep.may_hl(mlst, hl);
  });
}
function table_sv(mlst, holder, tk, block) {
  const graphholder = holder.append("div").style("margin-bottom", "10px");
  tosvgraph(mlst[0].pairlst, block, graphholder);
  if (!tk.svattr) {
    runtimeattr_sv(tk, mlst);
  }
  if (mlst.length == 1) {
    const m = mlst[0];
    const data = [];
    for (const at of tk.svattr) {
      data.push({ k: at.label, v: at.get(m) });
    }
    make_table_2col(holder, data);
    if (tk.eplst) {
      const butrow = holder.append("div").style("margin-top", "10px");
      for (const ep of tk.eplst) {
        mayephl_butt(ep, butrow, mlst);
      }
    }
    return;
  }
  const table = holder.append("table").style("font-size", "90%").style("border-spacing", "2px").style("border-collapse", "separate");
  const tr = table.append("tr");
  for (const at of tk.svattr) {
    tr.append("td").text(at.label);
  }
  table_sort(mlst, table, tk.svattr, tk, (m) => {
    graphholder.selectAll("*").remove();
    tosvgraph(m.pairlst, block, graphholder);
  });
  if (tk.eplst) {
    const butrow = holder.append("div").style("margin-top", "5px");
    for (const ep of tk.eplst) {
      mayephl_butt(ep, butrow, mlst);
    }
  }
}
function tosvgraph(pairlst, block, holder) {
  for (const p of pairlst) {
    if (p.a.isoform) {
      p.a.gm = { isoform: p.a.isoform };
    }
    if (p.b.isoform) {
      p.b.gm = { isoform: p.b.isoform };
    }
  }
  const svarg = {
    hostURL: block.hostURL,
    pairlst,
    genome: block.genome,
    holder
  };
  import("./svgraph-57M3IFU4.js").then((p) => {
    p.default(svarg);
  });
}
function table_itd(mlst, holder, tk, _genome) {
  if (!tk.itdattr) {
    runtimeattr_itd(tk, mlst);
  }
  if (mlst.length == 1) {
    const m = mlst[0];
    const data = [];
    for (const at of tk.itdattr) {
      data.push({ k: at.label, v: at.get(m) });
    }
    make_table_2col(holder, data);
    if (tk.eplst) {
      const butrow = holder.append("div").style("margin-top", "10px");
      for (const ep of tk.eplst) {
        mayephl_butt(ep, butrow, mlst);
      }
    }
    return;
  }
  const table = holder.append("table").style("font-size", "90%").style("border-spacing", "2px").style("border-collapse", "separate");
  const tr = table.append("tr");
  for (const at of tk.itdattr) {
    tr.append("td").text(at.label);
  }
  table_sort(mlst, table, tk.itdattr, tk);
  if (tk.eplst) {
    const butrow = holder.append("div").style("margin-top", "5px");
    for (const ep of tk.eplst) {
      mayephl_butt(ep, butrow, mlst);
    }
  }
}
function table_del(mlst, holder, tk, _genome) {
  if (!tk.delattr) {
    runtimeattr_del(tk, mlst);
  }
  if (mlst.length == 1) {
    const m = mlst[0];
    const data = [];
    for (const at of tk.delattr) {
      data.push({ k: at.label, v: at.get(m) });
    }
    make_table_2col(holder, data);
    if (tk.eplst) {
      const butrow = holder.append("div").style("margin-top", "10px");
      for (const ep of tk.eplst) {
        mayephl_butt(ep, butrow, mlst);
      }
    }
    return;
  }
  const table = holder.append("table").style("font-size", "90%").style("border-spacing", "2px").style("border-collapse", "separate");
  const tr = table.append("tr");
  for (const at of tk.delattr) {
    tr.append("td").text(at.label);
  }
  table_sort(mlst, table, tk.delattr, tk);
  if (tk.eplst) {
    const butrow = holder.append("div").style("margin-top", "5px");
    for (const ep of tk.eplst) {
      mayephl_butt(ep, butrow, mlst);
    }
  }
}
function table_truncation(mlst, holder, tk, _genome) {
  if (!tk.truncattr) {
    runtimeattr_trunc(tk, mlst);
  }
  if (mlst.length == 1) {
    const m = mlst[0];
    const data = [];
    for (const at of tk.truncattr) {
      data.push({ k: at.label, v: at.get(m) });
    }
    make_table_2col(holder, data);
    if (tk.eplst) {
      const butrow = holder.append("div").style("margin-top", "10px");
      for (const ep of tk.eplst) {
        mayephl_butt(ep, butrow, mlst);
      }
    }
    return;
  }
  const table = holder.append("table").style("font-size", "90%").style("border-spacing", "2px").style("border-collapse", "separate");
  const tr = table.append("tr");
  for (const at of tk.truncattr) {
    tr.append("td").text(at.label);
  }
  table_sort(mlst, table, tk.truncattr, tk);
  if (tk.eplst) {
    const butrow = holder.append("div").style("margin-top", "5px");
    for (const ep of tk.eplst) {
      mayephl_butt(ep, butrow, mlst);
    }
  }
}
function runtimeattr_snvindel(tk, mlst) {
  tk.snvindelattr = [];
  if (tk.ds && tk.ds.snvindel_attributes) {
    for (const a of tk.ds.snvindel_attributes) {
      tk.snvindelattr.push(a);
    }
  } else {
    const nouse = /* @__PURE__ */ new Set(["pos", "aapos", "rnapos", "dt", "vcfid", "isrim1", "isrim2", "alt", "__x"]);
    if (tk.ds.cohort && tk.ds.cohort.levels) {
      for (const l of tk.ds.cohort.levels) {
        nouse.add(l.k);
      }
    }
    const lst = [];
    for (const k in mlst[0]) {
      if (nouse.has(k)) continue;
      switch (k) {
        case "chr":
          lst.push({ label: "Genome pos.", get: (m) => escapeHtml(m.chr) + ":" + (m.pos + 1) });
          break;
        case "class":
          lst.push({ label: "Class", get: (m) => mclass[m.class].label });
          break;
        case "mname":
          lst.push({ label: "Mutation", get: (m) => escapeValue(m.mname) });
          break;
        case "ref":
          lst.push({
            label: "Allele",
            lst: [
              { label: "Ref", get: (m) => escapeValue(m.ref) },
              { label: "Alt", get: (m) => escapeValue(m.alt) }
            ]
          });
          break;
        case "pmid":
          lst.push(caller_pmid());
          break;
        case "maf_tumor":
          lst.push({
            get: (m) => m.maf_tumor,
            ismaf: true,
            width: 40,
            height: 12,
            label: "Tumor MAF",
            fill: "#ff4d4d",
            fillbg: "#ffcccc"
          });
          break;
        case "maf_normal":
          lst.push({
            get: (m) => m.maf_normal,
            ismaf: true,
            width: 40,
            height: 12,
            label: "Germline MAF",
            fill: "#4d4dff",
            fillbg: "#ccccff"
          });
          break;
        default:
          lst.push({ label: k, get: (m) => escapeValue(m[k]) });
      }
    }
    tk.snvindelattr = lst;
  }
  if (tk.ds.cohort && tk.ds.cohort.levels) {
    for (const l of tk.ds.cohort.levels) {
      tk.snvindelattr.push({
        label: l.label || l.k,
        hide: l.hide,
        get: (m) => {
          if (m[l.k])
            return escapeValue(m[l.k]) + (l.full ? m[l.full] ? ' <span style="font-size:.8em;color:#858585">' + escapeValue(m[l.full]) + "</span>" : "" : "");
          return "";
        }
      });
    }
  }
  if (tk.eplst) {
    for (const ep of tk.eplst) {
      if (!ep.p) {
        console.error("no config object for epaint");
        continue;
      }
      if (ep.p.maf) {
        tk.snvindelattr.push({
          label: ep.p.name,
          lst: [
            {
              label: ep.p.datatype,
              get: (m) => {
                const s = m[ep.p.sampletype];
                if (!s) return "";
                return ep.sampletype2value[s];
              }
            },
            {
              label: ep.p.maf.label,
              width: 40,
              height: 12,
              fill: ep.p.hlcolor,
              fillbg: ep.p.hlcolor2,
              get: ep.p.maf.get,
              readcountcredible: ep.p.maf.readcountcredible,
              ismaf: true
            }
          ]
        });
      } else {
        tk.snvindelattr.push({
          label: ep.p.name + " " + ep.p.datatype,
          get: (m) => {
            const s = m[ep.p.sampletype];
            if (!s) return "";
            return ep.sampletype2value[s];
          }
        });
      }
    }
  }
}
function runtimeattr_trunc(tk, mlst) {
  const skipset = /* @__PURE__ */ new Set([
    "__x",
    "mname",
    "gene",
    "strand",
    "isoform",
    "aapos",
    "rnapos",
    "chr",
    "pos",
    "class",
    "dt",
    "rnaposition",
    "partner"
  ]);
  tk.truncattr = [];
  for (const m of mlst) {
    if (m.sample) {
      tk.truncattr.push({ label: "Sample", get: (m2) => escapeValue(m2.sample) });
      skipset.add("sample");
      break;
    }
  }
  tk.truncattr.push({
    label: "Position",
    get: (m) => escapeHtml(m.chr) + ":" + m.pos
  });
  const dtset = /* @__PURE__ */ new Set();
  for (const m of mlst) {
    dtset.add(m.dt);
  }
  if (dtset.size > 1) {
    tk.truncattr.push({
      label: "Truncated",
      get: (m) => m.dt == dtnloss ? "N-term" : "C-term"
    });
  }
  for (const m of mlst) {
    if (m.pmid) {
      tk.truncattr.push(caller_pmid());
      skipset.add("pmid");
      break;
    }
  }
  for (const m of mlst) {
    if (m.partner) {
      tk.truncattr.push({
        get: (m2) => {
          const lst = [];
          for (const k in m2.partner) {
            lst.push(escapeHtml(k) + ": " + escapeValue(m2.partner[k]));
          }
          return lst.join("&nbsp;&nbsp;");
        },
        label: "Translocation"
      });
      break;
    }
  }
  if (tk.ds && tk.ds.cohort && tk.ds.cohort.levels) {
    for (const l of tk.ds.cohort.levels) {
      skipset.add(l.k);
      skipset.add(l.full);
      tk.truncattr.push({
        label: l.label || l.k,
        //hide:l.hide,
        get: (m) => m[l.k] ? escapeValue(m[l.k]) + (l.full ? ' <span style="color:#858585;font-size:.8em">' + escapeValue(m[l.full]) + "</span>" : "") : ""
      });
    }
  }
  for (const k in mlst[0]) {
    if (skipset.has(k)) continue;
    tk.truncattr.push({ label: k, get: (m) => escapeValue(m[k]) });
  }
}
function runtimeattr_del(tk, mlst) {
  const skipset = /* @__PURE__ */ new Set([
    "__x",
    "mname",
    "isoform",
    "aapos",
    "rnapos",
    "chr",
    "pos",
    "class",
    "dt",
    "rnaposition",
    "rnadellength",
    "a",
    "b"
  ]);
  tk.delattr = [];
  for (const m of mlst) {
    if (m.sample) {
      tk.delattr.push({ label: "Sample", get: (m2) => escapeValue(m2.sample) });
      skipset.add("sample");
      break;
    }
  }
  tk.delattr.push({
    label: "Position",
    get: (m) => escapeHtml(m.chr) + ":" + m.pos
  });
  tk.delattr.push({
    label: "Del. length",
    get: (m) => m.rnadellength + " bp"
  });
  for (const m of mlst) {
    if (m.pmid) {
      tk.delattr.push(caller_pmid());
      skipset.add("pmid");
      break;
    }
  }
  if (tk.ds && tk.ds.cohort && tk.ds.cohort.levels) {
    for (const l of tk.ds.cohort.levels) {
      skipset.add(l.k);
      skipset.add(l.full);
      tk.delattr.push({
        label: l.label || l.k,
        //hide:l.hide,
        get: (m) => m[l.k] ? escapeValue(m[l.k]) + (l.full ? ' <span style="color:#858585;font-size:.8em">' + escapeValue(m[l.full]) + "</span>" : "") : ""
      });
    }
  }
  for (const k in mlst[0]) {
    if (skipset.has(k)) continue;
    tk.delattr.push({ label: k, get: (m) => escapeValue(m[k]) });
  }
}
function runtimeattr_itd(tk, mlst) {
  const skipset = /* @__PURE__ */ new Set([
    "__x",
    "mname",
    "isoform",
    "aapos",
    "rnapos",
    "chr",
    "pos",
    "class",
    "dt",
    "rnaposition",
    "rnaduplength",
    "a",
    "b"
  ]);
  tk.itdattr = [];
  for (const m of mlst) {
    if (m.sample) {
      tk.itdattr.push({ label: "Sample", get: (m2) => escapeValue(m2.sample) });
      skipset.add("sample");
      break;
    }
  }
  tk.itdattr.push({
    label: "Position",
    get: (m) => escapeHtml(m.chr) + ":" + m.pos
  });
  tk.itdattr.push({
    label: "Dup. length",
    get: (m) => m.rnaduplength + " bp"
  });
  for (const m of mlst) {
    if (m.pmid) {
      tk.itdattr.push(caller_pmid());
      skipset.add("pmid");
      break;
    }
  }
  if (tk.ds && tk.ds.cohort && tk.ds.cohort.levels) {
    for (const l of tk.ds.cohort.levels) {
      skipset.add(l.k);
      skipset.add(l.full);
      tk.itdattr.push({
        label: l.label || l.k,
        //hide:l.hide,
        get: (m) => m[l.k] ? escapeValue(m[l.k]) + (l.full ? ' <span style="color:#858585;font-size:.8em">' + escapeValue(m[l.full]) + "</span>" : "") : ""
      });
    }
  }
  for (const k in mlst[0]) {
    if (skipset.has(k)) continue;
    tk.itdattr.push({ label: k, get: (m) => escapeValue(m[k]) });
  }
}
function runtimeattr_sv(tk, mlst) {
  const skipset = /* @__PURE__ */ new Set([
    "__x",
    "mname",
    "aapos",
    "chr",
    "class",
    "dt",
    "inframe",
    "origin",
    "pos",
    "rnapos",
    "strand",
    "useNterm",
    "pairlst"
  ]);
  tk.svattr = [];
  for (const m of mlst) {
    if (m.sample) {
      tk.svattr.push({ label: "Sample", get: (m2) => escapeValue(m2.sample) });
      skipset.add("sample");
      break;
    }
  }
  tk.svattr.push({
    label: "Genomic breakpoint",
    get: (m) => {
      if (!m.pairlst) return "no pairlst";
      const lst = m.pairlst.map(
        (p) => (p.a.name ? "<strong>" + escapeHtml(p.a.name) + "</strong> " : "") + (p.a.chr ? '<span style="color:#858585">' + escapeHtml(p.a.chr) + ":" + (p.a.position + 1) + " " + (p.a.strand == "+" ? "forward" : "reverse") + "</span> &#10140; " : "") + (p.b.name ? "<strong>" + escapeHtml(p.b.name) + "</strong> " : "") + (p.b.chr ? '<span style="color:#858585">' + escapeHtml(p.b.chr) + ":" + (p.b.position + 1) + " " + (p.b.strand == "+" ? "forward" : "reverse") + "</span>" : "")
      );
      return lst.join("<br>");
    }
  });
  for (const m of mlst) {
    if (m.pairlst[0].a.rnaposition != void 0) {
      tk.svattr.push({
        label: "RNA breakpoint",
        get: (m2) => {
          if (!m2.pairlst) return "no pairlst";
          const lst = m2.pairlst.map(
            (p) => (p.a.name ? "<strong>" + escapeHtml(p.a.name) + "</strong> " : "") + '<span style="color:#858585">r.' + (p.a.rnaposition + 1) + "</span> &#10140; " + (p.b.name ? "<strong>" + escapeHtml(p.b.name) + "</strong> " : "") + '<span style="color:#858585">r.' + (p.b.rnaposition + 1) + "</span>"
          );
          return lst.join("<br>");
        }
      });
      break;
    }
  }
  for (const m of mlst) {
    if (m.pmid) {
      tk.svattr.push(caller_pmid());
      skipset.add("pmid");
      break;
    }
  }
  let hastn = false;
  for (const m of mlst) {
    if (hastn) break;
    for (const p of m.pairlst) {
      if (p.translocationname) {
        tk.svattr.push({
          get: (m2) => m2.pairlst.map((i) => i.translocationname ? escapeHtml(i.translocationname) : "").join("_"),
          label: "Translocation name"
        });
        hastn = true;
        break;
      }
    }
  }
  if (mlst[0].pairlst[0].a.ratio != void 0) {
    tk.svattr.push({
      label: "Chimeric reads ratio",
      get: (m) => {
        const lst = [];
        const w = 40, h = 12, fill = "#FF850A", fillbg = "#FFCF9E";
        for (const i of m.pairlst) {
          lst.push(
            escapeHtml(i.a.name ? i.a.name : i.a.chr) + " <svg width=" + w + " height=" + h + "><g><title>" + i.a.ratio + "</title><rect width=" + w + " height=" + h + ' fill="' + fillbg + '"></rect><rect width=' + w * i.a.ratio + " height=" + h + ' fill="' + fill + '"></rect></g></svg>&nbsp;&nbsp;' + escapeHtml(i.b.name ? i.b.name : i.b.chr) + " <svg width=" + w + " height=" + h + "><g><title>" + i.b.ratio + "</title><rect width=" + w + " height=" + h + ' fill="' + fillbg + '"></rect><rect width=' + w * i.b.ratio + " height=" + h + ' fill="' + fill + '"></rect></g></svg>'
          );
        }
        return lst.join("<br>");
      }
    });
  }
  tk.svattr.push({
    label: "Frame",
    get: (m) => {
      function label(f) {
        if (f == 0)
          return '<span style="white-space:nowrap;background-color:' + coloroutframe + ';font-size:80%;color:white;padding:1px 3px">OUT of frame</span>';
        if (f == 1)
          return '<span style="white-space:nowrap;background-color:' + colorinframe + ';font-size:80%;color:white;padding:1px 3px">IN frame</span>';
        if (f == 2)
          return '<span style="white-space:nowrap;background-color:' + colorinframe + ';font-size:80%;color:white;padding:1px 3px">IN frame</span> <span style="font-size:80%;color:#858585">promoter fusion</span>';
        if (f == 3)
          return '<span style="white-space:nowrap;background-color:' + colorinframe + ';font-size:80%;color:white;padding:1px 3px">IN frame</span> <span style="font-size:80%;color:#858585">alternative promoter</span>';
        return "err (" + escapeValue(f) + ")";
      }
      const lst = [];
      for (const p of m.pairlst) {
        if (p.frame != void 0) {
          lst.push({
            frame: p.frame,
            a: escapeHtml(p.a.name ? p.a.name : p.a.chr),
            b: escapeHtml(p.b.name ? p.b.name : p.b.chr)
          });
        }
      }
      if (lst.length == 1) return label(lst[0].frame);
      return lst.map((l) => l.a + "-" + l.b + ": " + label(l.frame)).join("<br>");
    }
  });
  if (tk.ds && tk.ds.cohort && tk.ds.cohort.levels) {
    for (const l of tk.ds.cohort.levels) {
      skipset.add(l.k);
      skipset.add(l.full);
      tk.svattr.push({
        label: l.label || l.k,
        hide: l.hide,
        get: (m) => m[l.k] ? escapeValue(m[l.k]) + (l.full ? ' <span style="color:#858585;font-size:.8em">' + escapeValue(m[l.full]) + "</span>" : "") : ""
      });
    }
  }
  for (const k in mlst[0]) {
    if (skipset.has(k)) continue;
    tk.svattr.push({ label: k, get: (m) => escapeValue(m[k]) });
  }
}
function caller_pmid(_m = void 0) {
  return {
    get: (m) => {
      if (!m.pmid) {
        return "";
      }
      if (typeof m.pmid == "number") {
        return '<a target=_blank rel="noopener noreferrer" href="https://pubmed.ncbi.nlm.nih.gov/' + m.pmid + '">' + m.pmid + "</a>";
      }
      const lst = m.pmid.split(",");
      const out = [];
      for (const i of lst) {
        if (i == "") continue;
        const j = Number.parseInt(i);
        if (Number.isNaN(j)) {
          out.push(escapeHtml(i));
        } else {
          out.push(
            '<a target=_blank rel="noopener noreferrer" href="https://pubmed.ncbi.nlm.nih.gov/' + escapeHtml(i) + '">' + escapeHtml(i) + "</a>"
          );
        }
      }
      return out.join(" ");
    },
    label: "PubMed"
  };
}
function vcfsamplelistbutton(m, holder, tk) {
  let samplelst = m.sampledata;
  if (tk.ds && tk.ds.cohort && tk.ds.cohort.annotation && tk.ds.cohort.key4annotation && tk.ds.cohort.sampleattribute && tk.ds.cohort.sampleattribute.runtimelst) {
    samplelst = [];
    for (const s0 of m.sampledata) {
      const s0name = s0.sampleobj[tk.ds.cohort.key4annotation];
      if (!s0name) continue;
      const av = tk.ds.cohort.annotation[s0name];
      if (av) {
        let hidden = false;
        for (const attr of tk.ds.cohort.sampleattribute.runtimelst) {
          if (attr.key && attr.key.k && attr.key.hiddenvalues && attr.key.hiddenvalues.size) {
            const v = av[attr.key.k];
            if (attr.key.hiddenvalues.has(v)) {
              hidden = true;
              break;
            }
          }
        }
        if (hidden) continue;
      }
      samplelst.push(s0);
    }
  }
  holder.append("div").attr("class", "sja_menuoption").style("display", "inline-block").style("margin-right", "10px").text(samplelst.length + " sample" + (samplelst.length > 1 ? "s" : "")).on("click", (event) => {
    tk.tktip.showunder(event.target).clear();
    const table = tk.tktip.d.append("table");
    const tr = table.append("tr").style("font-size", ".8em").style("color", "#858585");
    tr.append("td").text("Name");
    tr.append("td").text("Genotype");
    let hasgt = false;
    if (samplelst[0].DP != void 0) {
      tr.append("td").text("Read depth");
      hasgt = true;
    }
    let hascount = false;
    if (samplelst[0].allele2readcount) {
      tr.append("td").text("Allele read count");
      hascount = true;
    }
    for (const s of samplelst) {
      const tr2 = table.append("tr");
      tr2.append("td").text(s.sampleobj.name);
      tr2.append("td").style("padding-left", "10px").text(s.genotype);
      if (hasgt) {
        tr2.append("td").style("padding-left", "10px").text(s.DP || "");
      }
      if (hascount) {
        const lst = [];
        for (const a in s.allele2readcount) {
          lst.push(a + ":" + s.allele2readcount[a]);
        }
        tr2.append("td").style("padding-left", "10px").text(lst.join(", "));
      }
    }
  });
}
function vcfvepbutton(csqlst, holder, tk, headers) {
  holder.append("div").attr("class", "sja_menuoption").style("display", "inline-block").style("margin-right", "10px").text("VEP annotation").on("click", (event) => {
    tk.tktip.clear();
    tk.tktip.showunder(event.target);
    for (const item of csqlst) {
      let blown = false;
      let thislabel;
      {
        const lst = [];
        if (item.HGVSp) {
          lst.push('<span style="font-size:.7em;color:#858585">HGVSp</span> ' + escapeHtml(item.HGVSp));
        } else if (item.HGVSc) {
          lst.push('<span style="font-size:.7em;color:#858585">HGVSc</span> ' + escapeHtml(item.HGVSc));
        } else {
          lst.push("no_HGVS");
        }
        if (item.Consequence) {
          lst.push('<span style="font-size:.7em;color:#858585">CONSEQUENCE</span> ' + escapeHtml(item.Consequence));
        } else {
          lst.push("no_consequence");
        }
        thislabel = lst.join(" ");
      }
      const box = tk.tktip.d.append("div").attr("class", "sja_menuoption").style("margin", "5px").html(thislabel).on("click", () => {
        if (blown) {
          blown = false;
          box.html(thislabel);
        } else {
          blown = true;
          box.text("");
          const lst = [];
          for (const h of headers) {
            const v = item[h.name];
            if (v) {
              lst.push({ k: escapeHtml(h.name), v: escapeHtml(v) });
            }
          }
          make_table_2col(box, lst);
        }
      });
    }
  });
}
function vcfannbutton(annolst, holder, tk, headers) {
  holder.append("div").attr("class", "sja_menuoption").style("display", "inline-block").style("margin-right", "10px").text("Annotation").on("click", (event) => {
    tk.tktip.clear();
    tk.tktip.showunder(event.target);
    for (const item of annolst) {
      let blown = false;
      let thislabel;
      {
        const lst = [];
        if (item["HGVS.p"]) {
          lst.push('<span style="font-size:.7em;color:#858585">HGVS.p</span> ' + escapeHtml(item["HGVS.p"]));
        } else if (item["HGVS.c"]) {
          lst.push('<span style="font-size:.7em;color:#858585">HGVS.c</span> ' + escapeHtml(item["HGVS.c"]));
        } else {
          lst.push("no_HGVS");
        }
        if (item.Annotation) {
          lst.push('<span style="font-size:.7em;color:#858585">Annotation</span> ' + escapeHtml(item.Annotation));
        } else {
          lst.push("no_annotation");
        }
        thislabel = lst.join(" ");
      }
      const box = tk.tktip.d.append("div").attr("class", "sja_menuoption").style("margin", "5px").html(thislabel).on("click", () => {
        if (blown) {
          blown = false;
          box.html(thislabel);
        } else {
          blown = true;
          box.text("");
          const lst = [];
          for (const h of headers) {
            const v = item[h.name];
            if (v) {
              lst.push({ k: escapeHtml(h.name), v: escapeHtml(v) });
            }
          }
          make_table_2col(box, lst);
        }
      });
    }
  });
}
function variant2imgbutton(m, buttonrow, imgholder, tk, _block) {
  let loaded = false;
  buttonrow.append("div").attr("class", "sja_menuoption").style("display", "inline-block").style("margin-right", "10px").text("Image").on("click", async () => {
    if (loaded) return;
    loaded = true;
    if ([m.chr, m.ref, m.alt].some((v) => typeof v != "string" || /[\\/]|\.\./.test(v))) {
      imgholder.append("div").style("margin", "20px").text("Image not available");
      return;
    }
    const wait = imgholder.append("div").style("margin", "20px").text("Loading...");
    try {
      const data = await dofetch("img", {
        file: [
          tk.variant2img.path,
          m.chr + "." + (m.pos + 1) + "." + m.ref + "." + m.alt + "." + tk.variant2img.ext
        ].join("/")
      });
      if (data.error) throw data.error;
      wait.remove();
      imgholder.append("img").attr("src", data.src).style("width", data.size.width + "px").style("height", data.size.height + "px");
    } catch (_e) {
      wait.text("Error loading image");
    }
  });
}
function mayshowcovmafplot(m, tk, holder) {
  if (!tk.ds.vaf2coverageplot) {
    return false;
  }
  if (!m.sampledata) {
    return false;
  }
  const nostlst = [];
  const st2lst = {};
  const categorycount = /* @__PURE__ */ new Map();
  let err = 0;
  for (const s of m.sampledata) {
    if (!s.allele2readcount) {
      err++;
      continue;
    }
    if (s.DP == void 0) {
      s.DP = 0;
      for (const k in s.allele2readcount) {
        s.DP += s.allele2readcount[k];
      }
    }
    const altv = s.allele2readcount[m.alt] || 0;
    if (altv > s.DP) {
      console.log("alt coverage > DP: " + altv + " " + s.DP);
      continue;
    }
    const ss = {
      sampleobj: {},
      mut: altv,
      total: s.DP,
      maf: s.DP == 0 ? 0 : altv / s.DP,
      genotype: s.genotype
    };
    if (s.sampleobj) {
      if (tk.ds.cohort && tk.ds.cohort.annotation && tk.ds.cohort.key4annotation) {
        const k4a = s.sampleobj[tk.ds.cohort.key4annotation];
        if (k4a) {
          const n = tk.ds.cohort.annotation[k4a];
          if (n) {
            if (tk.ds.cohort.levels) {
              for (const l of tk.ds.cohort.levels) {
                if (!n[l.k]) continue;
                ss.sampleobj[l.label || l.k] = n[l.k] + (l.full && n[l.full] ? ' <span style="font-size:.8em;color:#858585">' + n[l.full] + "</span>" : "");
              }
              ss.sampleobj[tk.ds.cohort.key4annotation] = k4a;
            } else {
              for (const k in n) {
                ss.sampleobj[k] = n[k];
              }
            }
          }
        }
      } else {
        for (const k in s.sampleobj) {
          ss.sampleobj[k] = s.sampleobj[k];
        }
      }
    }
    if (tk.ds.vaf2coverageplot.categorykey && tk.ds.vaf2coverageplot.categories) {
      const k = ss.sampleobj[tk.ds.vaf2coverageplot.categorykey];
      if (k && tk.ds.vaf2coverageplot.categories[k]) {
        ss.color = tk.ds.vaf2coverageplot.categories[k].color;
        if (!categorycount.has(k)) {
          categorycount.set(k, 0);
        }
        categorycount.set(k, categorycount.get(k) + 1);
        delete ss.sampleobj[tk.ds.vaf2coverageplot.categorykey];
        ss.sampleobj[tk.ds.vaf2coverageplot.categorylabel] = k;
      }
    }
    if (tk.ds.vaf2coverageplot.samplegroupkey) {
      if (ss.sampleobj && ss.sampleobj[tk.ds.vaf2coverageplot.samplegroupkey]) {
        const k = ss.sampleobj[tk.ds.vaf2coverageplot.samplegroupkey];
        if (!st2lst[k]) {
          st2lst[k] = [];
        }
        st2lst[k].push(ss);
      } else {
        nostlst.push(ss);
      }
    } else {
      nostlst.push(ss);
    }
  }
  if (err) {
    console.log("skipped " + err + " items");
  }
  const plotgroups = [];
  if (nostlst.length) {
    plotgroups.push({
      name: "no " + (tk.ds.vaf2coverageplot.samplegroupkey || "sampletype"),
      lst: nostlst
    });
  }
  for (const k in st2lst) {
    plotgroups.push({
      name: k,
      lst: st2lst[k]
    });
  }
  if (plotgroups.length == 0) {
    return false;
  }
  if (categorycount.size > 0) {
    const div = holder.append("div").style("margin", "20px 20px 0px 20px");
    for (const [k] of categorycount) {
      const c = tk.ds.vaf2coverageplot.categories[k];
      const row2 = div.append("div").style("margin-bottom", "3px");
      row2.append("div").style("display", "inline-block").attr("class", "sja_mcdot").style("padding", "1px 5px").style("margin-right", "5px").style("background-color", c.color).html("&nbsp;&nbsp;");
      row2.append("span").style("color", c.color).text(c.label || k);
    }
  }
  const row = holder.append("div").style("margin-bottom", "10px");
  import("./plot.vaf2cov-TPC2QDKQ.js").then((plotter) => {
    const name2sgp = {};
    for (const g of plotgroups) {
      let div = row.append("div").style("display", "inline-block").style("vertical-align", "top");
      if (plotgroups.length > 1) {
        div.style("margin-right", "30px").append("div").style("margin-top", "10px").style("padding", "3px 10px").style("background-color", "#aaa").style("color", "white").style("display", "inline-block").style("font-size", ".8em").style("font-weight", "bold").text(g.name.toUpperCase());
        div = div.append("div").style("border", "solid 1px #aaa");
      }
      const arg = {
        holder: div,
        data: g.lst,
        name: g.name,
        tip: tk.tktip,
        automax: true,
        mouseover: (d) => {
          if (!d.sampleobj) return;
          for (const groupname in name2sgp) {
            if (groupname == g.name) continue;
            name2sgp[groupname].filter((d2) => {
              return d2.sampleobj.patient == d.sampleobj.patient;
            }).each((d2) => {
              d2.crosshair1.attr("transform", "scale(2.5)");
              d2.crosshair2.attr("transform", "scale(2.5)");
            });
          }
        },
        mouseout: (d) => {
          if (!d.sampleobj) return;
          for (const groupname in name2sgp) {
            if (groupname == g.name) continue;
            name2sgp[groupname].filter((d2) => {
              return d2.sampleobj.patient == d.sampleobj.patient;
            }).each((d2) => {
              d2.crosshair1.attr("transform", "scale(1)");
              d2.crosshair2.attr("transform", "scale(1)");
            });
          }
        }
      };
      name2sgp[g.name] = plotter.default(arg);
    }
  });
  return true;
}
function make_url4variant(holder, m, items) {
  for (const item of items) {
    if (!item.makeurl) continue;
    const url = item.makeurl(m);
    if (!url) {
      continue;
    }
    if (!/^https?:\/\//i.test(url)) continue;
    holder.append("a").attr("href", url).attr("target", "_blank").attr("rel", "noopener noreferrer").text(item.makelabel ? item.makelabel(m) : item.label || "link").style("margin-right", "10px");
  }
}
function make_button4variant(holder, m, lst) {
  lst.forEach((item) => {
    if (!item.makebutton) return;
    const div = holder.append("div").style("display", "inline-block").style("margin", "0px 10px 2px 3px");
    item.makebutton(m, div.node());
  });
}
function mayshowgermline2dvaf(m, tk, holder) {
  const cfg = tk.ds.germline2dvafplot;
  if (!cfg) return false;
  const ik = cfg.individualkey;
  const individualset = /* @__PURE__ */ new Map();
  let err = 0;
  for (const s of m.sampledata) {
    if (s.DP == void 0 || !s.allele2readcount) {
      err++;
      continue;
    }
    const altv = s.allele2readcount[m.alt] || 0;
    if (altv > s.DP) {
      console.log("alt coverage > DP: " + altv + " " + s.DP);
      continue;
    }
    const individual = s.sampleobj[ik];
    if (!individual) {
      continue;
    }
    const sampletype = s.sampleobj[cfg.sampletypekey];
    if (!sampletype) {
      continue;
    }
    if (!individualset.has(individual)) {
      const obj = {
        sampletypes: {}
      };
      for (const k in s.sampleobj) {
        obj[k] = s.sampleobj[k];
      }
      individualset.set(individual, obj);
    }
    individualset.get(individual).sampletypes[sampletype] = {
      total: s.DP,
      vaf: s.DP == 0 ? 0 : altv / s.DP
    };
  }
  if (err) {
    console.log(err + " samples has no valid DP/allele2readcount");
  }
  const data = [];
  for (const [, obj] of individualset) {
    if (!obj.sampletypes[cfg.xsampletype]) {
      continue;
    }
    if (obj.sampletypes[cfg.yleftsampletype]) {
      const n = {};
      for (const k in obj) {
        n[k] = obj[k];
      }
      n.sampletypes = {};
      n.sampletypes[cfg.xsampletype] = obj.sampletypes[cfg.xsampletype];
      n.sampletypes[cfg.yleftsampletype] = obj.sampletypes[cfg.yleftsampletype];
      data.push(n);
    }
    if (cfg.yrightsampletype && obj.sampletypes[cfg.yrightsampletype]) {
      const n = {};
      for (const k in obj) {
        n[k] = obj[k];
      }
      n.sampletypes = {};
      n.sampletypes[cfg.xsampletype] = obj.sampletypes[cfg.xsampletype];
      n.sampletypes[cfg.yrightsampletype] = obj.sampletypes[cfg.yrightsampletype];
      data.push(n);
    }
  }
  if (data.length) {
    const div = holder.append("div").style("display", "inline-block");
    import("./plot.2dvaf-QOPFOJAT.js").then((p) => {
      p.default(data, cfg, div);
    });
    return true;
  }
  return false;
}
function mayshowgenotype2boxplot(m, tk, holder) {
  const cfg = tk.ds.genotype2boxplot;
  if (!cfg) return false;
  if (cfg.boxplotvaluekey) {
    const v = m.info[cfg.boxplotvaluekey];
    if (!v) return false;
    const tmp = v.split("|");
    const plots = [];
    for (const s of tmp) {
      const x = s.split("/");
      const p1 = Number.parseFloat(x[1]);
      const p2 = Number.parseFloat(x[2]);
      const p3 = Number.parseFloat(x[3]);
      const p4 = Number.parseFloat(x[4]);
      const p5 = Number.parseFloat(x[5]);
      if (Number.isNaN(p1) || Number.isNaN(p2) || Number.isNaN(p3) || Number.isNaN(p4) || Number.isNaN(p5)) {
        continue;
      }
      plots.push({
        label: x[0],
        color: "#4F8F38",
        minvalue: p1,
        maxvalue: p5,
        percentile: {
          p05: p1,
          p25: p2,
          p50: p3,
          p75: p4,
          p95: p5
        }
      });
    }
    const div2 = holder.append("div").style("display", "inline-block");
    import("./plot.boxplot-UCD3RNBW.js").then((p) => {
      const err = p.default({
        holder: div2,
        axislabel: cfg.axislabel,
        list: plots
      });
      if (err) {
        sayerror(div2, "Boxplot: " + err);
      }
    });
    return true;
  }
  if (!tk.ds.cohort || !tk.ds.cohort.annotation || !tk.ds.cohort.key4annotation) {
    console.log("genotype2boxplot but ds.cohort is incomplete");
    return false;
  }
  const gt2samples = /* @__PURE__ */ new Map();
  m.sampledata.forEach((s) => {
    if (!s.genotype) return;
    const k4a = s.sampleobj[tk.ds.cohort.key4annotation];
    if (!k4a) return;
    const n = tk.ds.cohort.annotation[k4a];
    if (!n) return;
    const value = n[cfg.sampleannotationkey];
    if (!Number.isFinite(value)) return;
    if (!gt2samples.has(s.genotype)) {
      gt2samples.set(s.genotype, []);
    }
    gt2samples.get(s.genotype).push({
      value,
      key: k4a
    });
  });
  if (gt2samples.size == 0) {
    return false;
  }
  const groups = [];
  for (const [genotype, samples] of gt2samples) {
    groups.push({
      label: genotype,
      color: "#4F8F38",
      samples
    });
  }
  const div = holder.append("div").style("display", "inline-block");
  import("./plot.boxplot-UCD3RNBW.js").then((p) => {
    const err = p.default({
      holder: div,
      axislabel: cfg.axislabel,
      list: groups
    });
    if (err) {
      sayerror(div, "Boxplot: " + err);
    }
  });
  return true;
}
function singleSample2table(m, tk, holder) {
  const s = m.sampledata[0];
  const lst = [];
  if (s.genotype) {
    lst.push({ k: "genotype", v: s.genotype });
  }
  if (s.DP != void 0) {
    lst.push({ k: "total reads", v: s.DP });
  }
  if (s.allele2readcount && s.allele2readcount[m.alt] != void 0) {
    lst.push({ k: "alt reads", v: s.allele2readcount[m.alt] });
  } else {
    may_addformat_singlesample(lst, m, tk);
  }
  if (s.sampleobj) {
    if (tk.ds.cohort && tk.ds.cohort.annotation && tk.ds.cohort.key4annotation) {
      const k4a = s.sampleobj[tk.ds.cohort.key4annotation];
      if (k4a) {
        lst.push({ k: escapeHtml(tk.ds.cohort.key4annotation), v: escapeHtml(k4a) });
        const na = tk.ds.cohort.annotation[k4a];
        if (na) {
          if (tk.ds.cohort.levels) {
            for (const l of tk.ds.cohort.levels) {
              if (!na[l.k]) continue;
              lst.push({
                k: escapeHtml(l.label || l.k),
                v: escapeHtml(na[l.k]) + (l.full && na[l.full] ? ' <span style="font-size:.8em;color:#858585">' + escapeHtml(na[l.full]) + "</span>" : "")
              });
            }
          } else {
            for (const k in na) {
              if (k == "color") continue;
              lst.push({ k: escapeHtml(k), v: escapeHtml(na[k]) });
            }
          }
        }
      }
    } else if (s.sampleobj.name) {
      lst.push({ k: "name", v: escapeHtml(s.sampleobj.name) });
    }
  }
  make_table_2col(holder, lst);
}
function may_addformat_singlesample(lst, m, tk) {
  let vcfobj;
  if (m.vcfid && tk.ds && tk.ds.id2vcf) vcfobj = tk.ds.id2vcf[m.vcfid];
  if (!vcfobj) return;
  if (!vcfobj.format) return;
  const s = m.sampledata[0];
  for (const formatfield in vcfobj.format) {
    const formatdesc = vcfobj.format[formatfield];
    if (!(formatfield in s)) continue;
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
      for (const ale in s[formatfield]) {
        if (ale == m.ref) continue;
        alleles.push(ale);
        altvalue = s[formatfield][ale];
        values.push(altvalue);
      }
      const refvalue = s[formatfield][m.ref];
      if (refvalue != void 0) {
        alleles.push(m.ref);
        values.push(refvalue);
      }
      let barsvg;
      if (refvalue + altvalue > 0) {
        barsvg = fillbar(null, { f: altvalue / (altvalue + refvalue) });
      }
      lst.push({
        k: escapeHtml(formatfield),
        v: (barsvg ? barsvg + " " : "") + '<span style="font-size:.8em;opacity:.5">' + alleles.map((a) => escapeValue(a)).join(" / ") + "</span> " + values.map((v) => escapeValue(v)).join(" / ") + (formatdesc.Description ? ' <span style="font-size:.7em;opacity:.5">' + escapeValue(formatdesc.Description) + "</span>" : "")
      });
    } else {
      lst.push({
        k: escapeHtml(formatfield),
        v: escapeValue(s[formatfield])
      });
    }
  }
}
function handle_samplecart(mlst, holder, tk, block) {
  if (!block.samplecart || !tk.ds || !tk.ds.sampleselectable) return;
  const sampleset = /* @__PURE__ */ new Set();
  for (const m of mlst) {
    if (m.sample) {
      sampleset.add(m.sample);
    }
  }
  if (sampleset.size == 0) {
    return;
  }
  const nameset = /* @__PURE__ */ new Set();
  for (const m of mlst) {
    const classlab = mclass[m.class].label;
    let thisnote;
    if (m.dt == dtfusionrna || m.dt == dtsv) {
      if (m.mname) {
        if (m.useNterm) {
          thisnote = (block.usegm ? block.usegm.name + "-" : "") + m.mname + " " + classlab;
        } else {
          thisnote = m.mname + (block.usegm ? "-" + block.usegm.name : "") + " " + classlab;
        }
      } else {
        thisnote = (block.usegm ? block.usegm.name : "") + " " + classlab;
      }
    } else {
      thisnote = (m.mname ? m.mname + " " : "") + classlab + (block.usegm ? " in " + block.usegm.name : "");
    }
    nameset.add(thisnote);
  }
  block.samplecart.setBtns({
    samplelst: [...sampleset],
    id: nameset.size ? [...nameset][0] : block.usegm ? block.usegm.name : "",
    basket: "Gene Mutation",
    container: holder.append("div").style("margin-left", "10px").append("div")
  });
}

// src/block.ds.vcf.js
function loadvcftk(block, tk) {
  block.tkcloakoff(tk, { error: "This legacy VCF track type is no longer supported, please use an mds3 track instead" });
}
function data2tk(data, tk, block) {
  const vcfconfig = tk.ds.id2vcf[data.vcfid];
  if (!vcfconfig) {
    block.error("vcf not found by id: " + data.vcfid);
    return;
  }
  if (!data.lines) {
    block.error("no vcf lines from vcf file " + data.vcfid);
    return;
  }
  const errors = [];
  for (const line of data.lines) {
    const [errmsg, mlst, altinvalid] = vcfparseline(line, vcfconfig);
    if (errmsg) {
      errors.push(errmsg);
    }
    if (!mlst) {
      continue;
    }
    for (const m of mlst) {
      if (m.alt == "NON_REF") {
        continue;
      }
      if (tk.ds.discardsymbolicallele && m.issymbolicallele) {
        continue;
      }
      if (block.usegm) {
        const t = genomic2gm(m.pos, block.usegm);
        m.rnapos = t.rnapos;
        m.aapos = t.aapos;
      }
      m.vcfid = data.vcfid;
      vcfcopymclass(m, block);
      tk.mlst.push(m);
    }
  }
  if (!tk.dstk_novcferror && errors.length) {
    block.error(
      errors[0] + (errors.length == 1 ? "" : " and " + (errors.length - 1) + " more errors with the VCF track")
    );
  }
}

// src/block.ds.sun1.js
function block_ds_sun1_default(tk, block, arg) {
  if (!arg.cohort) {
    console.error("arg.cohort missing");
    return;
  }
  if (!arg.cohort.levels) {
    console.error("arg.cohort.levels missing");
    return;
  }
  if (!arg.cohort.key2color && !arg.cohort.suncolor) {
    arg.cohort.suncolor = ordinal(category10_default);
  }
  let itemlst;
  if (!arg.cohort.annotation) {
    itemlst = arg.mlst;
  } else {
    if (!arg.cohort.key4annotation) {
      console.error("arg.cohort.key4annotation missing");
      return;
    }
    itemlst = [];
    if (arg.mlst[0].sampledata) {
      for (const m of arg.mlst) {
        if (!m.sampledata) {
          continue;
        }
        for (const s of m.sampledata) {
          const k4a = s.sampleobj[arg.cohort.key4annotation];
          if (!k4a) {
            continue;
          }
          const sanno = arg.cohort.annotation[k4a];
          if (!sanno) {
            continue;
          }
          const s2 = {
            k4a
          };
          for (const l of arg.cohort.levels) {
            s2[l.k] = sanno[l.k];
            if (l.full) {
              s2[l.full] = sanno[l.full];
            }
          }
          itemlst.push(s2);
        }
      }
    } else {
      for (const m of arg.mlst) {
        const k4a = m[arg.cohort.key4annotation];
        if (!k4a) {
          continue;
        }
        const sanno = arg.cohort.annotation[k4a];
        if (!sanno) {
          continue;
        }
        const s2 = {
          k4a
        };
        for (const l of arg.cohort.levels) {
          s2[l.k] = sanno[l.k];
          if (l.full) {
            s2[l.full] = sanno[l.full];
          }
        }
        itemlst.push(s2);
      }
    }
    if (itemlst.length == 0) {
      if (arg.m2detail) {
        itemtable({
          mlst: [arg.m2detail],
          pane: true,
          x: arg.cx,
          y: arg.cy,
          tk,
          block
        });
      } else {
        itemtable({
          mlst: arg.mlst,
          pane: true,
          x: arg.cx,
          y: arg.cy,
          tk,
          block
        });
      }
      return;
    }
  }
  let cx = arg.cx, cy = arg.cy, dur1 = 500, dur2 = 250;
  const g = tk.glider.append("g").attr("transform", "translate(" + cx + "," + cy + ")");
  const pica = tk.pica;
  const eye = g.append("g");
  const ring = g.append("g");
  const sun = {
    g,
    eye,
    ring,
    pica,
    busy: false
  };
  let radius = Math.log(itemlst.length) * 24;
  if (radius > tk.height * 0.42) {
    radius = tk.height * 0.42;
  } else if (radius < tk.height * 0.2) {
    radius = tk.height * 0.2;
  }
  let newcx = cx, newcy = cy;
  if (cx - radius < 0) {
    newcx = radius;
  } else if (cx + radius > block.width) {
    newcx = block.width - radius;
  }
  if (cy - radius < 0) {
    newcy = radius;
  } else if (cy + radius > tk.height) {
    newcy = tk.height - radius;
  }
  if (newcx != cx || newcy != cy) {
    g.transition().delay(dur1 + dur2).attr("transform", "translate(" + newcx + "," + newcy + ")");
    cx = newcx;
    cy = newcy;
  }
  const dat = stratinput(itemlst, arg.cohort.levels);
  const root = stratify_default()(dat);
  root.sum((i) => i.value);
  root.sort((a, b) => b.value - a.value);
  partition_default().size([1, Math.pow(radius, 2)])(root);
  eye.append("circle").attr("r", radius).attr("fill", "white").attr("fill-opacity", 0);
  let emptyspace;
  const arcfunc = arc_default().startAngle((d) => Math.PI * 2 * d.x0).endAngle((d) => Math.PI * 2 * d.x1).innerRadius((d) => {
    if (!d.parent) {
      emptyspace = Math.sqrt(d.y1) - radius / 15;
      return emptyspace;
    }
    return Math.sqrt(d.y0);
  }).outerRadius((d) => {
    d.outradius = Math.sqrt(d.y1);
    return d.outradius;
  });
  ring.selectAll().data(root.descendants()).enter().append("path").attr("d", arcfunc).attr("stroke", "white").attr("fill", (d) => {
    if (!d.parent) {
      return "white";
    }
    let key;
    if (d.children) {
      key = d.id;
    } else {
      if (!d.parent.parent) {
        key = d.id;
      } else {
        key = d.parent.id;
      }
    }
    let c;
    if (arg.cohort.key2color) {
      c = arg.cohort.key2color[key];
      if (!c) {
        console.log(key);
        c = "#858585";
      }
    } else {
      c = arg.cohort.suncolor(key);
    }
    d._color = c;
    return c;
  }).on("mouseover", (event, d) => {
    if (!d.parent) return;
    if (sun.busy) return;
    event.target.setAttribute("fill", rgb(d._color).darker(0.5).toString());
    slicemouseover(d, pica, arg, cx, cy, tk, block);
  }).on("mouseout", (event, d) => {
    pica.g.selectAll("*").remove();
    if (!d.parent) return;
    event.target.setAttribute("fill", d._color);
  }).on("click", (event, d) => {
    if (arg.noclickring) {
      return;
    }
    if (!d.parent) {
      return;
    }
    if (arg.cohort.annotation) {
      if (d.data.lst.length == 1) {
        showsinglesample(d.data.lst[0].k4a, arg.cohort.annotation[d.data.lst[0].k4a], event.clientX, event.clientY);
        return;
      }
      showmanysample(d.data.lst, arg.cohort, event.clientX, event.clientY);
      return;
    }
    itemtable({
      mlst: d.data.lst,
      x: event.clientX,
      y: event.clientY,
      tk,
      block,
      pane: true
    });
  });
  const eyeheight = emptyspace * 2;
  ring.attr("transform", "scale(.3,.3)").attr("fill-opacity", 0).transition().duration(dur1).attr("transform", "scale(1,1)").attr("fill-opacity", 1).on("end", () => {
    eye.shutter = eye.append("rect").attr("x", -emptyspace).attr("y", -emptyspace).attr("width", emptyspace * 2).attr("height", 0).attr("fill", "#ededed").on("click", () => remove(sun));
    eye.shutter.transition().duration(dur2).attr("height", emptyspace * 2).on("end", () => {
      eye.fore = eye.append("g");
      const fontsize1 = Math.min(eyeheight / (arg.label.length * textlensf), emptyspace * 0.6);
      eye.fore.append("text").text(arg.label).attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("fill", "#858585").attr("font-weight", "bold").attr("font-family", "Arial").attr("font-size", fontsize1);
      const fontsize = Math.min(
        18,
        Math.min(
          emptyspace * 0.7 / (itemlst.length.toString().length * textlensf),
          (emptyspace - fontsize1 / 2) * 0.7
        )
      );
      eye.fore.append("text").text(itemlst.length).attr("text-anchor", "middle").attr("fill", "#858585").attr("y", -fontsize1 / 2 - 2).attr("font-family", "Arial").attr("font-size", fontsize);
      eye.append("rect").attr("x", -emptyspace).attr("y", -emptyspace).attr("width", emptyspace * 2).attr("height", emptyspace * 2).attr("fill", "black").attr("fill-opacity", 0).on("click", () => {
        if (sun.busy) return;
        remove(sun);
      }).on("mousedown", (event) => {
        event.preventDefault();
        event.stopPropagation();
        let cx0 = cx, cy0 = cy, mx = event.clientX, my = event.clientY, body = select_default(document.body);
        body.on("mousemove", (event2) => {
          sun.busy = true;
          cx = cx0 + event2.clientX - mx;
          cy = cy0 + event2.clientY - my;
          g.attr("transform", "translate(" + cx + "," + cy + ")");
        }).on("mouseup", () => {
          setTimeout(() => sun.busy = false, 10);
          body.on("mousemove", null).on("mouseup", null);
        });
      });
      sun.listbutt = eye.append("g").attr("transform", "translate(0," + fontsize1 / 2 + ")");
      const listbutt_bg = sun.listbutt.append("rect").attr("x", -eyeheight / 2).attr("width", eyeheight).attr("height", emptyspace - fontsize1 / 2).attr("fill", "#d9d9d9");
      const listbutt_text = sun.listbutt.append("text").text(arg.m2detail ? "Show" : "List").attr("y", (emptyspace - fontsize1 / 2) / 2).attr("dominant-baseline", "central").attr("text-anchor", "middle").attr("font-family", "Arial").attr("fill", "#858585").attr("font-size", Math.min(18, fontsize));
      sun.listbutt.append("rect").attr("x", -eyeheight / 2).attr("width", eyeheight).attr("height", emptyspace - fontsize1 / 2).attr("fill-opacity", 0).on("mouseover", () => {
        listbutt_bg.attr("fill", "#bababa");
        listbutt_text.attr("fill", "white");
      }).on("mouseout", () => {
        listbutt_bg.attr("fill", "#d9d9d9");
        listbutt_text.attr("fill", "#858585");
      }).on("click", (event) => {
        if (arg.m2detail) {
          remove(sun);
          itemtable({
            mlst: [arg.m2detail],
            pane: true,
            x: event.clientX - radius,
            y: event.clientY - radius * 2,
            tk,
            block
          });
          return;
        }
        const p = event.target.getBoundingClientRect();
        remove(sun);
        setTimeout(
          () => itemtable({
            mlst: arg.mlst,
            x: p.left,
            y: p.top,
            tk,
            block,
            pane: true
          }),
          500
        );
      });
    });
  });
}
function remove(sun) {
  sun.busy = true;
  if (sun.eye.fore) {
    sun.eye.fore.remove();
  }
  if (sun.listbutt) {
    sun.listbutt.remove();
  }
  if (sun.eye.shutter) {
    sun.eye.shutter.transition().attr("height", 0).on("end", () => {
      sun.ring.transition().attr("transform", "scale(.5,.5)").attr("fill-opacity", 0).on("end", () => {
        sun.g.remove();
        sun.pica.g.selectAll("*").remove();
      });
    });
  } else {
    sun.ring.transition().attr("transform", "scale(.5,.5)").attr("fill-opacity", 0).on("end", () => {
      sun.g.remove();
      sun.pica.g.selectAll("*").remove();
    });
  }
  sun.pica.g.selectAll("*").remove();
}
function slicemouseover(d, pica, arg, cx, cy, tk, block) {
  const cht = arg.cohort;
  const fontsize = 13;
  const barheight = 10;
  const ypad = 1;
  let toangle = (d.x0 + d.x1) / 2;
  if (toangle >= 0.375 && toangle <= 0.625) {
    const yoff = tk.yoff + cy + d.outradius;
    const alltkh = Number.parseFloat(block.svg.attr("height"));
    const picaheight = fontsize + ypad + fontsize + (cht && cht.root ? ypad + barheight + 5 : 0);
    if (yoff >= alltkh - 30) {
      if (toangle <= 0.5) {
        toangle = Math.max(0.25, d.x0);
      } else {
        toangle = Math.min(0.75, d.x1);
      }
    }
  }
  pica.g.selectAll("*").remove();
  const x = cx + (d.outradius + 5) * Math.sin(Math.PI * 2 * toangle);
  const y = cy - (d.outradius + 5) * Math.cos(Math.PI * 2 * toangle);
  pica.g.attr("transform", "translate(" + x + "," + y + ")");
  const barwidth = 60;
  let bar = null, cohortsize = 0;
  if (cht && cht.root) {
    bar = pica.g.append("g");
    bar.append("rect").attr("width", barwidth + 4).attr("height", barheight + 4).attr("fill", "white").attr("shape-rendering", "crispEdges");
    bar.append("rect").attr("x", 2).attr("y", 2).attr("width", barwidth).attr("height", barheight).attr("fill", cht.fbarbg || "#ededed").attr("shape-rendering", "crispEdges");
    cht.root.each((i) => {
      if (i.id == d.id) {
        cohortsize = i.value;
      }
    });
    if (cohortsize > 0) {
      bar.append("rect").attr("x", 2).attr("y", 2).attr("width", barwidth * d.value / cohortsize).attr("height", barheight).attr("fill", cht.fbarfg || "#858585").attr("shape-rendering", "crispEdges");
    }
  }
  const text0 = pica.g.append("text").attr("stroke", "white").attr("stroke-width", 3).attr("font-size", fontsize).attr("font-family", "Arial");
  const text = pica.g.append("text").attr("fill", "black").attr("fill-opacity", 1).attr("font-size", fontsize).attr("font-family", "Arial");
  const textt = d.data.name + ", " + d.value + " sample" + (d.value > 1 ? "s" : "");
  text0.text(d.data.name);
  text.text(d.data.name);
  const text20 = pica.g.append("text").attr("stroke", "white").attr("stroke-width", 3).attr("font-size", fontsize).attr("font-family", "Arial");
  const text2 = pica.g.append("text").attr("fill", "black").attr("fill-opacity", 1).attr("font-size", fontsize).attr("font-family", "Arial");
  const tt = d.value + " sample" + (d.value > 1 ? "s" : "") + (bar ? " (" + cohortsize + " total)" : "");
  text20.text(tt);
  text2.text(tt);
  const textwidth = Math.max(text.node().getBBox().width, text2.node().getBBox().width);
  if (toangle < 0.25) {
    text20.attr("y", bar ? -3 - barheight - ypad : 0);
    text2.attr("y", bar ? -3 - barheight - ypad : 0);
    text0.attr("y", (bar ? -3 - barheight - ypad : 0) - fontsize - ypad);
    text.attr("y", (bar ? -3 - barheight - ypad : 0) - fontsize - ypad);
    if (bar) {
      bar.attr("transform", "translate(0,-" + barheight + ")");
    }
  } else if (toangle < 0.5) {
    text0.attr("dominant-baseline", "hanging").attr("y", 0);
    text.attr("dominant-baseline", "hanging").attr("y", 0);
    text20.attr("dominant-baseline", "hanging").attr("y", ypad + fontsize);
    text2.attr("dominant-baseline", "hanging").attr("y", ypad + fontsize);
    if (bar) {
      bar.attr("transform", "translate(0," + (fontsize + ypad) * 2 + ")");
    }
  } else if (toangle < 0.75) {
    text0.attr("dominant-baseline", "hanging").attr("text-anchor", "end").attr("y", 0);
    text.attr("dominant-baseline", "hanging").attr("text-anchor", "end").attr("y", 0);
    text20.attr("dominant-baseline", "hanging").attr("text-anchor", "end").attr("y", ypad + fontsize);
    text2.attr("dominant-baseline", "hanging").attr("text-anchor", "end").attr("y", ypad + fontsize);
    if (bar) {
      bar.attr("transform", "translate(-" + barwidth + "," + (fontsize + ypad) * 2 + ")");
    }
  } else {
    text20.attr("text-anchor", "end").attr("y", bar ? -3 - barheight - ypad : 0);
    text2.attr("text-anchor", "end").attr("y", bar ? -3 - barheight - ypad : 0);
    text0.attr("text-anchor", "end").attr("y", (bar ? -3 - barheight - ypad : 0) - fontsize - ypad);
    text.attr("text-anchor", "end").attr("y", (bar ? -3 - barheight - ypad : 0) - fontsize - ypad);
    if (bar) {
      bar.attr("transform", "translate(-" + barwidth + ",-" + barheight + ")");
    }
  }
}
function showsinglesample(samplename, anno, x, y) {
  const lst = [];
  for (const k in anno) {
    lst.push({ k, v: anno[k] });
  }
  const pane = newpane({ x, y });
  pane.header.text(samplename);
  make_table_2col(pane.body, lst);
}
function showmanysample(samples, cohort, x, y) {
  const attrset = /* @__PURE__ */ new Set();
  for (const s of samples) {
    const a = cohort.annotation[s.k4a];
    for (const k in a) {
      attrset.add(k);
    }
  }
  const pane = newpane({ x, y });
  pane.header.text(samples.length + " " + cohort.key4annotation + "s");
  const table = pane.body.append("table");
  const headers = [...attrset];
  {
    const tr = table.append("tr");
    for (const h of headers) {
      tr.append("td").text(h).style("color", "#858585").style("font-size", ".7em");
    }
  }
  for (const s of samples) {
    const tr = table.append("tr").attr("class", "sja_tr");
    const anno = cohort.annotation[s.k4a];
    for (const h of headers) {
      tr.append("td").text(anno[h] == void 0 ? "" : anno[h]);
    }
  }
}

// src/block.sunburst.js
async function block_sunburst_default(occurrence, mlst, cx, cy, tk, block) {
  if (tk.ds) {
    if (tk.ds.cohort) {
      let showsunburst = false;
      if (tk.ds.cohort.annotation) {
        if (tk.ds.cohort.variantsunburst) {
          showsunburst = true;
        }
      } else {
        showsunburst = true;
      }
      if (showsunburst) {
        block_ds_sun1_default(tk, block, {
          cx,
          cy,
          mlst,
          label: mlst[0].mname,
          cohort: tk.ds.cohort
        });
        return true;
      }
    }
  }
  return false;
}

// src/block.ds.numericmode.js
var clustercrowdlimit = 7;
var mnamegetter = (s) => {
  if (!s) return "";
  if (s.length > 25) {
    return s.substr(0, 20) + "...";
  }
  return s;
};
function rendernumerictk(tk, block, originhidden) {
  const nm = tk.numericmode;
  if (!nm.axisheight) {
    nm.axisheight = 100;
  }
  tk.glider.selectAll("*").remove();
  delete tk.skewer;
  const usemlst = mlst_pretreat(tk, block, originhidden);
  const x2mlst = /* @__PURE__ */ new Map();
  for (const m of usemlst) {
    if (m.__x == void 0) {
      continue;
    }
    if (!x2mlst.has(m.__x)) {
      x2mlst.set(m.__x, []);
    }
    x2mlst.get(m.__x).push(m);
  }
  const datagroup = [];
  const topxbins = [];
  if (block.exonsf >= minbpwidth) {
    for (const [x, mlst] of x2mlst) {
      datagroup.push({
        chr: mlst[0].chr,
        pos: mlst[0].pos,
        mlst,
        x
      });
    }
  } else {
    if (block.usegm && block.usegm.coding && block.gmmode != gmmode2.genomic) {
      const aa2mlst = /* @__PURE__ */ new Map();
      for (const [x, mlst] of x2mlst) {
        if (mlst[0].chr != block.usegm.chr) {
          continue;
        }
        let aapos = void 0;
        for (const m of mlst) {
          if (Number.isFinite(m.aapos)) aapos = m.aapos;
        }
        if (aapos == void 0) {
          aapos = genomic2gm(mlst[0].pos, block.usegm).aapos;
        }
        if (aapos == void 0) {
          console.error("data item cannot map to aaposition");
          console.log(mlst[0]);
          continue;
        }
        x2mlst.delete(x);
        if (!aa2mlst.has(aapos)) {
          aa2mlst.set(aapos, []);
        }
        let notmet = true;
        for (const lst of aa2mlst.get(aapos)) {
          if (Math.abs(lst[0].__x - mlst[0].__x) <= block.exonsf * 3) {
            for (const m of mlst) {
              lst.push(m);
            }
            notmet = false;
            break;
          }
        }
        if (notmet) {
          aa2mlst.get(aapos).push(mlst);
        }
      }
      const utr5len = block.usegm.utr5 ? block.usegm.utr5.reduce((i, j) => i + j[1] - j[0], 0) : 0;
      for (const llst of aa2mlst.values()) {
        for (const mlst of llst) {
          let m = null;
          for (const m2 of mlst) {
            if (Number.isFinite(m2.rnapos)) m = m2;
          }
          if (m == null) {
            console.log("trying to map mlst to codon, but no rnapos found");
            for (const m2 of mlst) {
              console.log(m2);
            }
            continue;
          }
          datagroup.push({
            chr: mlst[0].chr,
            pos: m.pos,
            mlst,
            x: mlst[0].__x
          });
        }
      }
    }
    const pxbin = [];
    const binpx = 2;
    for (const [x, mlst] of x2mlst) {
      const i = Math.floor(x / binpx);
      if (!pxbin[i]) {
        pxbin[i] = [];
      }
      pxbin[i] = [...pxbin[i], ...mlst];
    }
    for (const mlst of pxbin) {
      if (!mlst) continue;
      const xsum = mlst.reduce((i, j) => i + j.__x, 0);
      datagroup.push({
        isbin: true,
        chr: mlst[0].chr,
        pos: mlst[0].pos,
        mlst,
        x: xsum / mlst.length
      });
    }
  }
  datagroup.sort((a, b) => a.x - b.x);
  if (tk.data && block.pannedpx != void 0 && (!block.usegm || block.gmmode == gmmode2.genomic)) {
    const pastmode = {};
    for (const g of tk.data) {
      pastmode[g.chr + "." + g.pos] = {
        xoffset: g.xoffset
      };
    }
    for (const g of datagroup) {
      const k = g.chr + "." + g.pos;
      if (pastmode[k]) {
        g.xoffset = pastmode[k].xoffset;
      }
    }
  }
  tk.data = datagroup;
  numeric_make(tk, block);
  tk.height_main = tk.toppad + nm.toplabelheight + //+disclabelspacing
  nm.maxradius + nm.axisheight + nm.maxradius + tk.stem1 + tk.stem2 + tk.stem3 + nm.bottomlabelheight + tk.bottompad;
  if (!tk.data || tk.data.length == 0) {
    done_tknodata(tk, block);
    return;
  }
}
function color4disc(m, tk) {
  if (tk.vcfinfofilter && tk.vcfinfofilter.setidx4mclass != void 0) {
    const mcset = tk.vcfinfofilter.lst[tk.vcfinfofilter.setidx4mclass];
    const [err, vlst] = getter_mcset_key(mcset, m);
    if (err || vlst == void 0) return "black";
    for (const v of vlst) {
      if (mcset.categories[v]) {
        return mcset.categories[v].color;
      } else {
        return "black";
      }
    }
  }
  if (mclass[m.class]) {
    return mclass[m.class].color;
  }
  return "black";
}
function numeric_make(tk, block) {
  const nm = tk.numericmode;
  const stackbars = [];
  for (const d of tk.data) {
    d.x0 = d.x;
    if (d.xoffset != void 0) {
      d.x = d.x0 + d.xoffset;
    }
    continue;
    for (const g of d.groups) {
      g.aa = d;
      let rnaspan = null;
      if (g.dt == dtitd) {
        rnaspan = g.mlst[0].rnaduplength;
        for (const m of g.mlst) {
          rnaspan = Math.max(rnaspan, m.rnaduplength);
        }
      } else if (g.dt == dtdel) {
        rnaspan = g.mlst[0].rnadellength;
        for (const m of g.mlst) {
          rnaspan = Math.max(rnaspan, m.rnadellength);
        }
      } else {
        continue;
      }
      if (!Number.isFinite(rnaspan) || rnaspan < 0) {
        console.log("no rnaspan for stack bar from itd/del");
        console.log(g.mlst);
        continue;
      }
      let pxspan = null;
      if (block.usegm) {
        const rnapos = g.mlst[0].rnapos;
        const genomicpos = rna2gmcoord(rnapos + rnaspan, block.usegm);
        const hits = block.seekcoord(block.usegm.chr, genomicpos);
        if (hits.length > 0) {
          pxspan = hits[0].x - d.x;
        } else {
          console.log(genomicpos + " no hit on rglst");
        }
      }
      if (!Number.isFinite(pxspan)) {
        console.log("no pxspan for stack bar from itd/del");
        console.log(g.mlst);
        continue;
      }
      g.stackbar = {
        aa: d.mlst[0].aapos,
        pxspan,
        height: 4,
        // fixed bar height
        grp: g
      };
      d.hasstackbar = true;
      stackbars.push(g.stackbar);
    }
  }
  let stackbarmaxheight = 0;
  if (stackbars.length > 0) {
    let ypad = 1;
    for (let i = 0; i < stackbars.length; i++) {
      const si = stackbars[i];
      const overlap = [];
      for (let j = 0; j < i; j++) {
        const sj = stackbars[j];
        if (Math.max(si.aa, sj.aa) < Math.min(si.pxspan + si.aa, sj.pxspan + sj.aa)) {
          overlap.push(sj);
        }
      }
      si.y = 2;
      for (const sj of overlap) {
        if (Math.max(si.y, sj.y) < Math.min(si.y + si.height, sj.y + sj.height)) {
          si.y = sj.y + sj.height + ypad;
        }
      }
      stackbarmaxheight = Math.max(stackbarmaxheight, si.y + si.height);
    }
  }
  const dotwidth = Math.max(14, block.width / 110);
  nm.dotwidth = dotwidth;
  nm.maxradius = 0;
  for (const d of tk.data) {
    for (const m of d.mlst) {
      m.radius = dotwidth / 2;
      nm.maxradius = Math.max(m.radius, nm.maxradius);
      m.rimwidth = 0;
      m.aa = d;
    }
  }
  const showstem = adjustview(tk, block);
  nm.showsamplebar = showstem && tk.ds && tk.ds.samplebynumericvalue;
  if (!nm.showsamplebar) {
    nm.showgenotypebyvalue = showstem && tk.ds && tk.ds.genotypebynumericvalue;
  }
  tk.genotype2color.legend.style("display", nm.showsamplebar || nm.showgenotypebyvalue ? "block" : "none");
  let mcset;
  let vmin = null;
  let vmax = null;
  let genotypebyvaluesamplemax = 0;
  let genotypebyvaluecircleradiusscale = null;
  if (nm.showsamplebar) {
    mcset = { name: tk.ds.samplebynumericvalue.axislabel };
    for (const d of tk.data) {
      for (const m of d.mlst) {
        if (!m.sampledata) continue;
        for (const s of m.sampledata) {
          const sn = s.sampleobj[tk.ds.cohort.key4annotation];
          if (!sn) continue;
          const a = tk.ds.cohort.annotation[sn];
          if (!a) continue;
          const v = a[tk.ds.samplebynumericvalue.attrkey];
          if (!Number.isFinite(v)) continue;
          if (vmin == null) {
            vmin = v;
            vmax = v;
          } else {
            vmin = Math.min(vmin, v);
            vmax = Math.max(vmax, v);
          }
        }
      }
    }
  } else if (nm.showgenotypebyvalue) {
    mcset = { name: tk.ds.genotypebynumericvalue.axislabel };
    for (const d of tk.data) {
      for (const m of d.mlst) {
        let v = m.info[tk.ds.genotypebynumericvalue.refref.infokey];
        if (v != void 0) {
          if (vmin == null) {
            vmin = v;
            vmax = v;
          } else {
            vmin = Math.min(vmin, v);
            vmax = Math.max(vmax, v);
          }
        }
        v = m.info[tk.ds.genotypebynumericvalue.refalt.infokey];
        if (v != void 0) {
          if (vmin == null) {
            vmin = v;
            vmax = v;
          } else {
            vmin = Math.min(vmin, v);
            vmax = Math.max(vmax, v);
          }
        }
        v = m.info[tk.ds.genotypebynumericvalue.altalt.infokey];
        if (v != void 0) {
          if (vmin == null) {
            vmin = v;
            vmax = v;
          } else {
            vmin = Math.min(vmin, v);
            vmax = Math.max(vmax, v);
          }
        }
        let num_refref = 0, num_altalt = 0, num_refalt = 0;
        if (tk.ds.genotypebynumericvalue.refref.genotypeCountInfokey) {
          let v2 = m.info[tk.ds.genotypebynumericvalue.refref.genotypeCountInfokey];
          if (Number.isFinite(v2)) {
            num_refref = v2;
          }
          v2 = m.info[tk.ds.genotypebynumericvalue.refalt.genotypeCountInfokey];
          if (Number.isFinite(v2)) {
            num_refalt = v2;
          }
          v2 = m.info[tk.ds.genotypebynumericvalue.altalt.genotypeCountInfokey];
          if (Number.isFinite(v2)) {
            num_altalt = v2;
          }
        } else {
          if (!m.sampledata) continue;
          for (const s of m.sampledata) {
            if (!s.allele2readcount) continue;
            if (s.allele2readcount[m.alt]) {
              if (s.allele2readcount[m.ref]) {
                num_refalt++;
              } else {
                num_altalt++;
              }
            } else {
              num_refref++;
            }
          }
        }
        genotypebyvaluesamplemax = Math.max(genotypebyvaluesamplemax, num_refref, num_refalt, num_altalt);
      }
    }
    const w = Math.pow(12 / 2, 2) * Math.PI;
    const mrd = w * 10;
    genotypebyvaluecircleradiusscale = linear().domain([
      1,
      genotypebyvaluesamplemax * 0.1,
      genotypebyvaluesamplemax * 0.3,
      genotypebyvaluesamplemax * 0.6,
      genotypebyvaluesamplemax * 0.8,
      genotypebyvaluesamplemax
    ]).range([w, w + (mrd - w) * 0.8, w + (mrd - w) * 0.85, w + (mrd - w) * 0.9, w + (mrd - w) * 0.95, mrd]);
  } else {
    mcset = tk.vcfinfofilter.lst[tk.vcfinfofilter.setidx4numeric];
    for (const d of tk.data) {
      for (const m of d.mlst) {
        m._v = 0;
        const [err, vlst] = getter_mcset_key(mcset, m);
        if (err) {
          console.log(err);
        } else if (vlst == void 0 || vlst.length == 0) {
        } else {
          if (!Number.isFinite(vlst[0])) {
            console.log("invalid numerical value for variant: " + vlst[0]);
          } else {
            m._v = vlst[0];
          }
        }
        if (vmin == null) {
          vmin = m._v;
          vmax = m._v;
        } else {
          vmin = Math.min(m._v, vmin);
          vmax = Math.max(m._v, vmax);
        }
      }
    }
  }
  const numscale = linear().domain([vmin, vmax]).range([0, nm.axisheight]);
  for (const d of tk.data) {
    for (const m of d.mlst) {
      m._y = numscale(m._v);
    }
  }
  if (showstem) {
    tk.stem1 = 5;
    tk.stem2 = 20;
    tk.stem3 = 10;
  } else {
    tk.stem1 = 0;
    tk.stem2 = 0;
    tk.stem3 = 0;
  }
  for (const d of tk.data) {
    for (const m of d.mlst) {
      tk.glider.append("text").text(mnamegetter(m.mname)).attr("font-family", font).attr("font-size", m.radius * 2 - 2).each(function() {
        m.labwidth = this.getBBox().width;
      }).remove();
    }
  }
  for (const d of tk.data) {
    for (const m of d.mlst) {
      delete m.labattop;
      delete m.labatbottom;
    }
  }
  if (showstem) {
    for (const d of tk.data) {
      if (d.mlst.length == 1) {
        const m = d.mlst[0];
        m.labattop = true;
      } else {
        if ((d.width - d.fixedgew) / (d.mlst.length - 1) < clustercrowdlimit) {
        } else {
          for (const m of d.mlst) {
            m.labattop = true;
          }
        }
      }
    }
  } else {
    verticallabplace(tk);
  }
  nm.toplabelheight = 0;
  nm.bottomlabelheight = 0;
  if (nm.showsamplebar || nm.showgenotypebyvalue) {
    for (const d of tk.data) {
      for (const m of d.mlst) {
        nm.toplabelheight = Math.max(nm.toplabelheight, m.labwidth);
      }
    }
  } else {
    for (const d of tk.data) {
      for (const m of d.mlst) {
        if (m.labattop) {
          nm.toplabelheight = Math.max(nm.toplabelheight, m._y + m.labwidth - nm.axisheight);
        } else if (m.labatbottom) {
          nm.bottomlabelheight = Math.max(nm.bottomlabelheight, m.labwidth - m._y);
        }
      }
    }
  }
  {
    let h = block.labelfontsize + tk.labyspace + block.labelfontsize;
    if (tk.label_stratify) {
      h += tk.label_stratify.length * (tk.labyspace + block.labelfontsize);
    }
    nm.toplabelheight = Math.max(nm.toplabelheight, h);
  }
  tk.leftaxis.attr("transform", "translate(-" + dotwidth / 2 + "," + (nm.toplabelheight + nm.maxradius) + ")").selectAll("*").remove();
  {
    const thisscale = linear().domain([vmin, vmax]).range([nm.axisheight, 0]);
    const thisaxis = axisLeft().scale(thisscale).ticks(4);
    if (mcset.numberIsInteger) {
      thisaxis.tickFormat(format("d"));
      if (vmax - vmin < 3) {
        thisaxis.ticks(vmax - vmin);
      }
    }
    axisstyle({
      axis: tk.leftaxis.call(thisaxis),
      showline: true,
      fontsize: dotwidth
    });
    if (vmin == vmax) {
      tk.leftaxis.append("text").attr("text-anchor", "end").attr("font-size", dotwidth).attr("dominant-baseline", "central").attr("x", block.tkleftlabel_xshift).attr("y", nm.axisheight).text(vmin).attr("fill", "black");
    }
    {
      let maxw = 0;
      tk.leftaxis.selectAll("text").each(function() {
        maxw = Math.max(maxw, this.getBBox().width);
      });
      const lst = mcset.name.split(" ");
      const y = (nm.axisheight - lst.length * (dotwidth + 1)) / 2;
      let maxlabelw = 0;
      lst.forEach((text, i) => {
        tk.leftaxis.append("text").attr("fill", "black").attr("font-size", dotwidth).attr("dominant-baseline", "central").attr("text-anchor", "end").attr("y", y + (dotwidth + 1) * i).attr("x", -(maxw + 15)).text(text).each(function() {
          maxlabelw = Math.max(maxlabelw, this.getBBox().width + 15 + maxw);
        });
      });
      tk.leftLabelMaxwidth = Math.max(tk.leftLabelMaxwidth, maxlabelw);
    }
  }
  const _g = tk.glider.append("g").attr("transform", "translate(0,0)");
  _g.append("line").attr("y1", nm.toplabelheight + nm.maxradius).attr("y2", nm.toplabelheight + nm.maxradius).attr("x2", block.width).attr("stroke", "#ededed").attr("shape-rendering", "crispEdges");
  _g.append("line").attr("y1", nm.toplabelheight + nm.maxradius + nm.axisheight).attr("y2", nm.toplabelheight + nm.maxradius + nm.axisheight).attr("x2", block.width).attr("stroke", "#ededed").attr("shape-rendering", "crispEdges");
  tk.skewer2 = _g.selectAll().data(tk.data).enter().append("g").attr("class", "sja_skg2").each(function(d) {
    d.g = this;
  });
  tk.skewer2.attr(
    "transform",
    (d) => "translate(" + d.x + "," + (nm.toplabelheight + disclabelspacing + nm.maxradius + nm.axisheight + nm.maxradius) + ")"
  );
  if (showstem) {
    tk.skewer2.append("path").attr("class", "sja_aa_stem").attr("d", (d) => skewer2_setstem(d, tk)).attr("stroke", (d) => color4disc(d.mlst[0], tk)).attr("fill", (d) => d.mlst.length == 1 ? "none" : "#ededed");
  }
  const discg = tk.skewer2.selectAll().data((d) => d.mlst).enter().append("g").attr("class", "sja_aa_discg").each(function(m) {
    m.g = this;
  });
  if (nm.showsamplebar) {
    discg.attr("transform", (m) => "translate(" + m.xoff + ",0)");
    for (const d of tk.data) {
      for (const m of d.mlst) {
        if (!m.sampledata) continue;
        const g = select_default(m.g);
        for (const s of m.sampledata) {
          const sn = s.sampleobj[tk.ds.cohort.key4annotation];
          if (!sn) continue;
          const a = tk.ds.cohort.annotation[sn];
          if (!a) continue;
          const v = a[tk.ds.samplebynumericvalue.attrkey];
          if (!Number.isFinite(v)) continue;
          const y = -numscale(v) - nm.maxradius;
          const hasref = s.allele2readcount[m.ref];
          const hasalt = s.allele2readcount[m.alt];
          if (hasalt) continue;
          g.append("line").attr("x1", -m.radius).attr("x2", m.radius).attr("y1", y).attr("y2", y).attr("stroke", hasref ? hasalt ? tk.genotype2color.ra : tk.genotype2color.rr : tk.genotype2color.aa).attr("shape-rendering", "crispEdges").on("mouseover", (event) => {
            const lst = [{ k: tk.ds.cohort.key4annotation, v: sn }];
            for (const k in a) {
              lst.push({ k, v: a[k] });
            }
            lst.push({ k: "genotype", v: s.genotype });
            tk.tktip.clear().show(event.clientX, event.clientY);
            make_table_2col(tk.tktip.d, lst);
            event.target.setAttribute("stroke-width", 3);
            event.target.setAttribute("x1", -m.radius - 3);
            event.target.setAttribute("x2", m.radius + 3);
          }).on("mouseout", (event) => {
            tk.tktip.hide();
            event.target.setAttribute("stroke-width", 1);
            event.target.setAttribute("x1", -m.radius);
            event.target.setAttribute("x2", m.radius);
          });
        }
        for (const s of m.sampledata) {
          const sn = s.sampleobj[tk.ds.cohort.key4annotation];
          if (!sn) continue;
          const a = tk.ds.cohort.annotation[sn];
          if (!a) continue;
          const v = a[tk.ds.samplebynumericvalue.attrkey];
          if (!Number.isFinite(v)) continue;
          const y = -numscale(v) - nm.maxradius;
          const hasref = s.allele2readcount[m.ref];
          const hasalt = s.allele2readcount[m.alt];
          if (!hasalt) continue;
          g.append("line").attr("x1", -m.radius).attr("x2", m.radius).attr("y1", y).attr("y2", y).attr("stroke", hasref ? hasalt ? tk.genotype2color.ra : tk.genotype2color.rr : tk.genotype2color.aa).attr("shape-rendering", "crispEdges").on("mouseover", (event) => {
            const lst = [{ k: tk.ds.cohort.key4annotation, v: sn }];
            for (const k in a) {
              lst.push({ k, v: a[k] });
            }
            lst.push({ k: "genotype", v: s.genotype });
            tk.tktip.clear().show(event.clientX, event.clientY);
            make_table_2col(tk.tktip.d, lst);
            event.target.setAttribute("stroke-width", 3);
            event.target.setAttribute("x1", -m.radius - 3);
            event.target.setAttribute("x2", m.radius + 3);
          }).on("mouseout", (event) => {
            tk.tktip.hide();
            event.target.setAttribute("stroke-width", 1);
            event.target.setAttribute("x1", -m.radius);
            event.target.setAttribute("x2", m.radius);
          });
        }
      }
    }
  } else if (nm.showgenotypebyvalue) {
    discg.attr("transform", (m) => "translate(" + m.xoff + ",0)");
    for (const d of tk.data) {
      for (const m of d.mlst) {
        let num_refref = 0, num_altalt = 0, num_refalt = 0;
        if (tk.ds.genotypebynumericvalue.refref.genotypeCountInfokey) {
          num_refref = m.info[tk.ds.genotypebynumericvalue.refref.genotypeCountInfokey];
          num_altalt = m.info[tk.ds.genotypebynumericvalue.altalt.genotypeCountInfokey];
          num_refalt = m.info[tk.ds.genotypebynumericvalue.refalt.genotypeCountInfokey];
        } else {
          if (!m.sampledata) continue;
          for (const s of m.sampledata) {
            if (!s.allele2readcount) continue;
            if (s.allele2readcount[m.alt]) {
              if (s.allele2readcount[m.ref]) {
                num_refalt++;
              } else {
                num_altalt++;
              }
            } else {
              num_refref++;
            }
          }
        }
        const g = select_default(m.g);
        if (num_refref) {
          const v = m.info[tk.ds.genotypebynumericvalue.refref.infokey];
          if (v != void 0) {
            const y = -numscale(v) - nm.maxradius;
            g.append("circle").attr("cy", y).attr("r", Math.sqrt(genotypebyvaluecircleradiusscale(num_refref)) / Math.PI).attr("stroke", tk.ds.genotypebynumericvalue.refref.color).attr("fill", "white").attr("fill-opacity", 0).on("mouseover", (event) => {
              tk.tktip.show(event.clientX, event.clientY).clear();
              const lst = [
                { k: "Variant", v: m.chr + ":" + (m.pos + 1) + " " + m.ref + ">" + m.alt },
                { k: "Genotype", v: "Ref/Ref" },
                { k: "#sample", v: num_refref },
                { k: tk.ds.genotypebynumericvalue.axislabel, v }
              ];
              make_table_2col(tk.tktip.d, lst);
            }).on("mouseout", () => {
              tk.tktip.hide();
            });
          }
        }
        if (num_refalt) {
          const v = m.info[tk.ds.genotypebynumericvalue.refalt.infokey];
          if (v != void 0) {
            const y = -numscale(v) - nm.maxradius;
            g.append("circle").attr("cy", y).attr("r", Math.sqrt(genotypebyvaluecircleradiusscale(num_refalt)) / Math.PI).attr("stroke", tk.ds.genotypebynumericvalue.refalt.color).attr("fill", "white").attr("fill-opacity", 0).on("mouseover", (event) => {
              tk.tktip.show(event.clientX, event.clientY).clear();
              const lst = [
                { k: "Variant", v: m.chr + ":" + (m.pos + 1) + " " + m.ref + ">" + m.alt },
                { k: "Genotype", v: "Ref/Alt" },
                { k: "#sample", v: num_refalt },
                { k: tk.ds.genotypebynumericvalue.axislabel, v }
              ];
              make_table_2col(tk.tktip.d, lst);
            }).on("mouseout", () => {
              tk.tktip.hide();
            });
          }
        }
        if (num_altalt) {
          const v = m.info[tk.ds.genotypebynumericvalue.altalt.infokey];
          if (v != void 0) {
            const y = -numscale(v) - nm.maxradius;
            g.append("circle").attr("cy", y).attr("r", Math.sqrt(genotypebyvaluecircleradiusscale(num_altalt)) / Math.PI).attr("stroke", tk.ds.genotypebynumericvalue.altalt.color).attr("fill", "white").attr("fill-opacity", 0).on("mouseover", (event) => {
              tk.tktip.show(event.clientX, event.clientY).clear();
              const lst = [
                { k: "Variant", v: m.chr + ":" + (m.pos + 1) + " " + m.ref + ">" + m.alt },
                { k: "Genotype", v: "Alt/Alt" },
                { k: "#sample", v: num_altalt },
                { k: tk.ds.genotypebynumericvalue.axislabel, v }
              ];
              make_table_2col(tk.tktip.d, lst);
            }).on("mouseout", () => {
              tk.tktip.hide();
            });
          }
        }
      }
    }
  } else {
    discg.attr("transform", (m) => {
      return "translate(" + m.xoff + "," + (m._y + nm.maxradius) * -1 + ")";
    });
    const discdot = discg.append("circle");
    discdot.filter((m) => m.dt == dtitd || m.dt == dtdel || m.dt == dtnloss || m.dt == dtcloss).attr("fill", "white").attr("stroke-width", 2).attr("stroke", (m) => color4disc(m, tk)).attr("r", (m) => m.radius - 2);
    discdot.filter((m) => m.dt == dtsnvindel || m.dt == dtsv || m.dt == dtfusionrna).attr("fill", (m) => color4disc(m, tk)).attr("stroke", "white").attr("r", (m) => m.radius - 0.5);
    discg.filter((m) => m.dt == dtfusionrna || m.dt == dtsv).append("path").attr("fill", "white").attr("stroke", "none").attr(
      "d",
      (m) => arc_default()({
        innerRadius: 0,
        outerRadius: m.radius - 2,
        startAngle: m.useNterm ? 0 : Math.PI,
        endAngle: m.useNterm ? Math.PI : Math.PI * 2
      })
    );
    discg.append("circle").attr("r", (m) => m.radius - 0.5).attr("stroke", (m) => color4disc(m, tk)).attr("class", "sja_aa_disckick").attr("fill", "white").attr("fill-opacity", 0).attr("stroke-opacity", 0).on("mousedown", (event) => {
      event.stopPropagation();
    }).on("mouseover", (event, m) => {
      m_mouseover(m, tk);
      if (tk.disc_mouseover) {
        tk.disc_mouseover(m, event.target);
      } else {
        epaint_may_hl(tk, [m], true);
      }
    }).on("mouseout", (event, m) => {
      m_mouseout(m, tk);
      if (tk.disc_mouseout) {
        tk.disc_mouseout(m);
      } else {
        epaint_may_hl(tk, [m], false);
      }
    }).on("click", (event, m) => {
      const p = event.target.getBoundingClientRect();
      m_click(m, p, tk, block);
    });
  }
  const textlabels = discg.filter((m) => m.labattop || m.labatbottom).append("text").each(function(m) {
    m.textlabel = this;
  }).text((m) => mnamegetter(m.mname)).attr("font-family", font).attr("font-size", (m) => {
    m._labfontsize = Math.max(12, m.radius * 1.2);
    return m._labfontsize;
  }).attr("fill", (m) => color4disc(m, tk)).attr(
    "x",
    (m) => nm.showsamplebar || nm.showgenotypebyvalue ? nm.axisheight + nm.maxradius + 4 : m.radius + m.rimwidth + disclabelspacing
  ).attr("y", (m) => m._labfontsize * middlealignshift).attr("class", "sja_aa_disclabel").attr("transform", (m) => "rotate(" + (m.labattop ? "-" : "") + "90)").on("mousedown", (event) => {
    event.stopPropagation();
  }).on("mouseover", (event, m) => m_mouseover(m, tk)).on("mouseout", (event, m) => m_mouseout(m, tk)).on("click", (event, m) => {
    m_click(m, { left: event.clientX, top: event.clientY }, tk, block);
  });
  if (tk.hlaachange) {
    textlabels.filter((m) => tk.hlaachange.has(m.mname)).classed("sja_pulse", true);
  }
}
function m_mouseover(m, tk) {
  if (m.textlabel) {
    select_default(m.textlabel).attr("font-size", m._labfontsize * 1.1);
  }
  const nm = tk.numericmode;
  if (nm.showsamplebar) return;
  if (nm.showgenotypebyvalue) return;
  tk.pica.g.attr(
    "transform",
    "translate(" + (m.aa.x + m.xoff) + "," + (nm.toplabelheight + nm.maxradius + nm.axisheight - m._y) + ")"
  );
  const linelen = 10;
  const boxpad = 4;
  const fontsize = m._labfontsize || 13;
  const color = color4disc(m, tk);
  let textw = 0, showlab = false;
  tk.pica.g.append("text").attr("font-size", fontsize).attr("font-family", font).text(m._v).each(function() {
    textw = this.getBBox().width;
  }).remove();
  if (!m.labattop && !m.labatbottom) {
    showlab = true;
    tk.pica.g.append("text").attr("font-size", fontsize).attr("font-family", font).text(m.mname).each(function() {
      textw = Math.max(textw, this.getBBox().width);
    }).remove();
  }
  const boxw = boxpad * 2 + textw;
  let boxx, linex1, onleft = true;
  if (boxw + linelen > m.aa.x + m.xoff) {
    onleft = false;
    linex1 = m.radius + m.rimwidth;
    boxx = linex1 + linelen;
  } else {
    linex1 = -m.radius - m.rimwidth - linelen;
    boxx = linex1 - boxw;
  }
  tk.pica.g.append("rect").attr("x", boxx - 2).attr("y", -2 - boxpad - (showlab ? fontsize : fontsize / 2)).attr("width", 4 + boxw).attr("height", 4 + boxpad * 2 + fontsize * (showlab ? 2 : 1)).attr("fill", "white");
  tk.pica.g.append("line").attr("x1", linex1).attr("x2", linex1 + linelen).attr("stroke", "white").attr("stroke-width", 3).attr("shape-rendering", "crispEdges");
  tk.pica.g.append("line").attr("x1", linex1).attr("x2", linex1 + linelen).attr("stroke", color).attr("shape-rendering", "crispEdges");
  tk.pica.g.append("rect").attr("x", boxx).attr("y", -boxpad - (showlab ? fontsize : fontsize / 2)).attr("width", boxw).attr("height", boxpad * 2 + fontsize * (showlab ? 2 : 1)).attr("fill", "none").attr("stroke", color).attr("shape-rendering", "crispEdges");
  tk.pica.g.append("text").text(m._v).attr("text-anchor", onleft ? "end" : "start").attr("font-size", fontsize).attr("font-family", font).attr("x", onleft ? linex1 - boxpad : boxx + boxpad).attr("y", showlab ? -fontsize / 2 : 0).attr("fill", color).attr("dominant-baseline", "central");
  if (showlab) {
    tk.pica.g.append("text").text(m.mname).attr("text-anchor", onleft ? "end" : "start").attr("font-size", fontsize).attr("font-family", font).attr("x", onleft ? linex1 - boxpad : boxx + boxpad).attr("y", showlab ? fontsize / 2 : 0).attr("fill", color).attr("dominant-baseline", "central");
  }
}
function m_mouseout(m, tk) {
  if (m.textlabel) {
    select_default(m.textlabel).attr("font-size", m._labfontsize);
  }
  tk.pica.g.selectAll("*").remove();
}
async function m_click(m, p, tk, block) {
  if (m.dt == dtfusionrna || m.dt == dtsv) {
    itemtable({
      mlst: [m],
      pane: true,
      x: p.left - 10,
      y: p.top - 10,
      tk,
      block,
      svgraph: true
    });
    return;
  }
  if (m.occurrence > 1) {
    if (await block_sunburst_default(
      m.occurrence,
      [m],
      m.aa.x + m.xoff,
      tk.numericmode.toplabelheight + tk.numericmode.axisheight - m._y,
      tk,
      block
    ))
      return;
  }
  itemtable({
    mlst: [m],
    pane: true,
    x: p.left - 10,
    y: p.top - 10,
    tk,
    block
  });
}
function verticallabplace(tk) {
  const mlst = [];
  for (const d of tk.data) {
    for (const m of d.mlst) {
      mlst.push({
        m,
        w: 2 * (m.radius + m.rimwidth),
        x: d.x0,
        y: m._y
      });
    }
  }
  mlst.sort((i, j) => j.y - i.y);
  for (let i = 0; i < mlst.length; i++) {
    const big = mlst[i];
    let overlapwithdisc = false;
    for (let j = 0; j < i; j++) {
      const small = mlst[j];
      if (Math.abs(big.x - small.x) < (big.w + small.w) / 2 - 2) {
        overlapwithdisc = true;
        break;
      }
    }
    if (!overlapwithdisc) {
      big.m.labattop = true;
    }
  }
  for (let i = mlst.length - 1; i >= 0; i--) {
    const big = mlst[i];
    if (big.m.labattop) continue;
    let overlapwithlabeleddisc = false;
    for (let j = mlst.length - 1; j > i; j--) {
      const small = mlst[j];
      if (small.m.labatbottom && Math.abs(small.x - big.x) < (small.w + big.w) / 2 - 2) {
        overlapwithlabeleddisc = true;
        break;
      }
    }
    if (!overlapwithlabeleddisc) {
      big.m.labatbottom = true;
    }
  }
}
function skewer2_setstem(d, tk) {
  if (d.mlst.length == 1) {
    return "M0,0v" + tk.stem1 + "l" + -d.xoffset + "," + tk.stem2 + "v" + tk.stem3;
  }
  return "M0,0v" + tk.stem1 + // vertical down
  "l" + -d.xoffset + "," + tk.stem2 + // slope 1
  "v" + tk.stem3 + // vertical down
  //+'h1' // to right 1
  "v-" + tk.stem3 + // veritical up
  "l" + (d.stemw + d.xoffset - 1) + ",-" + tk.stem2 + // slope 2
  "v-" + tk.stem1;
}
function adjustview(tk, block) {
  const nm = tk.numericmode;
  const maxclusterwidth = 100;
  let sumwidth = 0;
  for (const d of tk.data) {
    let w = 0;
    for (const m of d.mlst) {
      w += 2 * (m.radius + m.rimwidth);
    }
    if (d.mlst.length == 1) {
      d.width = w;
    } else {
      d.width = Math.min(maxclusterwidth, w);
      const m0 = d.mlst[0];
      const m1 = d.mlst[d.mlst.length - 1];
      d.fixedgew = m0.radius + m0.rimwidth + m1.radius + m1.rimwidth;
    }
    sumwidth += d.width;
  }
  let showstem = true;
  if (sumwidth <= block.width) {
    let cum = 0;
    for (const d of tk.data) {
      d.x = cum + d.mlst[0].radius + d.mlst[0].rimwidth;
      cum += d.width;
      if (d.mlst.length == 1) {
        d.stemw = 0;
      } else {
        d.stemw = d.width - d.fixedgew;
      }
    }
    horiplace1(tk.data, block.width);
    for (const d of tk.data) {
      d.xoffset = d.x - d.x0;
      if (d.mlst.length == 1) {
        d.mlst[0].xoff = 0;
        d.stemw = 0;
      } else {
        d.stemw = d.width - d.fixedgew;
        const span = d.stemw / (d.mlst.length - 1);
        for (let i = 0; i < d.mlst.length; i++) {
          d.mlst[i].xoff = span * i;
        }
      }
    }
    return true;
  } else {
    for (const d of tk.data) {
      d.x = d.x0;
      d.xoffset = 0;
      for (const m of d.mlst) {
        m.xoff = 0;
      }
    }
    return false;
  }
}
function horiplace1(items, allwidth) {
  for (let i = 0; i < items.length; i++) {
    if (items[i].x0 < 0) continue;
    if (items[i].x0 > allwidth) break;
    while (1) {
      let currsum = 0, newsum = 0;
      for (let j = i; j < items.length; j++) {
        const t = items[j];
        if (t.x0 > allwidth) {
          return;
        }
        currsum += Math.abs(t.x - t.x0 - t.stemw / 2);
        t.x++;
        newsum += Math.abs(t.x - t.x0 - t.stemw / 2);
      }
      if (items[i].x > items[i].x0 - items[i].stemw / 2) {
        for (let j = i; j < items.length; j++) {
          items[j].x--;
        }
        break;
      }
      const z = items[items.length - 1];
      if (z.x + z.width / 2 >= allwidth) {
        return;
      }
      if (newsum <= currsum) {
      } else {
        for (let j = i; j < items.length; j++) {
          if (items[j].x0 > allwidth) {
            break;
          }
          items[j].x--;
        }
        break;
      }
    }
  }
}

// src/block.ds.js
var vcfnotannotated_label = "Not annotated";
var middlealignshift = 0.3;
var disclabelspacing = 1;
var minbpwidth = 4;
var modefold = 0;
var modeshow = 1;
async function dstkload(tk, block) {
  try {
    if (!tk) throw "no tk";
    if (!tk.ds) throw "no ds";
    if (!block.gmmode || block.gmmode == gmmode2.genomic) {
      if (block.viewrangeabovelimit(tk.viewrangeupperlimit)) {
        tk.mlst = [];
        tk.viewrangeupperlimit_above = true;
        dstkrender(tk, block);
        return;
      }
    }
    delete tk.viewrangeupperlimit_above;
    if (tk.isvcf) {
      block.tkcloakon(tk);
      loadvcftk(block, tk);
      return;
    }
    if (block.ds2handle[tk.ds.label]) {
      tk.__handlesays = block.ds2handle[tk.ds.label].handlesays;
    }
    if (tk.ds.bulkdata || tk.ds.mlst) {
      return await dstkload_fromclientdata(tk, block);
    }
    await dstkload_fromdsquery(tk, block);
    mayAddSubtk_legacyDsFilter(tk, block);
    tk.ds.busy = false;
    block.tkcloakoff(tk, {});
  } catch (e) {
    if (e.stack) console.log(e.stack);
    tk.ds.busy = false;
    block.tkcloakoff(tk, { error: e.message || e });
    block.setllabel(tk);
    block.block_setheight();
  }
}
function mayAddSubtk_legacyDsFilter(tk, block) {
  if (!tk.legacyDsFilter) return;
  if (!tk.legacyDsFilter.key || !tk.legacyDsFilter.value) throw "legacyDsFilter is not {key,value}";
  const mlst = tk.mlst.filter((m) => m[tk.legacyDsFilter.key] == tk.legacyDsFilter.value);
  const _ds = {
    label: tk.ds.label + " - " + tk.legacyDsFilter.value,
    bulkdata: {},
    parentname: tk.ds.label,
    iscustom: true,
    sampleselectable: tk.ds.sampleselectable
  };
  _ds.bulkdata[block.usegm.name.toUpperCase()] = mlst;
  block.addchilddsnoload(_ds);
  const childtk = block.block_addtk_template({ type: tkt.ds, ds: _ds });
  dstkload(childtk, block);
}
async function dstkload_fromclientdata(tk, block) {
  if (block.usegm) {
    if (tk.__handlesays) {
      tk.__handlesays.style("background-color", "#ddd").style("color", "black");
    }
    let mlst = [];
    if (tk.ds.bulkdata) {
      const lst2 = tk.ds.bulkdata[block.usegm.name.toUpperCase()];
      if (lst2) {
        mlst = [...lst2];
      }
    }
    if (tk.ds.mlst) {
      for (const m of tk.ds.mlst) {
        if (m.gene.toUpperCase() == block.usegm.name.toUpperCase()) {
          mlst.push(m);
        }
      }
    }
    if (mlst.length) {
      const isoformmatch = [];
      for (const m of mlst) {
        if (m.isoform && m.isoform == block.usegm.isoform) {
          isoformmatch.push(m);
        }
      }
      if (isoformmatch.length) {
        load2tk([{ lst: isoformmatch }], block, tk);
      } else {
        throw "No data from " + tk.ds.label + " for " + block.usegm.isoform;
      }
    } else {
      throw "No data from " + tk.ds.label + " for " + block.usegm.name;
    }
  } else {
    const mlst = [];
    const chrset = /* @__PURE__ */ new Map();
    for (const r of block.rglst) {
      if (!chrset.has(r.chr)) {
        chrset.set(r.chr, []);
      }
      chrset.get(r.chr).push(r);
    }
    const allmlst = [];
    if (tk.ds.bulkdata) {
      for (const k in tk.ds.bulkdata) {
        allmlst.push(...tk.ds.bulkdata[k]);
      }
    }
    if (tk.ds.mlst) {
      allmlst.push(...tk.ds.mlst);
    }
    for (const m of allmlst) {
      switch (m.dt) {
        case dtsnvindel:
        case dtitd:
        case dtdel:
        case dtnloss:
        case dtcloss:
          if (!m.pos) {
            break;
          }
          if (!m.chr && !chrset.has(m.chr)) {
            break;
          }
          for (const r of chrset.get(m.chr)) {
            if (m.pos >= r.start && m.pos < r.stop) {
              mlst.push(m);
              break;
            }
          }
          break;
        case dtsv:
        case dtfusionrna:
          if (!m.pairlst) {
            break;
          }
          let hit = false;
          for (const pair of m.pairlst) {
            if (pair.a.chr && chrset.has(pair.a.chr)) {
              const pos = pair.a.position || pair.a.pos;
              if (pos) {
                for (const r of chrset.get(pair.a.chr)) {
                  if (pos >= r.start && pos < r.stop) {
                    hit = true;
                    break;
                  }
                }
              }
            }
            if (pair.b.chr && chrset.has(pair.b.chr)) {
              const pos = pair.b.position || pair.b.pos;
              if (pos) {
                for (const r of chrset.get(pair.b.chr)) {
                  if (pos >= r.start && pos < r.stop) {
                    hit = true;
                    break;
                  }
                }
              }
            }
          }
          if (hit) {
            mlst.push(m);
          }
          break;
      }
    }
    if (mlst.length) {
      load2tk([{ lst: mlst }], block, tk);
    }
  }
}
async function dstkload_fromdsquery(tk, block) {
  if (tk.__handlesays) tk.__handlesays.text("Loading...");
  tk.ds.busy = true;
  block.tkcloakon(tk);
  const par = {
    genome: block.genome.name,
    dsname: tk.ds.label,
    range: block.tkarg_maygm(tk)[0]
    // FIXME no support for rglst!
  };
  if (block.usegm) {
    par.genename = block.usegm.name;
    par.isoform = block.usegm.isoform;
  }
  if (tk.eplst) {
    par.noexpression = 1;
  }
  if (block.hidedatasetexpression) {
    par.noexpression = 1;
  }
  const data = await dofetch2("dsdata", { method: "POST", body: JSON.stringify(par) });
  if (tk.__handlesays) {
    tk.__handlesays.text(tk.ds.label).style("background-color", "#ddd").style("color", "black");
  }
  if (data.error) throw data.error;
  load2tk(data.data, block, tk);
}
function load2tk(datalst, block, tk) {
  if (tk.dsuninitiated) {
    for (let i = 0; i < block.tklst.length; i++) {
      if (block.tklst[i].tkid == tk.tkid) {
        block.tklst.splice(i, 1);
        break;
      }
    }
    delete tk.dsuninitiated;
    let gmtkidx = -1;
    for (let i = 0; i < block.tklst.length; i++) {
      const t = block.tklst[i];
      if (t.type == tkt.usegm && !t.hidden) {
        gmtkidx = i;
        break;
      }
    }
    let aboveprotein = true;
    if (gmtkidx == -1) {
      aboveprotein = true;
      block.tklst.push(tk);
    } else {
      let dsabove = false;
      for (let i = 0; i < gmtkidx; i++) {
        const t = block.tklst[i];
        if (!t.hidden && t.type == tkt.ds) {
          dsabove = true;
          break;
        }
      }
      if (dsabove) {
        aboveprotein = false;
        block.tklst.splice(gmtkidx + 1, 0, tk);
      } else {
        aboveprotein = true;
        if (gmtkidx == 0) {
          block.tklst.unshift(tk);
        } else {
          block.tklst.splice(gmtkidx - 1, 0, tk);
        }
      }
    }
    if (tk.aboveprotein == void 0) {
      tk.aboveprotein = aboveprotein;
    }
    tk.eplst = [];
  } else {
  }
  tk.mlst = [];
  const eploaders = [];
  for (const dat of datalst) {
    if (dat.isgeneexpression) {
      eploaders.push(dsqueryresult_geneexpression(dat, tk, block));
      continue;
    }
    if (dat.vcfid) {
      data2tk(dat, tk, block);
      continue;
    }
    if (dat.lst) {
      dsqueryresult_snvindelfusionitd(dat.lst, tk, block);
      may_print_stratifycountfromserver(dat, tk);
      continue;
    }
    block.error("unknown data/query type from " + tk.ds.label);
    return;
  }
  Promise.all(eploaders).then(() => {
    if (tk.eplst.length > 1) {
      for (let i = 1; i < tk.eplst.length; i++) {
        const ep = tk.eplst[i];
        ep.pane.pane.style("left", Number.parseInt(tk.eplst[0].pane.pane.style("left")) + 50 * i + "px");
        ep.pane.pane.style("top", Number.parseInt(tk.eplst[0].pane.pane.style("top")) + 50 * i + "px");
      }
    }
  });
  dstkrender(tk, block);
}
function dstkrender(tk, block) {
  block.tkcloakoff(tk, {});
  mlst_set_occurrence(tk);
  if (tk.vcfinfofilter && tk.vcfinfofilter.setidx4numeric != void 0) {
    if (!tk.numericmode) {
      tk.numericmode = { axisheight: tk.axisheight };
    }
  } else {
    delete tk.numericmode;
  }
  const originhidden = /* @__PURE__ */ new Set();
  for (const k in morigin) {
    if (morigin[k].hidden) {
      originhidden.add(k);
    }
  }
  vcfinfofilter_mayupdateautocategory(tk, block);
  if (tk.numericmode) {
    rendernumerictk(tk, block, originhidden);
  } else {
    renderskewertk(tk, block, originhidden);
  }
  block.setllabel(tk);
  block.block_setheight();
  block.tkchangeaffectlegend(tk);
  showlegend_vcfinfofilter(tk, block);
  showlegend_populationfrequencyfilter(tk, block);
  {
    const err = showlegend_sampleattribute(tk, block);
    if (err) console.log("showlegend_sampleattribute: " + err);
  }
}
function mlst_set_occurrence(tk) {
  if (tk.vcfinfofilter && tk.vcfinfofilter.setidx4occurrence != void 0) {
    const mcset = tk.vcfinfofilter.lst[tk.vcfinfofilter.setidx4occurrence];
    if (!mcset) throw "mcset not found by setidx4occurrence";
    for (const m of tk.mlst) {
      const [err, vlst] = getter_mcset_key(mcset, m);
      if (err || vlst == void 0) {
        m.occurrence = 1;
      } else {
        m.occurrence = vlst[0];
      }
    }
  } else {
    for (const m of tk.mlst) {
      m.occurrence = 1;
    }
  }
}
function renderskewertk(tk, block, originhidden) {
  tk.leftaxis.selectAll("*").remove();
  if (block.usegm && block.gmmode != gmmode2.genomic && block.pannedpx != void 0 && tk.skewer) {
    tkdata_update_x(tk, block);
    tk.skewer.attr("transform", (d) => "translate(" + d.x + "," + d.y + ")");
    settle_glyph(tk, block);
  } else {
    tk.glider.selectAll("*").remove();
    const usemlst = mlst_pretreat(tk, block, originhidden);
    const x2mlst = /* @__PURE__ */ new Map();
    for (const m of tk.mlst) {
      if (m.__x == void 0) {
        continue;
      }
      if (!x2mlst.has(m.__x)) {
        x2mlst.set(m.__x, []);
      }
      x2mlst.get(m.__x).push(m);
    }
    const datagroup = [];
    const topxbins = [];
    if (block.exonsf >= minbpwidth) {
      for (const [x, mlst] of x2mlst) {
        datagroup.push({
          chr: mlst[0].chr,
          pos: mlst[0].pos,
          mlst,
          x,
          groups: mlst2disc(mlst, tk)
        });
      }
    } else {
      if (block.usegm && block.usegm.coding && block.gmmode != gmmode2.genomic) {
        const aa2mlst = /* @__PURE__ */ new Map();
        for (const [x, mlst] of x2mlst) {
          if (mlst[0].chr != block.usegm.chr) {
            continue;
          }
          let aapos = void 0;
          for (const m of mlst) {
            if (Number.isFinite(m.aapos)) aapos = m.aapos;
          }
          if (aapos == void 0) {
            aapos = genomic2gm(mlst[0].pos, block.usegm).aapos;
          }
          if (aapos == void 0) {
            console.error("data item cannot map to aaposition");
            console.log(mlst[0]);
            continue;
          }
          x2mlst.delete(x);
          if (!aa2mlst.has(aapos)) {
            aa2mlst.set(aapos, []);
          }
          let notmet = true;
          for (const lst of aa2mlst.get(aapos)) {
            if (Math.abs(lst[0].__x - mlst[0].__x) <= block.exonsf * 3) {
              for (const m of mlst) {
                lst.push(m);
              }
              notmet = false;
              break;
            }
          }
          if (notmet) {
            aa2mlst.get(aapos).push(mlst);
          }
        }
        const utr5len = block.usegm.utr5 ? block.usegm.utr5.reduce((i, j) => i + j[1] - j[0], 0) : 0;
        for (const llst of aa2mlst.values()) {
          for (const mlst of llst) {
            let m = null;
            for (const m2 of mlst) {
              if (Number.isFinite(m2.rnapos)) m = m2;
            }
            if (m == null) {
              console.log("trying to map mlst to codon, but no rnapos found");
              for (const m2 of mlst) {
                console.log(m2);
              }
              continue;
            }
            datagroup.push({
              chr: mlst[0].chr,
              pos: m.pos,
              mlst,
              x: mlst[0].__x,
              groups: mlst2disc(mlst, tk)
            });
          }
        }
      }
      const pxbin = [];
      const binpx = 2;
      for (const [x, mlst] of x2mlst) {
        const i = Math.floor(x / binpx);
        if (!pxbin[i]) {
          pxbin[i] = [];
        }
        pxbin[i] = [...pxbin[i], ...mlst];
      }
      for (const mlst of pxbin) {
        if (!mlst) continue;
        const xsum = mlst.reduce((i, j) => i + j.__x, 0);
        datagroup.push({
          isbin: true,
          chr: mlst[0].chr,
          pos: mlst[0].pos,
          mlst,
          x: xsum / mlst.length,
          groups: mlst2disc(mlst, tk)
        });
      }
    }
    datagroup.sort((a, b) => a.x - b.x);
    if (tk.data && block.pannedpx != void 0 && (!block.usegm || block.gmmode == gmmode2.genomic)) {
      const pastmode = {};
      for (const g of tk.data) {
        pastmode[g.chr + "." + g.pos] = {
          mode: g.showmode,
          xoffset: g.xoffset,
          slabelrotate: g.slabelrotate
          // no effect
        };
      }
      for (const g of datagroup) {
        const k = g.chr + "." + g.pos;
        if (pastmode[k]) {
          g.showmode = pastmode[k].mode;
          g.xoffset = pastmode[k].xoffset;
          g.slabelrotate = pastmode[k].slabelrotate;
        }
      }
    }
    tk.data = datagroup;
    for (const d of tk.data) {
      d.occurrence = d.groups.reduce((i, j) => i + j.occurrence, 0);
    }
    skewer_make(tk, block);
    tk.height_main = tk.toppad + tk.maxskewerheight + tk.stem1 + tk.stem2 + tk.stem3 + tk.bottompad;
  }
  if (!tk.data || tk.data.length == 0) {
    done_tknodata(tk, block);
    return;
  }
  if (tk.hlaachange || tk.hlvariants) {
    const fold = [];
    const unfold = [];
    if (tk.hlaachange) {
      for (const d of tk.data) {
        let has = false;
        for (const g of d.groups) {
          if (tk.hlaachange.has(g.mlst[0].mname)) {
            has = true;
            tk.hlaachange.delete(g.mlst[0].mname);
            break;
          }
        }
        if (has) {
          unfold.push(d);
        } else {
          fold.push(d);
        }
      }
      if (tk.hlaachange.size) {
        if (!block.usegm) {
          block.error("cannot add items from hlaachange: not in gene-mode");
        } else {
          hlaachange_addnewtrack(tk, block);
        }
      }
      delete tk.hlaachange;
    }
    if (tk.hlvariants) {
      const hlkeys = {};
      for (const m of tk.hlvariants) {
        hlkeys[m.chr + "." + m.pos + "." + m.ref + "." + m.alt] = 1;
      }
      for (const d of tk.data) {
        let has = false;
        for (const g of d.groups) {
          if (has) {
            break;
          }
          for (const m of g.mlst) {
            if (hlkeys[m.chr + "." + m.pos + "." + m.ref + "." + m.alt]) {
              has = true;
              break;
            }
          }
        }
        if (has) {
          unfold.push(d);
        } else {
          fold.push(d);
        }
      }
    }
    fold_glyph(fold, tk);
    unfold_glyph(unfold, tk, block);
  } else {
    settle_glyph(tk, block);
  }
}
function mlst2disc(mlst, tk) {
  const k2g = /* @__PURE__ */ new Map();
  for (const m of mlst) {
    switch (m.dt) {
      case dtsnvindel:
        if (!k2g.has(m.dt)) {
          k2g.set(m.dt, /* @__PURE__ */ new Map());
        }
        if (!k2g.get(m.dt).has(m.class)) {
          k2g.get(m.dt).set(m.class, /* @__PURE__ */ new Map());
        }
        const n = m.mname || "";
        if (!k2g.get(m.dt).get(m.class).has(n)) {
          k2g.get(m.dt).get(m.class).set(n, []);
        }
        k2g.get(m.dt).get(m.class).get(n).push(m);
        break;
      case dtsv:
      case dtfusionrna:
        if (!k2g.has(m.dt)) {
          k2g.set(m.dt, /* @__PURE__ */ new Map());
        }
        if (!k2g.get(m.dt).has(m.class)) {
          k2g.get(m.dt).set(m.class, {
            use5: /* @__PURE__ */ new Map(),
            use3: /* @__PURE__ */ new Map()
          });
        }
        if (m.useNterm) {
          if (!k2g.get(m.dt).get(m.class).use5.has(m.mname)) {
            k2g.get(m.dt).get(m.class).use5.set(m.mname, []);
          }
          k2g.get(m.dt).get(m.class).use5.get(m.mname).push(m);
        } else {
          if (!k2g.get(m.dt).get(m.class).use3.has(m.mname)) {
            k2g.get(m.dt).get(m.class).use3.set(m.mname, []);
          }
          k2g.get(m.dt).get(m.class).use3.get(m.mname).push(m);
        }
        break;
      case dtitd:
      case dtdel:
      case dtnloss:
      case dtcloss:
        if (!k2g.has(m.dt)) {
          k2g.set(m.dt, []);
        }
        k2g.get(m.dt).push(m);
        break;
      default:
        console.log("unknown datatype: " + m.dt);
        console.log(m);
        return;
    }
  }
  const groups = [];
  for (const [dt, tmp] of k2g) {
    switch (dt) {
      case dtsnvindel:
        for (const t2 of tmp.values()) {
          for (const mlst2 of t2.values()) {
            groups.push({
              dt,
              mlst: mlst2
            });
          }
        }
        break;
      case dtsv:
      case dtfusionrna:
        for (const classset of tmp.values()) {
          for (const mlst2 of classset.use5.values()) {
            groups.push({
              dt,
              useNterm: true,
              mlst: mlst2
            });
          }
          for (const mlst2 of classset.use3.values()) {
            groups.push({
              dt,
              useNterm: false,
              mlst: mlst2
            });
          }
        }
        break;
      case dtitd:
      case dtdel:
      case dtnloss:
      case dtcloss:
        groups.push({
          dt,
          mlst: tmp
        });
    }
  }
  for (const g of groups) {
    let rim1count = 0, rim2count = 0;
    for (const m of g.mlst) {
      if (m.isrim1) rim1count++;
      else if (m.isrim2) rim2count++;
    }
    g.rim1count = rim1count;
    g.rim2count = rim2count;
    g.occurrence = g.mlst.reduce((i, j) => i + j.occurrence, 0);
  }
  groups.sort((a, b) => {
    return b.occurrence - a.occurrence;
  });
  return groups;
}
function skewer_make(tk, block) {
  delete tk.skewer2;
  const color4disc2 = (m) => {
    if (tk.vcfinfofilter && tk.vcfinfofilter.setidx4mclass != void 0) {
      const mcset = tk.vcfinfofilter.lst[tk.vcfinfofilter.setidx4mclass];
      const [err, vlst] = getter_mcset_key(mcset, m);
      if (err || vlst == void 0) return "black";
      for (const v of vlst) {
        if (mcset.categories[v]) {
          return mcset.categories[v].color;
        } else {
          return "black";
        }
      }
    }
    if (mclass[m.class]) {
      return mclass[m.class].color;
    }
    return "black";
  };
  const stackbars = [];
  for (const d of tk.data) {
    d.x0 = d.x;
    if (d.xoffset != void 0) {
      d.x = d.x0 + d.xoffset;
    }
    for (const g of d.groups) {
      g.aa = d;
      let rnaspan = null;
      if (g.dt == dtitd) {
        rnaspan = g.mlst[0].rnaduplength;
        for (const m of g.mlst) {
          rnaspan = Math.max(rnaspan, m.rnaduplength);
        }
      } else if (g.dt == dtdel) {
        rnaspan = g.mlst[0].rnadellength;
        for (const m of g.mlst) {
          rnaspan = Math.max(rnaspan, m.rnadellength);
        }
      } else {
        continue;
      }
      if (!Number.isFinite(rnaspan) || rnaspan < 0) {
        console.log("no rnaspan for stack bar from itd/del");
        console.log(g.mlst);
        continue;
      }
      let pxspan = null;
      if (block.usegm) {
        const rnapos = g.mlst[0].rnapos;
        const genomicpos = rna2gmcoord(rnapos + rnaspan, block.usegm);
        const hits = block.seekcoord(block.usegm.chr, genomicpos);
        if (hits.length > 0) {
          pxspan = hits[0].x - d.x;
        } else {
          console.log(genomicpos + " no hit on rglst");
        }
      }
      if (!Number.isFinite(pxspan)) {
        console.log("no pxspan for stack bar from itd/del");
        console.log(g.mlst);
        continue;
      }
      g.stackbar = {
        aa: d.mlst[0].aapos,
        pxspan,
        height: 4,
        // fixed bar height
        grp: g
      };
      d.hasstackbar = true;
      stackbars.push(g.stackbar);
    }
  }
  let stackbarmaxheight = 0;
  if (stackbars.length > 0) {
    let ypad = 1;
    for (let i = 0; i < stackbars.length; i++) {
      const si = stackbars[i];
      const overlap = [];
      for (let j = 0; j < i; j++) {
        const sj = stackbars[j];
        if (Math.max(si.aa, sj.aa) < Math.min(si.pxspan + si.aa, sj.pxspan + sj.aa)) {
          overlap.push(sj);
        }
      }
      si.y = 2;
      for (const sj of overlap) {
        if (Math.max(si.y, sj.y) < Math.min(si.y + si.height, sj.y + sj.height)) {
          si.y = sj.y + sj.height + ypad;
        }
      }
      stackbarmaxheight = Math.max(stackbarmaxheight, si.y + si.height);
    }
  }
  const dotwidth = Math.max(14, block.width / 110);
  let mdc = 0;
  for (const d of tk.data) {
    for (const g of d.groups) {
      mdc = Math.max(mdc, g.occurrence);
    }
  }
  let mrd = 0;
  const w = Math.pow(dotwidth / 2, 2) * Math.PI;
  if (mdc <= 10) mrd = w * mdc * 0.9;
  else if (mdc <= 100) mrd = w * 10;
  else if (mdc <= 1e3) mrd = w * 14;
  else mrd = w * 20;
  const sf_discradius = linear().domain([1, mdc * 0.5, mdc * 0.6, mdc * 0.7, mdc * 0.8, mdc]).range([w, w + (mrd - w) * 0.8, w + (mrd - w) * 0.85, w + (mrd - w) * 0.9, w + (mrd - w) * 0.95, mrd]);
  let globalmaxradius = dotwidth / 2;
  tk.maxskewerheight = 0;
  tk.skewer = tk.glider.selectAll().data(tk.data).enter().append("g").attr("class", "sja_skg").each(function(d) {
    d.skewer = this;
    if (d.showmode == void 0) {
      d.showmode = modefold;
    } else {
    }
    d.maxradius = 0;
    d.maxrimwidth = 0;
    d.width = 0;
    d.slabelrotate = false;
    d.slabelwidth = 0;
    for (const r of d.groups) {
      if (r.occurrence == 1) {
        r.radius = dotwidth / 2;
      } else {
        const digc = r.occurrence.toString().length;
        r.radius = Math.max(Math.sqrt(sf_discradius(r.occurrence) / Math.PI), digc * 5);
      }
      d.maxradius = Math.max(d.maxradius, r.radius);
      globalmaxradius = Math.max(globalmaxradius, r.radius);
      r.rimwidth = r.rim1count + r.rim2count == 0 ? 0 : Math.max(2, r.radius / 6);
      d.maxrimwidth = Math.max(d.maxrimwidth, r.rimwidth);
    }
    let totalheight = 0;
    for (const r of d.groups) {
      r.yoffset = totalheight + r.radius + r.rimwidth;
      totalheight += (r.radius + r.rimwidth) * 2;
    }
    tk.maxskewerheight = Math.max(tk.maxskewerheight, totalheight);
  });
  const discg = tk.skewer.selectAll().data((d) => d.groups).enter().append("g").attr(
    "transform",
    (d) => "translate(0," + (d.aa.showmode == modefold ? 0 : d.yoffset * (tk.aboveprotein ? -1 : 1)) + ")"
  ).attr("class", "sja_aa_discg").each(function(d) {
    d.g = this;
  });
  const discdot = discg.append("circle");
  discdot.filter((d) => d.dt == dtitd || d.dt == dtdel || d.dt == dtnloss || d.dt == dtcloss).attr("fill", "white").attr("stroke-width", 2).attr("stroke", (d) => color4disc2(d.mlst[0])).attr("r", (d) => d.radius - 2);
  discdot.filter((d) => d.dt == dtsnvindel || d.dt == dtsv || d.dt == dtfusionrna).attr("fill", (d) => color4disc2(d.mlst[0])).attr("stroke", "white").attr("r", (d) => d.radius - 0.5);
  discg.filter((d) => d.dt == dtfusionrna || d.dt == dtsv).append("path").attr("fill", "white").attr("stroke", "none").attr(
    "d",
    (d) => arc_default()({
      innerRadius: 0,
      outerRadius: d.radius - 2,
      startAngle: d.useNterm ? 0 : Math.PI,
      endAngle: d.useNterm ? Math.PI : Math.PI * 2
    })
  );
  const textslc = discg.filter((d) => d.occurrence > 1).append("text").text((d) => d.occurrence).attr("font-family", font).attr("class", "sja_aa_discnum").attr("fill-opacity", (d) => d.aa.showmode == modefold ? 0 : 1).attr("stroke-opacity", (d) => d.aa.showmode == modefold ? 0 : 1).attr("text-anchor", "middle").each((d) => {
    const s = d.radius * 1.5;
    d.discnumfontsize = Math.min(s / (d.occurrence.toString().length * textlensf), s);
  }).attr("font-size", (d) => d.discnumfontsize).attr("y", (d) => d.discnumfontsize * middlealignshift);
  textslc.filter((d) => d.dt == dtsnvindel).attr("fill", "white");
  textslc.filter((d) => d.dt == dtsv || d.dt == dtfusionrna).attr("stroke", (d) => color4disc2(d.mlst[0])).attr("stroke-width", 0.8).attr("font-weight", "bold").attr("fill", "white");
  textslc.filter((d) => d.dt == dtitd || d.dt == dtdel || d.dt == dtcloss || d.dt == dtnloss).attr("fill", (d) => color4disc2(d.mlst[0]));
  const textlab = discg.append("text").text((d) => d.mlst[0].mname).attr("font-size", (d) => {
    d._labfontsize = Math.max(12, d.radius * 1.2);
    return d._labfontsize;
  }).each(function(d) {
    const lw = this.getBBox().width;
    d._label_width = lw;
    if (d.aa.groups.length == 1) {
      d.aa.slabelrotate = true;
      d.aa.slabelwidth = lw;
      tk.maxskewerheight = Math.max(tk.maxskewerheight, (d.radius + d.rimwidth) * 2 + 2 + lw);
    }
  }).attr("fill", (d) => color4disc2(d.mlst[0])).attr("x", (d) => d.radius + d.rimwidth + 1).attr("y", (d) => d._labfontsize * middlealignshift).attr("font-family", font).classed("sja_aa_disclabel", true).attr("fill-opacity", (d) => d.aa.showmode == modefold ? 0 : 1).attr("transform", "scale(1) rotate(0)").on("mousedown", (event) => {
    event.stopPropagation();
  }).on("click", (event, d) => {
    fold_glyph([d.aa], tk);
    unfold_update(tk, block);
    if (block.debugmode) {
      console.log(d.aa);
    }
  });
  if (tk.hlaachange) {
    textlab.filter((d) => tk.hlaachange.has(d.mlst[0].mname)).classed("sja_pulse", true);
  }
  for (const d of tk.data) {
    let leftw = 0, rightw = 0;
    for (const g of d.groups) {
      leftw = Math.max(leftw, g.radius + g.rimwidth);
      rightw = Math.max(rightw, g.radius + g.rimwidth + disclabelspacing + g._label_width);
    }
    d.width = leftw + rightw;
  }
  discg.append("circle").attr("r", (d) => d.radius - 0.5).attr("stroke", (d) => color4disc2(d.mlst[0])).attr("class", "sja_aa_disckick").attr("fill", "white").attr("fill-opacity", 0).attr("stroke-opacity", 0).on("mousedown", (event) => {
    event.stopPropagation();
  }).on("mouseover", (event, d) => {
    if (tk.disc_mouseover) {
      tk.disc_mouseover(d, event.target);
    } else {
      epaint_may_hl(tk, d.mlst, true);
    }
  }).on("mouseout", (event, d) => {
    if (tk.disc_mouseout) {
      tk.disc_mouseout(d);
    } else {
      epaint_may_hl(tk, d.mlst, false);
    }
  }).on("click", async (event, d) => {
    const p = event.target.getBoundingClientRect();
    if (d.dt == dtfusionrna || d.dt == dtsv) {
      itemtable({
        mlst: d.mlst,
        pane: true,
        x: p.left - 10,
        y: p.top - 10,
        tk,
        block,
        svgraph: true
      });
      return;
    }
    if (d.occurrence == 1) {
      itemtable({ mlst: d.mlst, pane: true, x: p.left - 10, y: p.top - 10, tk, block });
      return;
    }
    if (await block_sunburst_default(
      d.occurrence,
      d.mlst,
      d.aa.x,
      skewer_sety(d, tk) + d.yoffset * (tk.aboveprotein ? -1 : 1),
      tk,
      block
    )) {
      return;
    }
    itemtable({
      mlst: d.mlst,
      pane: true,
      x: p.left - 10,
      y: p.top - 10,
      tk,
      block
    });
  });
  const rimfunc = arc_default().innerRadius((d) => d.radius).outerRadius((d) => d.radius + d.rimwidth).startAngle(0).endAngle((d) => {
    d.rim1_startangle = Math.PI * 2 * d.rim1count / d.occurrence;
    return d.rim1_startangle;
  });
  discg.append("path").attr("d", rimfunc).attr("fill", (d) => color4disc2(d.mlst[0])).attr("class", "sja_aa_discrim").attr("fill-opacity", 0);
  const rimfunc2 = arc_default().innerRadius((d) => d.radius + 0.5).outerRadius((d) => d.radius + 0.5 + d.rimwidth).startAngle((d) => d.rim1_startangle).endAngle((d) => d.rim1_startangle + Math.PI * 2 * d.rim2count / d.occurrence);
  discg.filter((d) => d.rim2count > 0).append("path").attr("d", rimfunc2).attr("stroke", (d) => color4disc2(d.mlst[0])).attr("fill", "none").attr("class", "sja_aa_discrim").attr("stroke-opacity", 0);
  {
    let lapcount = 0;
    let lastx = 0;
    for (const d of tk.data) {
      if (d.x - d.maxradius - d.maxrimwidth < lastx) {
        lapcount++;
      }
      lastx = Math.max(lastx, d.x + d.width - d.maxradius - d.maxrimwidth);
    }
    tk.stem1 = lapcount == 0 ? 0 : dotwidth;
    tk.stem2 = linear().domain([0, 1, tk.data.length]).range([0, dotwidth, dotwidth * 3])(lapcount);
  }
  const hbaseline = dotwidth * 0.7;
  let maxm = 0;
  for (const d of tk.data) {
    for (const g of d.groups) {
      maxm = Math.max(maxm, g.occurrence);
    }
  }
  tk.stem3 = Math.max(stackbarmaxheight + 2, hbaseline + dotwidth * Math.min(5, maxm));
  tk.skewer.append("circle").attr("class", "sja_aa_skkick").attr("fill", "white").attr("fill-opacity", 0).attr("stroke", "none").attr("r", (d) => d.maxradius + 1).attr("cy", (d) => (tk.aboveprotein ? -1 : 1) * d.maxradius).attr("transform", (d) => "scale(" + (d.showmode == modefold ? 1 : 0) + ")").on("mouseover", (event, d) => {
    epaint_may_hl(tk, d.mlst, true);
    const abp = tk.aboveprotein;
    let cumh = 0;
    let boxw = 0;
    const hpad = 5;
    const tiph = abp ? 7 : 14;
    for (const g of d.groups) {
      g.pica_fontsize = Math.max(11, g.radius);
      cumh += g.pica_fontsize + 1;
      tk.pica.g.append("text").text(g.mlst[0].mname + (g.occurrence > 1 ? " x" + g.occurrence : "")).attr("font-size", g.pica_fontsize).each(function() {
        boxw = Math.max(boxw, this.getBBox().width);
      }).remove();
    }
    boxw += hpad * 2;
    const boxh = cumh + 5;
    tk.pica.g.append("rect").attr("y", abp ? -boxh : 0).attr("width", boxw).attr("height", boxh).attr("fill", "white").attr("fill-opacity", 0.8).attr("stroke", "#ccc").attr("shape-rendering", "crispEdges");
    cumh = 0;
    const _g = tk.pica.g.selectAll().data(d.groups).enter().append("g").attr("transform", (g, i) => {
      cumh += g.pica_fontsize + 1;
      return "translate(" + hpad + "," + cumh * (abp ? -1 : 1) + ")";
    });
    _g.append("text").text((g) => g.mlst[0].mname).attr("font-size", (g) => g.pica_fontsize).each(function(g) {
      g.pica_mlabelwidth = this.getBBox().width;
    }).attr("fill", (d2) => color4disc2(d2.mlst[0])).attr("dominant-baseline", abp ? "hanging" : "auto");
    const firstlabw = d.groups[0].pica_mlabelwidth;
    tk.pica.x = d.x - hpad - firstlabw / 2;
    tk.pica.y = d.y + (abp ? -1 : 1) * (d.maxradius * 2 + tiph + 2);
    tk.pica.g.attr("transform", "translate(" + tk.pica.x + "," + tk.pica.y + ")");
    _g.filter((g) => g.occurrence > 1).append("text").text((g) => "x" + g.occurrence).attr("x", (g) => g.pica_mlabelwidth + 5).attr("font-size", (g) => g.pica_fontsize).attr("dominant-baseline", abp ? "hanging" : "auto").attr("fill", "#9e9e9e");
    const handle = tk.pica.g.append("g").attr("transform", "translate(" + (hpad + firstlabw / 2) + "," + (abp ? 1 : -1) + ")");
    handle.append("line").attr("y2", (abp ? 1 : -1) * tiph).attr("stroke", "#858585").attr("shape-rendering", "crispEdges");
    handle.append("line").attr("x1", -1).attr("x2", -1).attr("y2", (abp ? 1 : -1) * tiph).attr("stroke", "white").attr("shape-rendering", "crispEdges");
    handle.append("line").attr("x1", 1).attr("x2", 1).attr("y2", (abp ? 1 : -1) * tiph).attr("stroke", "white").attr("shape-rendering", "crispEdges");
  }).on("mouseout", (event, d) => {
    tk.pica.g.selectAll("*").remove();
    epaint_may_hl(tk, d.mlst, false);
  }).on("click", (event, d) => {
    tk.pica.g.selectAll("*").remove();
    unfold_glyph([d], tk, block);
  });
  let mm = 0;
  for (const d of tk.data) {
    mm = Math.max(mm, d.occurrence);
  }
  const sf_foldyoff = linear().domain([1, mm]).range([hbaseline, tk.stem3 - globalmaxradius]);
  tk.skewer.attr("transform", (d) => {
    d.foldyoffset = sf_foldyoff(d.occurrence);
    d.y = skewer_sety(d, tk);
    return "translate(" + d.x + "," + d.y + ")";
  });
  if (stackbars.length > 0) {
    tk.skewer.filter((d) => d.hasstackbar).selectAll().data((d) => {
      const bars = [];
      for (const g of d.groups) {
        if (g.stackbar) {
          bars.push(g.stackbar);
        }
      }
      return bars;
    }).enter().append("g").attr("class", "sja_aa_stackbar_g").attr("transform", (d) => {
      return "translate(0," + (tk.aboveprotein ? 1 : -1) * (tk.stem1 - d.y) + ")";
    }).append("rect").attr("y", (d) => tk.aboveprotein ? -d.height : 0).attr("class", "sja_aa_stackbar_rect").attr("width", 0).attr("shape-rendering", "crispEdges").attr("fill-opacity", 0.5).attr("stroke", "none").attr("stroke-width", 1).attr("height", (d) => d.height).attr("fill", (d) => color4disc2(d.grp.mlst[0])).on("mouseover", (event, d) => {
      const color = color4disc2(d.grp.mlst[0]);
      select_default(event.target).attr("stroke", color);
      const pica = tk.pica;
      let label1 = "wrong label";
      let label2 = "wrong label, ";
      switch (d.grp.mlst[0].dt) {
        case dtitd:
          label1 = mclass[d.grp.mlst[0].class].desc;
          label2 = Math.ceil(d.grp.mlst[0].rnaduplength / 3) + " aa, ";
          break;
        case dtdel:
          label1 = mclass[d.grp.mlst[0].class].label;
          label2 = Math.ceil(d.grp.mlst[0].rnadellength / 3) + " aa, ";
          break;
      }
      if (d.grp.occurrence == 1) {
        const m = d.grp.mlst[0];
        if (m.sample) {
          label2 += m.sample;
        } else if (m.patient) {
          label2 += m.patient;
        } else {
          label2 += "1 sample";
        }
      } else {
        label2 += d.grp.occurrence + " samples";
      }
      const fontsize1 = 14, fontsize2 = 10, vpad = 2, hpad = 4;
      let width = 0;
      pica.g.append("text").text(label1).attr("font-size", fontsize1).attr("font-family", font).each(function() {
        width = this.getBBox().width;
      }).remove();
      pica.g.append("text").text(label2).attr("font-size", fontsize2).attr("font-family", font).each(function() {
        width = Math.max(width, this.getBBox().width);
      }).remove();
      const boxheight = vpad * 3 + fontsize1 + fontsize2;
      pica.x = d.grp.aa.x0 + 3;
      pica.y = tk.aboveprotein ? tk.height_main - tk.toppad - tk.bottompad - d.y - d.height - 3 - boxheight : d.y + d.height + 3;
      pica.g.attr("transform", "translate(" + pica.x + "," + pica.y + ")");
      pica.g.append("rect").attr("width", width + hpad * 2).attr("height", boxheight).attr("stroke", color).attr("stroke-width", 1).attr("shape-rendering", "crispEdges").attr("fill", "white").attr("fill-opacity", 0.8);
      pica.g.append("text").text(label1).attr("x", hpad).attr("y", vpad + fontsize1 / 2).attr("dominant-baseline", "middle").attr("font-size", fontsize1).attr("font-family", font).attr("fill", color);
      pica.g.append("text").text(label2).attr("x", hpad).attr("y", vpad * 2 + fontsize1 + fontsize2 / 2).attr("dominant-baseline", "middle").attr("font-size", fontsize2).attr("font-family", font).attr("fill", "#858585");
    }).on("mouseout", (event, d) => {
      select_default(event.target).attr("stroke", "none");
      tk.pica.g.selectAll("*").remove();
    }).on("click", (event, d) => {
      itemtable({
        mlst: d.grp.mlst,
        pane: true,
        x: event.clientX,
        y: event.clientY,
        tk,
        block
      });
    });
  }
  tk.skewer.append("path").attr("class", "sja_aa_stem").attr("d", (d) => skewer_setstem(d, tk)).attr("stroke", (d) => color4disc2(d.groups[0].mlst[0])).attr("fill", "none");
  const mgsk = tk.skewer.filter((d) => d.groups.length > 1);
  mgsk.append("rect").attr("class", "sja_aa_ssk_bg").attr("shape-rendering", "crispEdges").attr("fill-opacity", 0).attr("height", tk.stem1).attr("fill", (d) => color4disc2(d.groups[0].mlst[0])).attr("width", (d) => {
    d.ssk_width = Math.max(d.occurrence.toString().length * 8 + 6, 2 * (d.maxradius + d.maxrimwidth));
    return d.ssk_width;
  }).attr("x", (d) => -d.ssk_width / 2);
  mgsk.append("text").attr("class", "sja_aa_ssk_text").attr("fill", "white").attr("fill-opacity", 0).attr("font-weight", "bold").attr("text-anchor", "middle").attr("dominant-baseline", "central").text((d) => d.occurrence).each((d) => {
    d.ssk_fontsize = Math.min(tk.stem1, d.ssk_width / (d.occurrence.toString().length * textlensf));
  }).attr("font-size", (d) => d.ssk_fontsize);
  mgsk.append("rect").attr("class", "sja_aa_ssk_kick").attr("fill", "white").attr("fill-opacity", 0).attr("stroke", "none").attr("height", tk.stem1).attr("x", (d) => -d.ssk_width / 2).attr("width", (d) => d.ssk_width).on("mouseover", (event, d) => {
    const p = select_default(event.target.parentNode);
    p.selectAll(".sja_aa_disckick").transition().attr("stroke-opacity", 1);
    p.select(".sja_aa_ssk_bg").transition().attr("fill-opacity", 1).attr("stroke-opacity", 1);
    p.select(".sja_aa_ssk_text").transition().attr("fill-opacity", 1);
    epaint_may_hl(tk, d.mlst, true);
  }).on("mouseout", function(event, d) {
    const p = select_default(event.target.parentNode);
    p.selectAll(".sja_aa_disckick").transition().attr("stroke-opacity", 0);
    p.select(".sja_aa_ssk_bg").transition().attr("fill-opacity", 0).attr("stroke-opacity", 0);
    p.select(".sja_aa_ssk_text").transition().attr("fill-opacity", 0);
    epaint_may_hl(tk, d.mlst, false);
  }).on("click", async (event, d) => {
    const p = event.target.getBoundingClientRect();
    if (d.occurrence > 1) {
      if (await block_sunburst_default(d.occurrence, d.mlst, d.x, d.y + (tk.aboveprotein ? 1 : -1) * tk.stem1 / 2, tk, block))
        return;
    }
    itemtable({
      mlst: d.mlst,
      pane: true,
      x: p.left - 10,
      y: p.top - 10,
      tk,
      block
    });
  });
}
function skewer_flip(tk) {
  tk.aboveprotein = !tk.aboveprotein;
  if (tk.numericmode) {
    return;
  }
  const abp = tk.aboveprotein;
  const dur = 1e3;
  const skbars = tk.skewer.filter((d) => d.hasstackbar);
  skbars.selectAll(".sja_aa_stackbar_g").transition().duration(dur).attr("transform", (d) => {
    const k = d.grp.aa;
    return "translate(" + (k.showmode == modefold ? 0 : k.x0 - k.x) + "," + (abp ? 1 : -1) * (k.showmode == modefold ? tk.stem1 - d.y : tk.stem1 + tk.stem2 + tk.stem3 - d.y) + ")";
  });
  skbars.filter((d) => d.showmode == modeshow).selectAll(".sja_aa_stackbar_rect").transition().duration(dur).attr("y", (d) => abp ? -d.height : 0);
  tk.skewer.transition().duration(dur).attr("transform", (d) => {
    d.y = skewer_sety(d, tk);
    return "translate(" + d.x + "," + d.y + ")";
  });
  tk.skewer.selectAll(".sja_aa_stem").transition().duration(dur).attr("d", (d) => skewer_setstem(d, tk));
  tk.skewer.selectAll(".sja_aa_discg").transition().duration(dur).attr("transform", (d) => {
    d.y = (abp ? -1 : 1) * (d.aa.showmode == modefold ? d.aa.maxradius : d.yoffset);
    return "translate(0," + d.y + ")";
  });
  tk.skewer.selectAll(".sja_aa_ssk_kick").attr("y", abp ? 0 : -tk.stem1);
  tk.skewer.selectAll(".sja_aa_ssk_bg").attr("y", abp ? 0 : -tk.stem1);
  tk.skewer.selectAll(".sja_aa_ssk_text").attr("y", (abp ? 1 : -1) * tk.stem1 / 2);
  tk.skewer.selectAll(".sja_aa_skkick").attr("cy", (d) => (abp ? -1 : 1) * d.maxradius);
  tk.skewer.filter((d) => d.showmode == modeshow && d.groups.length == 1).selectAll(".sja_aa_disclabel").transition().duration(dur).attr("transform", (d) => "scale(1) rotate(" + (d.aa.slabelrotate ? (abp ? "-" : "") + "90" : "0") + ")");
}
function skewer_sety(d, tk) {
  if (tk.aboveprotein) {
    if (d.showmode == modefold) {
      return tk.maxskewerheight + tk.stem1 + tk.stem2 + tk.stem3 - d.foldyoffset;
    }
    return tk.maxskewerheight;
  }
  if (d.showmode == modefold) return d.foldyoffset;
  return tk.stem1 + tk.stem2 + tk.stem3;
}
function skewer_setstem(d, tk) {
  if (tk.aboveprotein) {
    if (d.showmode == modefold) {
      return "M0,0v0l0,0v" + d.foldyoffset;
    }
    return "M0,0v" + tk.stem1 + "l" + (d.x0 - d.x) + "," + tk.stem2 + "v" + tk.stem3;
  }
  if (d.showmode == modefold) {
    return "M0,0v0l0,0v-" + d.foldyoffset;
  }
  return "M0,0v-" + tk.stem1 + "l" + (d.x0 - d.x) + ",-" + tk.stem2 + "v-" + tk.stem3;
}
function settle_glyph(tk, block) {
  if (tk.data.length == 0) {
    return;
  }
  const x1 = 0;
  const x2 = block.width;
  let sumwidth = 0;
  const allinview = [];
  const beyondviewitems = [];
  for (const d of tk.data) {
    if (d.x0 < x1 || d.x0 > x2) {
      delete d.xoffset;
      beyondviewitems.push(d);
    } else {
      sumwidth += d.slabelrotate ? (d.groups[0].radius + d.groups[0].rimwidth) * 2 : d.width;
      allinview.push(d);
    }
  }
  fold_glyph(beyondviewitems, tk);
  let expandlst = [];
  const foldlst = [];
  if (sumwidth < x2 - x1) {
    expandlst = allinview;
  } else {
    allinview.sort((a, b) => {
      if (b.occurrence == a.occurrence) {
        if (b.groups.length == a.groups.length) {
          return Math.abs(a.x0 * 2 - x1 - x2) - Math.abs(b.x0 * 2 - x1 - x2);
        } else {
          return b.groups.length - a.groups.length;
        }
      }
      return b.occurrence - a.occurrence;
    });
    let width = 0;
    let allowpx = (x2 - x1) * 0.8;
    let stop = false;
    for (const d of allinview) {
      if (stop) {
        delete d.xoffset;
        foldlst.push(d);
        d.showmode = modefold;
      } else {
        if (width + d.width < allowpx) {
          expandlst.push(d);
          width += d.width;
        } else {
          stop = true;
          delete d.xoffset;
          foldlst.push(d);
          d.showmode = modefold;
        }
      }
    }
  }
  fold_glyph(foldlst, tk);
  unfold_glyph(expandlst, tk, block);
}
function unfold_glyph(newlst, tk, block) {
  const dur = 1e3;
  const abp = tk.aboveprotein;
  const expanded = /* @__PURE__ */ new Set();
  const folded = /* @__PURE__ */ new Set();
  let hasfolded = false;
  for (const d of newlst) {
    if (d.showmode == modeshow) {
      expanded.add(d.x0);
    } else {
      d.showmode = modeshow;
      folded.add(d.x0);
      hasfolded = true;
      d.y = skewer_sety(d, tk);
    }
  }
  if (hasfolded) {
    const set = tk.skewer.filter((d) => folded.has(d.x0));
    set.transition().duration(dur).attr("transform", (d) => "translate(" + d.x + "," + d.y + ")");
    set.selectAll(".sja_aa_discg").transition().duration(dur).attr("transform", (d) => {
      d.y = d.yoffset * (abp ? -1 : 1);
      return "translate(0," + d.y + ")";
    });
    setTimeout(function() {
      set.selectAll(".sja_aa_disckick").attr("transform", "scale(1)");
    }, dur);
    set.selectAll(".sja_aa_discnum").transition().duration(dur).attr("fill-opacity", 1).attr("stroke-opacity", 1);
    set.filter((d) => d.groups.length > 1).selectAll(".sja_aa_disclabel").transition().duration(dur).attr("fill-opacity", 1).attr("transform", "scale(1)");
    set.selectAll(".sja_aa_discrim").transition().duration(dur).attr("fill-opacity", 1).attr("stroke-opacity", 1);
    set.selectAll(".sja_aa_ssk_kick").attr("transform", "scale(1)").attr("y", abp ? 0 : -tk.stem1);
    set.selectAll(".sja_aa_ssk_bg").attr("transform", "scale(1)").attr("y", abp ? 0 : -tk.stem1);
    set.selectAll(".sja_aa_ssk_text").attr("transform", "scale(1)").attr("y", (abp ? 1 : -1) * tk.stem1 / 2);
    set.selectAll(".sja_aa_skkick").attr("transform", "scale(0)");
    set.filter((d) => d.hasstackbar).selectAll(".sja_aa_stackbar_g").attr("transform", (d) => "translate(0," + (abp ? 1 : -1) * (tk.stem1 + tk.stem2 + tk.stem3 - d.y) + ")");
    let counter = 0;
    set.selectAll(".sja_aa_stem").transition().duration(dur).attr("d", (d) => skewer_setstem(d, tk)).each(() => ++counter).on("end", () => {
      if (!--counter) {
        unfold_update(tk, block);
      }
    });
  } else {
    unfold_update(tk, block);
  }
}
function unfold_update(tk, block) {
  const dur = 1e3;
  const abp = tk.aboveprotein;
  const alllst = [];
  const hash = /* @__PURE__ */ new Set();
  const x1 = 0;
  const x2 = block.width;
  for (const d of tk.data) {
    if (d.x0 < x1 || d.x0 > x2) continue;
    if (d.showmode == modeshow) {
      d.x = d.x0;
      alllst.push(d);
      hash.add(d.x0);
    }
  }
  if (alllst.length == 0) {
    return;
  }
  horiplace(alllst, tk, block);
  for (const d of alllst) {
    d.xoffset = d.x - d.x0;
  }
  for (let i = 0; i < alllst.length; i++) {
    const d = alllst[i];
    if (d.groups.length > 1) continue;
    const disc = d.groups[0];
    if (tk.slabel_forcerotate) {
      d.slabelrotate = true;
    } else {
      const next = alllst[i + 1];
      const rightx = next ? next.x - next.maxradius - next.maxrimwidth : x2;
      d.slabelrotate = rightx - d.x - disc.radius - disc.rimwidth - 1 < d.slabelwidth;
    }
    d.width = (disc.radius + disc.rimwidth) * 2 + (d.slabelrotate ? 0 : 2 + d.slabelwidth);
  }
  const set = tk.skewer.filter((d) => hash.has(d.x0));
  set.transition().duration(dur).attr("transform", (d) => "translate(" + d.x + "," + d.y + ")");
  set.selectAll(".sja_aa_stem").transition().duration(dur).attr("d", (d) => skewer_setstem(d, tk));
  set.filter((d) => d.groups.length == 1).selectAll(".sja_aa_disclabel").transition().duration(dur).attr("fill-opacity", 1).attr("transform", (d) => "scale(1) rotate(" + (d.aa.slabelrotate ? (abp ? "-" : "") + "90" : "0") + ")");
  tk.slabel_forcerotate = false;
  const skbars = set.filter((d) => d.hasstackbar);
  skbars.selectAll(".sja_aa_stackbar_g").transition().duration(dur).attr(
    "transform",
    (d) => "translate(" + (d.grp.aa.x0 - d.grp.aa.x) + "," + (abp ? 1 : -1) * (tk.stem1 + tk.stem2 + tk.stem3 - d.y) + ")"
  );
  skbars.selectAll(".sja_aa_stackbar_rect").transition().duration(dur).attr("width", (d) => {
    return d.pxspan;
  }).attr("y", (d) => {
    return abp ? -d.height : 0;
  });
}
function horiplace(items, tk, block) {
  const xoffset0 = 0;
  const x2 = block.width;
  let xoffset = xoffset0;
  let overlap = false;
  for (const i of items) {
    if (i.x0 < xoffset0 || i.x0 > x2) continue;
    if (i.groups.length == 1) {
      i.slabelrotate = true;
      const disc = i.groups[0];
      i.width = (disc.radius + disc.rimwidth) * 2;
    }
    const x = i.x - i.maxradius - i.maxrimwidth;
    if (x < xoffset) {
      overlap = true;
    }
    if (x + i.width > x2) {
      overlap = true;
    }
    xoffset = Math.max(xoffset, x + i.width);
  }
  if (!overlap) {
    return false;
  }
  xoffset = xoffset0;
  for (const i of items) {
    if (i.x0 < xoffset0 || i.x0 > x2) continue;
    i.x = xoffset + i.maxradius + i.maxrimwidth;
    xoffset += i.width;
  }
  horiplace0(items, block.width);
}
function horiplace0(items, allwidth) {
  for (let i = 0; i < items.length; i++) {
    if (items[i].x0 < 0) continue;
    if (items[i].x0 > allwidth) break;
    while (1) {
      let currsum = 0, newsum = 0;
      for (let j = i; j < items.length; j++) {
        const t = items[j];
        if (t.x0 > allwidth) {
          return;
        }
        currsum += Math.abs(t.x - t.x0);
        t.x++;
        newsum += Math.abs(t.x - t.x0);
      }
      if (items[i].x >= items[i].x0) {
        for (let j = i; j < items.length; j++) {
          items[j].x--;
        }
        break;
      }
      const z = items[items.length - 1];
      if (z.x + z.width / 2 >= allwidth) {
        return;
      }
      if (newsum <= currsum) {
      } else {
        for (let j = i; j < items.length; j++) {
          if (items[j].x0 > allwidth) {
            break;
          }
          items[j].x--;
        }
        break;
      }
    }
  }
}
function fold_glyph(lst, tk) {
  if (lst.length == 0) return;
  const dur = 1e3;
  const abp = tk.aboveprotein;
  const hash = /* @__PURE__ */ new Set();
  for (const d of lst) {
    d.x = d.x0;
    hash.add(d.x0);
    d.showmode = modefold;
    d.y = skewer_sety(d, tk);
  }
  const set = tk.skewer.filter((d) => hash.has(d.x0));
  set.transition().duration(dur).attr("transform", (d) => "translate(" + d.x + "," + d.y + ")");
  set.selectAll(".sja_aa_stem").transition().duration(dur).attr("d", (d) => skewer_setstem(d, tk));
  set.selectAll(".sja_aa_discg").transition().duration(dur).attr("transform", (d) => "translate(0," + (abp ? "-" : "") + d.aa.maxradius + ")");
  set.selectAll(".sja_aa_disckick").attr("transform", "scale(0)");
  set.selectAll(".sja_aa_discnum").transition().duration(dur).attr("fill-opacity", 0).attr("stroke-opacity", 0);
  set.selectAll(".sja_aa_disclabel").transition().duration(dur).attr("fill-opacity", 0).attr("transform", "scale(0)");
  set.selectAll(".sja_aa_discrim").transition().duration(dur).attr("fill-opacity", 0).attr("stroke-opacity", 0);
  set.selectAll(".sja_aa_ssk_kick").attr("transform", "scale(0)");
  set.selectAll(".sja_aa_ssk_bg").attr("transform", "scale(0)");
  set.selectAll(".sja_aa_ssk_text").attr("transform", "scale(0)");
  set.selectAll(".sja_aa_skkick").transition().duration(dur).attr("transform", "scale(1)");
  const skbars = set.filter((d) => d.hasstackbar);
  skbars.selectAll(".sja_aa_stackbar_g").transition().duration(dur).attr("transform", (d) => "translate(0," + (abp ? 1 : -1) * (tk.stem1 - d.y) + ")");
  skbars.selectAll(".sja_aa_stackbar_rect").transition().duration(dur).attr("width", 0);
}
function epaint_may_hl(tk, mlst, hl) {
  if (!tk.eplst) return;
  for (const ep of tk.eplst) {
    ep.may_hl(mlst, hl);
  }
}
function dsqueryresult_geneexpression(data, tk, block) {
  if (!data.config) {
    block.error("config missing for expression data in " + tk.ds.label);
    return;
  }
  if (data.config.maf) {
    try {
      data.config.maf.get = new Function(...data.config.maf.get);
    } catch (e) {
      block.error("invalid javascript for config.maf.get of " + tk.ds.label);
      return;
    }
  }
  const config = data.config;
  if (config.usecohort) {
    config.cohort = tk.ds.cohort;
  }
  const eparg = {
    data: data.lst,
    expp: config,
    block,
    genome: block.genome,
    genename: block.usegm.name,
    dsname: tk.ds.label
  };
  if (block.samplecart) {
    if (tk.ds.sampleselectable) {
      eparg.samplecart = block.samplecart;
    }
  }
  return import("./ep-YLWYO6SJ.js").then((p) => {
    tk.eplst.push(new p.default(eparg));
  });
}
function dsqueryresult_snvindelfusionitd(lst, tk, block) {
  for (const m of lst) {
    switch (m.dt) {
      case dtsnvindel:
        if (block.usegm) {
          const t = genomic2gm(m.pos, block.usegm);
          m.rnapos = t.rnapos;
          m.aapos = t.aapos;
        }
        tk.mlst.push(m);
        break;
      case dtsv:
      case dtfusionrna:
        if (!m.pairlst) {
          console.error("pairlst missing from sv/fusion");
          break;
        }
        if (block.usegm && m.dt == dtsv) {
          if (m.pairlst.length == 1) {
            const a = m.pairlst[0].a;
            const b = m.pairlst[0].b;
            if (a.chr != null && b.chr != null && a.chr == b.chr && a.position != null && b.position != null) {
              if (a.position < b.position) {
                if (block.usegm.strand == "+") {
                  a.strand = "+";
                  b.strand = "+";
                } else {
                  a.strand = "-";
                  b.strand = "-";
                  m.pairlst[0].a = b;
                  m.pairlst[0].b = a;
                }
              }
            }
          }
        }
        if (block.usegm && block.gmmode != gmmode2.genomic) {
          m.isoform = block.usegm.isoform;
          let nohit = true;
          for (let i = 0; i < m.pairlst.length; i++) {
            const pair = m.pairlst[i];
            if (block.usegm.isoform == (pair.a.isoform || pair.a.name)) {
              m.useNterm = i == 0;
              m.chr = block.usegm.chr;
              m.strand = pair.a.strand;
              if (pair.a.position == void 0) {
                if (pair.a.rnaposition == void 0) {
                  if (pair.a.codon == void 0) {
                    console.error("no position/rnaposition/codon available for " + block.usegm.isoform);
                    break;
                  } else {
                    m.pos = aa2gmcoord(pair.a.codon, block.usegm);
                    pair.a.position = m.pos;
                  }
                } else {
                  m.pos = rna2gmcoord(pair.a.rnaposition - 1, block.usegm);
                  if (m.pos == null) {
                    console.error("failed to convert rnaposition to genomic position: " + pair.a.rnaposition);
                    break;
                  }
                  pair.a.position = m.pos;
                }
              } else {
                m.pos = pair.a.position;
              }
              const t = genomic2gm(m.pos, block.usegm);
              m.rnapos = t.rnapos;
              m.aapos = t.aapos;
              if (pair.a.codon) {
                m.aapos = pair.a.codon;
              }
              m.mname = pair.b.name;
              nohit = false;
              break;
            }
            if (block.usegm.isoform == (pair.b.isoform || pair.b.name)) {
              m.useNterm = false;
              m.chr = block.usegm.chr;
              m.strand = pair.b.strand;
              if (pair.b.position == void 0) {
                if (pair.b.rnaposition == void 0) {
                  if (pair.b.codon == void 0) {
                    console.error("no position/rnaposition/codon available for " + block.usegm.isoform);
                    break;
                  } else {
                    m.pos = aa2gmcoord(pair.b.codon, block.usegm);
                    pair.b.position = m.pos;
                  }
                } else {
                  m.pos = rna2gmcoord(pair.b.rnaposition - 1, block.usegm);
                  if (m.pos == null) {
                    console.error("failed to convert rnaposition to genomic");
                    break;
                  }
                  pair.b.position = m.pos;
                }
              } else {
                m.pos = pair.b.position;
              }
              const t = genomic2gm(m.pos, block.usegm);
              m.rnapos = t.rnapos;
              m.aapos = t.aapos;
              if (pair.b.codon) {
                m.aapos = pair.b.codon;
              }
              m.mname = pair.a.name;
              nohit = false;
              break;
            }
          }
          if (nohit) {
            console.error("sv/fusion isoform no match to gm isoform: " + block.usegm.isoform);
          } else {
            tk.mlst.push(m);
          }
        } else {
          for (const pair of m.pairlst) {
            let ain = false, bin = false;
            for (let i = block.startidx; i <= block.stopidx; i++) {
              const r = block.rglst[i];
              if (pair.a.chr == r.chr && pair.a.position >= r.start && pair.a.position <= r.stop) {
                ain = true;
              }
              if (pair.b.chr == r.chr && pair.b.position >= r.start && pair.b.position <= r.stop) {
                bin = true;
              }
            }
            if (ain) {
              const m2 = duplicate(m);
              const ma = pair.a;
              m2.chr = ma.chr;
              m2.strand = ma.strand;
              m2.useNterm = ma.strand == "+";
              m2.pos = ma.pos || ma.position;
              m2.mname = pair.b.name || pair.b.chr;
              if (!Number.isFinite(m2.pos)) {
                console.error("no genomic pos for breakend a");
              } else if (!m2.chr) {
                console.error("no chromosome for breakend a");
              } else {
                tk.mlst.push(m2);
              }
            }
            if (bin) {
              const m2 = duplicate(m);
              const mb = pair.b;
              m2.chr = mb.chr;
              m2.strand = mb.strand;
              m2.useNterm = mb.strand == "+";
              m2.pos = mb.pos || mb.position;
              m2.mname = pair.a.name || pair.a.chr;
              if (!Number.isFinite(m2.pos)) {
                console.error("no genomic pos for breakend b");
              } else if (!m2.chr) {
                console.error("no chromosome for breakend b");
              } else {
                tk.mlst.push(m2);
              }
            }
          }
        }
        break;
      case dtitd:
      case dtdel:
        if (m.chrpos1 && m.chrpos2) {
          let t = genomic2gm(m.chrpos1, block.usegm);
          const rnapos1 = t.rnapos;
          t = genomic2gm(m.chrpos2, block.usegm);
          const rnapos2 = t.rnapos;
          if (rnapos1 < rnapos2) {
            m.pos = m.chrpos1;
          } else {
            m.pos = m.chrpos2;
          }
          delete m.chrpos1;
          delete m.chrpos2;
          const rnaspan = Math.abs(rnapos1 - rnapos2);
          if (m.dt == dtitd) {
            m.rnaduplength = rnaspan;
          } else if (m.dt == dtdel) {
            m.rnadellength = rnaspan;
          }
        }
        if (m.position) {
          m.pos = m.position;
          delete m.position;
        }
        if (!m.pos) {
          if (m.dt == dtitd) {
            if (m.b) {
              if (m.b.position) {
                m.pos = m.b.position;
                m.chr = m.b.chr;
              }
            }
          }
        }
        if (!m.pos) {
          if (m.rnaposition) {
            if (block.usegm) {
              m.pos = rna2gmcoord(m.rnaposition - 1, block.usegm);
              m.chr = block.usegm.chr;
              if (m.pos == null) {
                console.error("failed to convert rnaposition to genomic position: " + m.rnaposition);
                break;
              }
            }
          } else if (m.aapos) {
          }
        }
        if (!m.pos) {
          console.error("no genomic pos for itd");
          break;
        }
        if (block.usegm) {
          const t = genomic2gm(m.pos, block.usegm);
          if (m.rnaposition) {
            m.rnapos = m.rnaposition;
          } else {
            m.rnapos = t.rnapos;
          }
          m.aapos = t.aapos;
        }
        if (m.dt == dtitd) {
          if (!m.rnaduplength) {
            console.error("itd has no rnaduplength");
            m.rnaduplength = 1;
          }
        } else {
          if (!m.rnadellength) {
            console.error("deletion has no rnadellength");
            m.rnadellength = 1;
          }
        }
        tk.mlst.push(m);
        break;
      case dtnloss:
      case dtcloss:
        if (m.position) {
          m.pos = m.position;
          delete m.position;
        }
        if (!m.pos) {
          if (m.rnaposition) {
            if (block.usegm) {
              m.pos = rna2gmcoord(m.rnaposition - 1, block.usegm);
              m.chr = block.usegm.chr;
              if (m.pos == null) {
                console.error("failed to convert rnaposition to genomic position: " + m.rnaposition);
                break;
              }
            }
          } else if (m.aapos) {
          }
        }
        if (!m.pos) {
          console.error("no genomic pos for truncation");
          break;
        }
        if (block.usegm) {
          const t = genomic2gm(m.pos, block.usegm);
          if (m.rnaposition) {
            m.rnapos = m.rnaposition;
          } else {
            m.rnapos = t.rnapos;
          }
          m.aapos = t.aapos;
        }
        tk.mlst.push(m);
        break;
      default:
        console.error("unknown dt: " + m.dt);
    }
  }
}
function hlaachange_addnewtrack(tk, block) {
  const l2c = /* @__PURE__ */ new Map();
  for (const c in mclass) {
    l2c.set(mclass[c].label.toUpperCase(), c);
  }
  const toadd = [];
  for (const [n, m] of tk.hlaachange) {
    if (m == false) {
      continue;
    }
    if (!m.name) {
      block.error("hlaachange item .name missing");
      continue;
    }
    if (m.codon == void 0 || !Number.isFinite(m.codon)) {
      block.error("hlaachange invalid codon for " + m.name);
      continue;
    }
    if (!m.class) {
      block.error("hlaachange .class missing");
      continue;
    }
    const c = mclass[m.class] ? m.class : l2c.get(m.class.toUpperCase());
    if (!c) {
      block.error("hlaachange invalid class: " + m.class);
      continue;
    }
    m.class = c;
    m.mname = m.name;
    delete m.name;
    m.chr = block.usegm.chr;
    m.pos = aa2gmcoord(m.codon, block.usegm);
    delete m.codon;
    m.dt = dtsnvindel;
    m.isoform = block.usegm.isoform;
    toadd.push(m);
  }
  if (toadd.length) {
    const ds = {
      label: "Highlight",
      type: tkt.ds,
      iscustom: true,
      bulkdata: {}
    };
    ds.bulkdata[block.usegm.name.toUpperCase()] = toadd;
    block.ownds[ds.label] = ds;
    const tk2 = block.block_addtk_template({ type: tkt.ds, ds });
    dstkload(tk2, block);
  }
}
function showlegend_vcfinfofilter(tk, block) {
  if (!tk.vcfinfofilter) return;
  for (const mcset of tk.vcfinfofilter.lst) {
    mcset.holder.selectAll("*").remove();
    if (mcset.numericfilter) {
      for (const o of mcset.numericfilter) {
        o.count = 0;
      }
      for (const m of tk.mlst) {
        const [err, vlst] = getter_mcset_key(mcset, m);
        if (err) {
          continue;
        }
        if (!vlst) continue;
        const v = vlst[0];
        if (!Number.isFinite(v)) continue;
        for (const o of mcset.numericfilter) {
          if (o.side == "<") {
            if (v < o.value) {
              o.count++;
            }
          } else {
            if (v > o.value) {
              o.count++;
            }
          }
        }
      }
      for (const o of mcset.numericfilter) {
        const cell = mcset.holder.append("div").style("display", "inline-block").style("padding", "10px").attr("class", "sja_clb").on("click", () => {
          if (mcset.numericCutoff == o.value && mcset.numericCutoffSide == o.side) {
            delete mcset.numericCutoff;
          } else {
            mcset.numericCutoff = o.value;
            mcset.numericCutoffSide = o.side;
          }
          dstkrender(tk, block);
        });
        if (mcset.numericCutoff == o.value && mcset.numericCutoffSide == o.side) {
          cell.style("border-bottom", "solid 2px #ccc").style("background-color", "#f1f1f1");
        }
        if (o.count > 0) {
          cell.append("div").style("display", "inline-block").attr("class", "sja_mcdot").style("padding", "1px 5px").style("background-color", "#ccc").style("color", "white").html(o.count > 1 ? o.count : "&nbsp;").style("margin-right", "5px");
        }
        cell.append("span").text(o.side + o.value);
      }
      continue;
    }
    if (!mcset.categories) {
      continue;
    }
    const key2count = /* @__PURE__ */ new Map();
    let novaluemcount = 0;
    for (const m of tk.mlst) {
      const [err, vlst] = getter_mcset_key(mcset, m);
      if (err) {
        continue;
      }
      if (vlst == void 0) {
        novaluemcount++;
      } else {
        for (const v of vlst) {
          if (!key2count.has(v)) {
            key2count.set(v, 0);
          }
          key2count.set(v, key2count.get(v) + 1);
        }
      }
    }
    const lst = [...key2count];
    if (novaluemcount) {
      lst.push([vcfnotannotated_label, novaluemcount]);
    }
    lst.sort((i, j) => j[1] - i[1]);
    for (const [k, count] of lst) {
      const v = mcset.categories[k] || { color: "black", label: k };
      const cell = mcset.holder.append("div").style("display", "inline-block").style("padding", "10px").attr("class", "sja_clb").on("click", () => {
        tk.vcfinfofilter.tip.showunder(cell.node());
        legendmenu_vcfinfo(mcset, k, tk, block);
      });
      cell.append("div").style("display", "inline-block").attr("class", "sja_mcdot").style("padding", "1px 5px").style("background-color", v.color).style("color", "white").html(count > 1 ? count : "&nbsp;").style("margin-right", "5px");
      const lab = cell.append("span").text(v.label).style("color", v.color);
      if (mcset.categoryhidden[k]) {
        lab.style("text-decoration", "line-through");
      }
    }
  }
}
function vcfinfofilter_mayupdateautocategory(tk, block) {
  if (!tk.vcfinfofilter) return;
  for (const mcset of tk.vcfinfofilter.lst) {
    if (mcset.numericfilter) {
      continue;
    }
    if (!mcset.autocategory) {
      continue;
    }
    const key2count = /* @__PURE__ */ new Map();
    for (const m of tk.mlst) {
      const [err, vlst] = getter_mcset_key(mcset, m);
      if (err) {
        continue;
      }
      if (vlst != void 0) {
        for (const v of vlst) {
          if (!key2count.has(v)) {
            key2count.set(v, 0);
          }
          key2count.set(v, key2count.get(v) + 1);
        }
      }
    }
    const lst = [...key2count];
    lst.sort((i, j) => j[1] - i[1]);
    const colorfunc = ordinal(schemeCategory20);
    mcset.categories = {};
    for (const [k, count] of lst) {
      mcset.categories[k] = {
        label: k,
        color: colorfunc(k)
      };
    }
  }
}
function getter_mcset_key(mcset, m) {
  if (mcset.altalleleinfo) {
    if (!m.altinfo) return ["no .altinfo"];
    const value = m.altinfo[mcset.altalleleinfo.key];
    if (value == void 0) {
      if (mcset.numericfilter) {
        return [null, [0]];
      }
      return [null, void 0];
    }
    let vlst = Array.isArray(value) ? value : [value];
    if (mcset.altalleleinfo.separator) {
      vlst = vlst[0].split(mcset.altalleleinfo.separator);
    }
    return [null, vlst];
  }
  if (mcset.locusinfo) {
    if (!m.info) return ["no .info"];
    const value = m.info[mcset.locusinfo.key];
    if (value == void 0) {
      if (mcset.numericfilter) {
        return [null, [0]];
      }
      return [null, void 0];
    }
    let vlst = Array.isArray(value) ? value : [value];
    if (mcset.locusinfo.separator) {
      vlst = vlst[0].split(mcset.locusinfo.separator);
    }
    return [null, vlst];
  }
  return ["no trigger"];
}
function legendmenu_vcfinfo(mcset, key, tk, block) {
  const tip2 = tk.vcfinfofilter.tip;
  tip2.clear();
  const thiskeyhidden = mcset.categoryhidden[key];
  tip2.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show alone').on("click", () => {
    tip2.hide();
    mcset.categoryhidden = {};
    for (const k in mcset.categories) {
      if (k != key) {
        mcset.categoryhidden[k] = 1;
      }
    }
    if (key != vcfnotannotated_label) {
      mcset.categoryhidden[vcfnotannotated_label] = 1;
    }
    dstkrender(tk, block);
  });
  if (thiskeyhidden) {
    tip2.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show').on("click", () => {
      tip2.hide();
      delete mcset.categoryhidden[key];
      dstkrender(tk, block);
    });
  } else {
    tip2.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&times;</div> hide').on("click", () => {
      tip2.hide();
      mcset.categoryhidden[key] = 1;
      dstkrender(tk, block);
    });
  }
  let hidenum = 0;
  for (const k in mcset.categoryhidden) {
    hidenum++;
  }
  if (hidenum > 1) {
    tip2.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show all').on("click", () => {
      tip2.hide();
      mcset.categoryhidden = {};
      dstkrender(tk, block);
    });
  }
}
function getter_pfrequency(m, tk) {
  if (!m.vcfid) return [".vcfid missing"];
  if (!m.sampledata) return [".sampledata missing"];
  const v = tk.ds.id2vcf[m.vcfid];
  if (!v) return ["no vcf"];
  if (!v.samples || v.samples.length == 0) return ["vcf no samples"];
  let count = 0;
  for (const s of m.sampledata) {
    if (!s.gtallref) count++;
  }
  return [null, count / v.samples.length];
}
function showlegend_populationfrequencyfilter(tk, block) {
  if (!tk.populationfrequencyfilter) return;
  for (const o of tk.populationfrequencyfilter.lst) {
    o.count = 0;
  }
  for (const m of tk.mlst) {
    const [err, f] = getter_pfrequency(m, tk);
    if (err) {
      continue;
    }
    for (const o of tk.populationfrequencyfilter.lst) {
      if (f < o.value) {
        o.count++;
      }
    }
  }
  tk.populationfrequencyfilter.holder.selectAll("*").remove();
  for (const o of tk.populationfrequencyfilter.lst) {
    const cell = tk.populationfrequencyfilter.holder.append("div").style("display", "inline-block").style("padding", "10px").attr("class", "sja_clb").on("click", () => {
      if (tk.populationfrequencyfilter.cutoff == o.value) {
        delete tk.populationfrequencyfilter.cutoff;
      } else {
        tk.populationfrequencyfilter.cutoff = o.value;
      }
      dstkrender(tk, block);
    });
    if (tk.populationfrequencyfilter.cutoff == o.value) {
      cell.style("border-bottom", "solid 2px #ccc").style("background-color", "#f1f1f1");
    }
    cell.append("div").style("display", "inline-block").attr("class", "sja_mcdot").style("padding", "1px 5px").style("background-color", "#ccc").style("color", "white").html(o.count > 1 ? o.count : "&nbsp;").style("margin-right", "5px");
    cell.append("span").text("< " + o.value);
  }
}
function showlegend_sampleattribute(tk, block) {
  if (!tk.ds || !tk.ds.cohort || !tk.ds.cohort.sampleattribute) return;
  if (!tk.ds.cohort.annotation) return ".ds.cohort.annotation missing";
  if (!tk.ds.cohort.key4annotation) return ".ds.cohort.key4annotation missing";
  const smat = tk.ds.cohort.sampleattribute;
  if (!smat.lst) return ".lst missing";
  if (!smat.holder) return ".holder missing";
  smat.holder.selectAll("*").remove();
  if (tk.mlst.length == 0) {
    return;
  }
  for (const attr of smat.lst) {
    if (!attr.k) return ".k missing for an attribute";
    if (!attr.hiddenvalues) attr.hiddenvalues = /* @__PURE__ */ new Set();
  }
  const runtimelst = [];
  if (tk.mlst[0].sampledata) {
    for (const attr of smat.lst) {
      let samplecount = 0;
      const value2count = /* @__PURE__ */ new Map();
      for (const m of tk.mlst) {
        if (!m.sampledata) continue;
        for (const s0 of m.sampledata) {
          const k4a = s0.sampleobj[tk.ds.cohort.key4annotation];
          if (!k4a) continue;
          const o = tk.ds.cohort.annotation[k4a];
          if (!o) continue;
          const value = o[attr.k];
          if (value == void 0) continue;
          samplecount++;
          if (!value2count.has(value)) {
            value2count.set(value, 0);
          }
          value2count.set(value, value2count.get(value) + 1);
        }
      }
      if (samplecount == 0) {
        continue;
      }
      runtimelst.push({
        samplecount,
        key: attr,
        lst: [...value2count].sort((a, b) => b[1] - a[1]).map((i) => {
          return { value: i[0], count: i[1] };
        })
      });
    }
  } else {
    for (const attr of smat.lst) {
      let samplecount = 0;
      const value2count = /* @__PURE__ */ new Map();
      for (const m of tk.mlst) {
        const k4a = m[tk.ds.cohort.key4annotation];
        if (!k4a) continue;
        const o = tk.ds.cohort.annotation[k4a];
        if (!o) continue;
        const value = o[attr.k];
        if (value == void 0) continue;
        samplecount++;
        if (!value2count.has(value)) {
          value2count.set(value, 0);
        }
        value2count.set(value, value2count.get(value) + 1);
      }
      if (samplecount == 0) {
        continue;
      }
      runtimelst.push({
        samplecount,
        key: attr,
        lst: [...value2count].sort((a, b) => b[1] - a[1]).map((i) => {
          return { value: i[0], count: i[1] };
        })
      });
    }
  }
  if (runtimelst.length == 0) {
    delete smat.runtimelst;
    return;
  }
  smat.runtimelst = runtimelst;
  const table = smat.holder.append("table").style("border-spacing", "5px");
  for (const attr of runtimelst) {
    const tr = table.append("tr");
    tr.append("td").style("color", "#858585").style("text-align", "right").text(attr.key.label || attr.key.k);
    const td = tr.append("td");
    for (const value of attr.lst) {
      const cell = td.append("div").style("display", "inline-block").style("padding", "5px").attr("class", "sja_clb").on("click", () => {
        smat.tip.showunder(cell.node());
        legendmenu_sampleattribute(value, attr, smat.tip, tk, block);
      });
      cell.append("div").style("display", "inline-block").attr("class", "sja_mcdot").style("padding", "1px 3px").style("background-color", "#858585").style("color", "white").html(value.count > 1 ? value.count : "&nbsp;").style("margin-right", "5px");
      const lab = cell.append("span").text(value.value);
      if (attr.key.hiddenvalues.has(value.value)) {
        lab.style("text-decoration", "line-through");
      }
    }
  }
  return null;
}
function legendmenu_sampleattribute(thisvalue, thisattr, tip2, tk, block) {
  tip2.clear();
  tip2.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show alone').on("click", () => {
    tip2.hide();
    for (const value of thisattr.lst) {
      thisattr.key.hiddenvalues.add(value.value);
    }
    thisattr.key.hiddenvalues.delete(thisvalue.value);
    dstkrender(tk, block);
  });
  if (thisattr.key.hiddenvalues.has(thisvalue.value)) {
    tip2.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show').on("click", () => {
      tip2.hide();
      thisattr.key.hiddenvalues.delete(thisvalue.value);
      dstkrender(tk, block);
    });
  } else {
    tip2.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&times;</div> hide').on("click", () => {
      tip2.hide();
      thisattr.key.hiddenvalues.add(thisvalue.value);
      dstkrender(tk, block);
    });
  }
  if (thisattr.key.hiddenvalues.size > 1) {
    tip2.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show all').on("click", () => {
      tip2.hide();
      thisattr.key.hiddenvalues.clear();
      dstkrender(tk, block);
    });
  }
}
function mlst_pretreat(tk, block, originhidden) {
  let nogenomicpos = 0;
  let nochr = 0;
  let unmapped = [];
  let usemlst = [];
  for (const m of tk.mlst) {
    delete m.__x;
    if (block.legend && block.legend.mclasses.has(m.class) && block.legend.mclasses.get(m.class).hidden) {
      continue;
    }
    if (block.legend && block.legend.morigins.has(m.origin) && block.legend.morigins.get(m.origin).hidden) {
      continue;
    }
    if (m.origin && originhidden.has(m.origin)) {
      continue;
    }
    if (block.gmmode == gmmode.protein && block.usegm.codingstart && block.usegm.codingstop) {
      if (m.pos < block.usegm.codingstart || m.pos > block.usegm.codingstop) continue;
    }
    if (tk.vcfinfofilter) {
      let hidden = false;
      for (const mcset of tk.vcfinfofilter.lst) {
        const [err, vlst] = getter_mcset_key(mcset, m);
        if (err) {
          continue;
        }
        const v2 = vlst == void 0 ? [vcfnotannotated_label] : vlst;
        if (mcset.numericCutoff != void 0) {
          const v3 = Number.parseFloat(v2[0]);
          if (Number.isNaN(v3)) {
            hidden = true;
            break;
          }
          if (mcset.numericCutoffSide == "<") {
            if (v3 >= mcset.numericCutoff) {
              hidden = true;
              break;
            }
          } else if (mcset.numericCutoffSide == ">") {
            if (v3 <= mcset.numericCutoff) {
              hidden = true;
              break;
            }
          }
        } else if (mcset.categoryhidden) {
          let onevaluenothidden = false;
          for (const v of v2) {
            if (!mcset.categoryhidden[v]) {
              onevaluenothidden = true;
              break;
            }
          }
          if (!onevaluenothidden) {
            hidden = true;
            break;
          }
        }
      }
      if (hidden) {
        continue;
      }
    }
    if (tk.populationfrequencyfilter && tk.populationfrequencyfilter.cutoff) {
      const [err, f] = getter_pfrequency(m, tk);
      if (err) {
      } else {
        if (f > tk.populationfrequencyfilter.cutoff) {
          continue;
        }
      }
    }
    if (tk.ds && tk.ds.cohort && tk.ds.cohort.annotation && tk.ds.cohort.key4annotation && tk.ds.cohort.sampleattribute && tk.ds.cohort.sampleattribute.runtimelst) {
      let hiddenattrcount = 0;
      for (const i of tk.ds.cohort.sampleattribute.runtimelst) {
        if (i.key && i.key.hiddenvalues) {
          hiddenattrcount += i.key.hiddenvalues.size;
        }
      }
      if (hiddenattrcount > 0) {
        if (m.sampledata) {
          let usesamples = 0;
          for (const s0 of m.sampledata) {
            if (!alleleInGenotypeStr(s0.genotype, m.alt)) {
              continue;
            }
            const k4a = s0.sampleobj[tk.ds.cohort.key4annotation];
            if (k4a) {
              const sanno = tk.ds.cohort.annotation[k4a];
              if (sanno) {
                let hidden = false;
                for (const attr of tk.ds.cohort.sampleattribute.runtimelst) {
                  const thisvalue = sanno[attr.key.k];
                  if (thisvalue != void 0) {
                    if (attr.key.hiddenvalues.has(thisvalue)) {
                      hidden = true;
                      break;
                    }
                  }
                }
                if (hidden) {
                  continue;
                }
              }
            }
            usesamples++;
          }
          if (usesamples == 0) {
            continue;
          }
        } else {
          const k4a = m[tk.ds.cohort.key4annotation];
          if (k4a) {
            const sanno = tk.ds.cohort.annotation[k4a];
            if (sanno) {
              let hidden = false;
              for (const attr of tk.ds.cohort.sampleattribute.runtimelst) {
                const thisvalue = sanno[attr.key.k];
                if (thisvalue != void 0) {
                  if (attr.key.hiddenvalues.has(thisvalue)) {
                    hidden = true;
                    break;
                  }
                }
              }
              if (hidden) {
                continue;
              }
            }
          }
        }
      }
    }
    if (!m.chr) {
      nochr++;
      continue;
    }
    if (!Number.isInteger(m.pos)) {
      nogenomicpos++;
      continue;
    }
    const hits = block.seekcoord(m.chr, m.pos);
    if (hits.length == 0) {
      unmapped.push(m);
      continue;
    }
    if (hits.length == 1) {
      m.__x = hits[0].x;
    } else {
      m.__x = hits[0].x;
    }
    if (m.__x < -1 || m.__x > block.width + 1) {
      continue;
    }
    usemlst.push(m);
  }
  const collectleftlabw = [];
  tk.tklabel.each(function() {
    collectleftlabw.push(this.getBBox().width);
  });
  if (usemlst.length == 0) {
    tk.label_mcount.text("");
  } else {
    tk.label_mcount.text(
      usemlst.length < tk.mlst.length ? usemlst.length + " of " + tk.mlst.length + " " + tk.itemlabelname + "s" : usemlst.length + " " + tk.itemlabelname + (usemlst.length > 1 ? "s" : "")
    ).each(function() {
      collectleftlabw.push(this.getBBox().width);
    });
  }
  if (tk.label_stratify) {
    for (const strat of tk.label_stratify) {
      let itemcount;
      if (strat.bycohort) {
        const set = /* @__PURE__ */ new Set();
        for (const m of usemlst) {
          let key = "";
          for (const level of tk.ds.cohort.levels) {
            const v = m[level.k];
            if (v) {
              key += v;
            }
          }
          set.add(key);
        }
        itemcount = set.size;
      } else {
        const set = /* @__PURE__ */ new Set();
        for (const m of usemlst) {
          let key = m[strat.attr1.k];
          if (!key) continue;
          if (strat.attr2) {
            const v2 = m[strat.attr2.k];
            if (v2) {
              key += v2;
            }
          }
          if (strat.attr3) {
            const v3 = m[strat.attr3.k];
            if (v3) {
              key += v3;
            }
          }
          set.add(key);
        }
        itemcount = set.size;
      }
      if (itemcount == 0) {
        strat.svglabel.text("");
      } else {
        strat.svglabel.text(itemcount + " " + strat.label + (itemcount > 1 ? "s" : "")).each(function() {
          collectleftlabw.push(this.getBBox().width);
        });
      }
    }
  }
  tk.leftLabelMaxwidth = Math.max(...collectleftlabw);
  if (nogenomicpos + nochr > 0) {
    block.tkerror(tk, nogenomicpos + nochr + " items have no chromosome or genomic position");
  }
  if (unmapped.length) {
    console.error(unmapped.length + " items not mapped to any region");
    for (const m of unmapped) console.log(m);
  }
  return usemlst;
}
function tkdata_update_x(tk, block) {
  for (const d of tk.data) {
    if (d.isbin) {
      let sumx = 0;
      for (const m of d.mlst) {
        const hits = block.seekcoord(m.chr, m.pos);
        if (m.usehitidx != void 0 && hits[m.usehitidx]) {
          sumx += hits[m.usehitidx].x;
        } else if (hits.length == 1) {
          sumx += hits[0].x;
        } else {
          console.log("cannot map item");
          console.log(m);
        }
      }
      d.x0 = sumx / d.mlst.length;
      d.x = d.x0 + (d.xoffset != void 0 ? d.xoffset : 0);
    } else {
      const hits = block.seekcoord(d.chr, d.pos);
      if (hits.length > 0) {
        d.x0 = hits[0].x;
        d.x = d.x0 + (d.xoffset != void 0 ? d.xoffset : 0);
      } else {
        console.log("cannot map group of item");
        console.log(d);
      }
    }
  }
}
function done_tknodata(tk, block) {
  tk.height_main = tk.toppad + block.labelfontsize + tk.bottompad;
  if (tk.label_mcount && tk.label_mcount.text().length > 0) {
    tk.height_main += tk.labyspace + block.labelfontsize;
  }
  if (tk.label_stratify) {
    for (const strat of tk.label_stratify) {
      if (strat.svglabel.text().length > 0) {
        tk.height_main += tk.labyspace + block.labelfontsize;
      }
    }
  }
  tk.glider.selectAll("*").remove();
  tk.leftaxis.selectAll("*").remove();
  if (tk.viewrangeupperlimit_above) {
    block.tkerror(tk, tk.name + ": zoom in under " + bplen(tk.viewrangeupperlimit) + " to view data");
  } else {
    let context;
    if (!tk.skewer.data || tk.skewer.data.length == 0) {
      if (block.pannedpx != void 0 || block.zoomedin == true) {
        context = "view range";
      } else if (block.usegm && block.gmmode != "genomic") {
        context = block.usegm.name || block.usegm.isoform;
      }
    }
    block.tkerror(tk, tk.name + ": no mutation in " + context);
  }
  if (tk.hlaachange) {
    hlaachange_addnewtrack(tk, block);
    delete tk.hlaachange;
  }
}
function may_print_stratifycountfromserver(dat, tk) {
  if (!dat.stratifycount) return;
  for (const [label, count] of dat.stratifycount) {
    const strat = tk.label_stratify.find((i) => i.label == label);
    if (!strat) {
      console.error("unknown strat label: " + label);
      continue;
    }
    strat.servercount = count;
  }
}

// src/block.legend.js
var tip = new Menu({ padding: "0px" });
function legend_newrow(block, label) {
  const tr = block.legend.holder.append("tr");
  const td0 = tr.append("td").text(label).style("padding-right", "10px").style("text-align", "right").style("color", "#555").style("border-right", "solid 1px " + block.legend.legendcolor);
  const td = tr.append("td");
  return [tr, td, td0];
}
function legend_mclass(block) {
  if (!block.legend) {
    return;
  }
  const hidden = /* @__PURE__ */ new Set();
  for (const [c, obj] of block.legend.mclasses) {
    if (obj.hidden) {
      hidden.add(c);
    }
  }
  const map = /* @__PURE__ */ new Map();
  for (const t of block.tklst) {
    if (t.hidden || t.type != tkt.ds) continue;
    if (!t.mlst) {
      continue;
    }
    for (const m of t.mlst) {
      if (m.class) {
        if (!map.has(m.class)) {
          map.set(m.class, { count: 0 });
        }
        map.get(m.class).count++;
      }
    }
  }
  const slst = [];
  for (const [c, obj] of map) {
    if (hidden.has(c)) {
      map.get(c).hidden = true;
    }
    slst.push({ key: c, count: obj.count });
  }
  block.legend.mclasses = map;
  if (map.size == 0) {
    block.legend.tr_mclass.style("display", "none");
    return;
  }
  block.legend.tr_mclass.style("display", "table-row");
  slst.sort((a, b) => b.count - a.count);
  block.legend.td_mclass.selectAll("*").remove();
  for (const e of slst) {
    const butt = block.legend.td_mclass.append("div").style("display", "inline-block").style("white-space", "nowrap").style("padding", block.legend.vpad + " 20px " + block.legend.vpad + " 0px").classed("sja_clb", true).on("click", () => {
      tip.clear();
      tip.showunder(butt.node());
      tip.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show alone').on("click", () => {
        tip.hide();
        block.pannedpx = void 0;
        for (const obj of block.legend.mclasses.values()) {
          obj.hidden = true;
        }
        block.legend.mclasses.get(e.key).hidden = false;
        for (const t of block.tklst) {
          if (!t.hidden && t.type == tkt.ds) {
            dstkrender(t, block);
          }
        }
      });
      if (block.legend.mclasses.get(e.key).hidden) {
        tip.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show').on("click", () => {
          tip.hide();
          block.pannedpx = void 0;
          block.legend.mclasses.get(e.key).hidden = false;
          for (const t of block.tklst) {
            if (!t.hidden && t.type == tkt.ds) {
              dstkrender(t, block);
            }
          }
        });
      } else {
        tip.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&times;</div> hide').on("click", () => {
          tip.hide();
          block.pannedpx = void 0;
          block.legend.mclasses.get(e.key).hidden = true;
          for (const t of block.tklst) {
            if (!t.hidden && t.type == tkt.ds) {
              dstkrender(t, block);
            }
          }
        });
      }
      if (hidden.size > 1) {
        tip.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show all').on("click", () => {
          tip.hide();
          block.pannedpx = void 0;
          for (const obj of block.legend.mclasses.values()) {
            obj.hidden = false;
          }
          for (const t of block.tklst) {
            if (!t.hidden && t.type == tkt.ds) {
              dstkrender(t, block);
            }
          }
        });
      }
      const div2 = tip.d.append("div").style("margin", "20px");
      div2.append("div").text(mclass[e.key].label.toUpperCase()).style("color", mclass[e.key].color).style("font-size", ".8em");
      div2.append("div").html(mclass[e.key].desc).style("color", "#858585").style("font-size", ".8em").style("width", "210px");
    });
    butt.append("div").style("display", "inline-block").style("background-color", mclass[e.key].color).style("margin-right", "5px").style("border-radius", "15px").style("padding", "4px 8px").style("color", "white").style("font-size", ".8em").text(e.count);
    const lab = butt.append("div").style("display", "inline-block").style("color", mclass[e.key].color).text(mclass[e.key].label);
    if (hidden.has(e.key)) {
      lab.style("text-decoration", "line-through");
    }
  }
}
function legend_morigin(block) {
  if (!block.legend) {
    return;
  }
  const hidden = /* @__PURE__ */ new Set();
  for (const [c, obj] of block.legend.morigins) {
    if (obj.hidden) {
      hidden.add(c);
    }
  }
  const map = /* @__PURE__ */ new Map();
  for (const t of block.tklst) {
    if (t.hidden || t.type != tkt.ds) continue;
    if (!t.mlst) {
      continue;
    }
    for (const m of t.mlst) {
      if (!m.origin) continue;
      if (!map.has(m.origin)) {
        let hidebydefault = false;
        if (morigin[m.origin] && morigin[m.origin].hidden) {
          hidebydefault = true;
          hidden.add(m.origin);
        }
        map.set(m.origin, { count: 0, hidden: hidebydefault });
      }
      map.get(m.origin).count++;
    }
  }
  const slst = [];
  for (const [c, obj] of map) {
    if (hidden.has(c)) {
      map.get(c).hidden = true;
    }
    slst.push({ key: c, count: obj.count });
  }
  block.legend.morigins = map;
  if (map.size == 0) {
    block.legend.tr_morigin.style("display", "none");
    return;
  }
  block.legend.tr_morigin.style("display", "table-row");
  slst.sort((a, b) => b.count - a.count);
  block.legend.td_morigin.selectAll("*").remove();
  for (const e of slst) {
    const butt = block.legend.td_morigin.append("div").style("display", "inline-block").style("white-space", "nowrap").style("padding", block.legend.vpad + " 20px " + block.legend.vpad + " 0px").classed("sja_clb", true).on("click", () => {
      tip.clear();
      tip.showunder(butt.node());
      tip.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show alone').on("click", () => {
        tip.hide();
        block.pannedpx = void 0;
        for (const obj of block.legend.morigins.values()) {
          obj.hidden = true;
        }
        block.legend.morigins.get(e.key).hidden = false;
        morigin[e.key].hidden = false;
        for (const t of block.tklst) {
          if (!t.hidden && t.type == tkt.ds) {
            dstkrender(t, block);
          }
        }
      });
      if (block.legend.morigins.get(e.key).hidden) {
        tip.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show').on("click", () => {
          tip.hide();
          block.pannedpx = void 0;
          block.legend.morigins.get(e.key).hidden = false;
          morigin[e.key].hidden = false;
          for (const t of block.tklst) {
            if (!t.hidden && t.type == tkt.ds) {
              dstkrender(t, block);
            }
          }
        });
      } else {
        tip.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&times;</div> hide').on("click", () => {
          tip.hide();
          block.pannedpx = void 0;
          block.legend.morigins.get(e.key).hidden = true;
          for (const t of block.tklst) {
            if (!t.hidden && t.type == tkt.ds) {
              dstkrender(t, block);
            }
          }
        });
      }
      if (hidden.size > 1) {
        tip.d.append("div").attr("class", "sja_menuoption").html('<div style="display:inline-block;width:25px">&#10003;</div> show all').on("click", () => {
          tip.hide();
          block.pannedpx = void 0;
          for (const obj of block.legend.morigins.values()) {
            obj.hidden = false;
          }
          for (const t of block.tklst) {
            if (!t.hidden && t.type == tkt.ds) {
              dstkrender(t, block);
            }
          }
        });
      }
      const div2 = tip.d.append("div").style("margin", "20px");
      div2.append("div").text(morigin[e.key].label.toUpperCase()).style("color", morigin[e.key].color).style("font-size", ".8em");
      div2.append("div").html(morigin[e.key].desc).style("color", "#858585").style("font-size", ".8em").style("width", "210px");
    });
    butt.append("svg").style("margin-right", "5px").attr("width", 19).attr("height", 19).html(morigin[e.key].legend);
    const lab = butt.append("div").style("display", "inline-block").style("color", "#858585").text(morigin[e.key].label + ", " + e.count);
    if (hidden.has(e.key)) {
      lab.style("text-decoration", "line-through");
    }
  }
}

export {
  itemtable,
  runtimeattr_snvindel,
  runtimeattr_trunc,
  runtimeattr_del,
  runtimeattr_itd,
  runtimeattr_sv,
  block_sunburst_default,
  dstkload,
  dstkrender,
  skewer_flip,
  settle_glyph,
  fold_glyph,
  legend_newrow,
  legend_mclass,
  legend_morigin
};
//# sourceMappingURL=chunk-TWAXFI6R.js.map
