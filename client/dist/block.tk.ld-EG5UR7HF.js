import {
  showLDlegend
} from "./chunk-XRYCFRWP.js";
import {
  legend_newrow
} from "./chunk-TWAXFI6R.js";
import "./chunk-V2OJLJSK.js";
import "./chunk-CHZW26V2.js";
import "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import {
  dofetch3
} from "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import {
  rgb_default
} from "./chunk-BD2KF65J.js";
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
  const scale = rgb_default("white", "red");
  showLDlegend(tk.legend.div, scale);
}
export {
  loadTk
};
//# sourceMappingURL=block.tk.ld-EG5UR7HF.js.map
