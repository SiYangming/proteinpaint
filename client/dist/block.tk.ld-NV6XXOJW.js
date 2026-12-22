import {
  showLDlegend
} from "./chunk-WW2CBI2Q.js";
import {
  legend_newrow
} from "./chunk-WJWUJZGW.js";
import "./chunk-V2OJLJSK.js";
import "./chunk-OKKOJ2PM.js";
import "./chunk-JGWOEWVB.js";
import "./chunk-DG5GNQSU.js";
import "./chunk-FTRQE7MV.js";
import "./chunk-AHPCXZV3.js";
import "./chunk-BJT3DRV6.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import {
  dofetch3
} from "./chunk-QCLZ5DUA.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-O3WSBXEW.js";
import "./chunk-PTSFZXIV.js";
import "./chunk-2DGBNLMN.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-P4TS6YMS.js";
import {
  rgb2 as rgb
} from "./chunk-FDENPSA2.js";
import "./chunk-HS5PO5ZQ.js";

// src/block.tk.ld.js
async function loadTk(tk, block) {
  if (tk.uninitiated) {
    makeTk(tk, block);
  }
  block.tkcloakon(tk);
  try {
    const arg = {
      genome: block.genome.name,
      file: tk.file,
      rglst: block.tkarg_rglst(tk),
      width: block.width,
      devicePixelRatio: window.devicePixelRatio > 1 ? window.devicePixelRatio : 1
    };
    const data = await dofetch3("tkld", { method: "POST", body: arg });
    if (data.error) throw data.error;
    tk.rglstG.selectAll("*").remove();
    let tkheight = 0;
    for (const r of data.rglst) {
      const g = tk.rglstG.append("g");
      if (r.rangetoobig) {
        r.text_rangetoobig = g.append("text").text(r.rangetoobig).attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("x", r.width / 2);
        tkheight = Math.max(tkheight, 50);
        continue;
      }
      if (r.img) {
        g.append("image").attr("width", r.width).attr("height", r.img.height).attr("xlink:href", r.img.src);
        tkheight = Math.max(tkheight, r.img.height);
        continue;
      }
    }
    tk.height_main = tk.toppad + tkheight + tk.bottompad;
    block.tkcloakoff(tk, {});
  } catch (e) {
    tk.height_main = 50;
    block.tkcloakoff(tk, { error: e.message || e });
  }
  block.block_setheight(tk);
}
function makeTk(tk, block) {
  delete tk.uninitiated;
  tk.rglstG = tk.glider.append("g");
  const [tr, td] = legend_newrow(block, tk.name);
  tk.tr_legend = tr;
  tk.legend = {
    div: td.append("div")
  };
  tk.legend.div.html("LD r<sup>2</sup>");
  const scale = rgb("white", "red");
  showLDlegend(tk.legend.div, scale);
}
export {
  loadTk
};
//# sourceMappingURL=block.tk.ld-NV6XXOJW.js.map
