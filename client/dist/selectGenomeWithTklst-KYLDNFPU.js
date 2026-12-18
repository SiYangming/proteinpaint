import {
  addGeneSearchbox,
  first_genetrack_tolist
} from "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import {
  Menu
} from "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import "./chunk-X342RRJA.js";
import {
  contigNameNoChr2
} from "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// src/selectGenomeWithTklst.js
var tip = new Menu({ padding: "" });
var variantFlankingSize = 60;
async function init(arg, holder, genomes) {
  holder.style("margin", "40px 20px 20px 20px");
  const formdiv = holder.append("div");
  formdiv.append("p").text("To launch view, press ENTER at gene search.").style("opacity", 0.3);
  const blockholder = holder.append("div");
  const genomeselect = addGenomeSelect(formdiv, genomes).on("change", makeGeneSearch);
  let coordInput, genome;
  const geneInputSpan = formdiv.append("span").style("margin-left", "10px");
  const submitBtn = formdiv.append("button").style("display", "none").style("margin-top", "20px").style("padding", "10px 15px").style("border-radius", "30px").text("Launch ProteinPaint").on("click", submit);
  makeGeneSearch();
  function makeGeneSearch() {
    geneInputSpan.selectAll("*").remove();
    const s = genomeselect.node();
    genome = genomes[s.options[s.selectedIndex].innerHTML];
    const opt = {
      genome,
      tip,
      row: geneInputSpan,
      allowVariant: true,
      /* only show submit button if valid coord is found
      this is deal with a defect with genesearch.js
      that pasting coordinate in <input> without hitting enter
      will not trigger coord parsing
      */
      callback: () => submitBtn.style("display", "block")
    };
    coordInput = addGeneSearchbox(opt);
  }
  async function submit() {
    try {
      formdiv.remove();
      const par = {
        nobox: 1,
        genome,
        holder: blockholder,
        tklst: arg.selectGenomeWithTklst
      };
      const ci = coordInput;
      if (ci.chr) {
        const [nocount, hascount] = contigNameNoChr2(genome, [ci.chr]);
        if (nocount + hascount == 0) throw "Invalid chromosome name: " + ci.chr;
        const chr = nocount ? "chr" + ci.chr : ci.chr;
        if (Number.isInteger(ci.pos)) {
          if (!ci.ref) throw "Reference allele missing from variant string";
          if (!ci.alt) throw "Alternative allele missing from variant string";
          par.chr = chr;
          par.start = ci.pos - variantFlankingSize;
          par.stop = ci.pos + variantFlankingSize;
          for (const tk of par.tklst) {
            if (tk.type == "bam") {
              tk.variants = [
                {
                  chr,
                  pos: ci.pos - 1,
                  // convert 1-based to 0-based
                  ref: ci.ref,
                  alt: ci.alt
                }
              ];
            }
          }
        } else {
          if (!Number.isInteger(ci.start) || !Number.isInteger(ci.stop)) throw "non-integer start/stop";
          par.chr = chr;
          par.start = ci.start;
          par.stop = ci.stop;
        }
      } else {
        const d = genome.defaultcoord;
        par.chr = d.chr;
        par.start = d.start;
        par.stop = d.stop;
      }
      first_genetrack_tolist(genome, par.tklst);
      const _ = await import("./block-6L77HXPY.js");
      new _.Block(par);
    } catch (e) {
      window.alert(e.message || e);
    }
  }
}
function addGenomeSelect(div, genomes) {
  const select = div.append("select");
  for (const gn in genomes) {
    select.append("option").text(gn);
  }
  return select;
}
export {
  init
};
//# sourceMappingURL=selectGenomeWithTklst-KYLDNFPU.js.map
