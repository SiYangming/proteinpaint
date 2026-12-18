import {
  first_genetrack_tolist,
  gmlst2loci
} from "./chunk-WUBUTTA3.js";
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
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// plots/plot.ssgq.js
async function plotSingleSampleGenomeQuantification(termdbConfig, dslabel, queryKey, sample, holder, genomeObj, geneName, showError = true) {
  const loadingDiv = holder.append("div").text("Loading...");
  try {
    const data = await getSingleSampleGenomeQuantification(termdbConfig, dslabel, queryKey, sample, genomeObj);
    await renderSingleSampleGenomeQuantification(
      termdbConfig,
      dslabel,
      queryKey,
      sample,
      data,
      holder,
      genomeObj,
      geneName
    );
    loadingDiv.remove();
    return true;
  } catch (e) {
    if (showError) loadingDiv.text("Error: " + (e.message || e));
    else loadingDiv.remove();
    return false;
  }
}
async function getSingleSampleGenomeQuantification(termdbConfig, dslabel, queryKey, sample, genomeObj) {
  if (typeof termdbConfig?.queries?.singleSampleGenomeQuantification != "object")
    throw "termdbConfig.queries.singleSampleGenomeQuantification{} missing, cannot plot";
  const q = termdbConfig.queries.singleSampleGenomeQuantification[queryKey];
  if (!q) throw "invalid queryKey";
  if (typeof sample != "object") throw "sample{} not object";
  if (typeof genomeObj != "object") throw "genomeObj{} not object";
  const body = {
    genome: genomeObj.name,
    dslabel,
    devicePixelRatio: window.devicePixelRatio > 1 ? window.devicePixelRatio : 1,
    singleSampleGenomeQuantification: { dataType: queryKey, sample: sample[q.sample_id_key] }
  };
  const data = await dofetch3("termdb/mds3", { body });
  if (data.error) throw data.error;
  return data;
}
async function renderSingleSampleGenomeQuantification(termdbConfig, dslabel, queryKey, sample, data, holder, genomeObj, geneName) {
  const q = termdbConfig.queries.singleSampleGenomeQuantification[queryKey];
  const q2 = termdbConfig.queries.singleSampleGbtk?.[q.singleSampleGbtk];
  holder.append("div").attr("data-testid", "sjpp_ssgq_sandbox").text(q.description || queryKey);
  if (q2) {
    holder.append("div").attr("data-testid", "sjpp_ssgq_intro_text").text(`Click a chromosomal position to zoom in and view ${q2.description || q.singleSampleGbtk}`);
  }
  const img = holder.append("img").attr("data-testid", "sjpp_ssgq_img").attr("width", data.canvasWidth).attr("height", data.canvasHeight).attr("src", data.src);
  if (!q2) return;
  let bb;
  if (geneName) {
    const geneData = await dofetch3("genelookup", {
      body: { genome: genomeObj.name, input: geneName, deep: 1 }
    });
    if (geneData.error) throw geneData.error;
    if (geneData.gmlst && geneData.gmlst.length) {
      const locs = gmlst2loci(geneData.gmlst);
      const chr = locs[0].chr;
      const start = Math.max(0, locs[0].start - (locs[0].stop - locs[0].start));
      const chrLen = data.chrLst.filter((c) => c.chr == chr)[0].chrLen;
      const stop = Math.min(chrLen, locs[0].stop + (locs[0].stop - locs[0].start));
      bb = await plotSingleSampleGbtk(dslabel, sample, holder, genomeObj, q, q2, chr, start, stop);
    }
  }
  img.on("click", async (event) => {
    const x = event.offsetX - data.xoff;
    let chr, chrLen, position;
    for (const c of data.chrLst) {
      if (c.xStart <= x && c.xStop >= x) {
        chr = c.chr;
        chrLen = c.chrLen;
        position = Math.ceil(c.chrLen / (c.xStop - c.xStart) * (x - c.xStart));
        break;
      }
    }
    if (!chr) return;
    const start = Math.max(0, position - 5e5), stop = Math.min(position + 5e5, chrLen);
    if (bb) {
      bb.jump_1basedcoordinate({ chr, start, stop });
      return;
    }
    bb = await plotSingleSampleGbtk(dslabel, sample, holder, genomeObj, q, q2, chr, start, stop);
  });
}
async function plotSingleSampleGbtk(dslabel, sample, holder, genomeObj, q, q2, chr, start, stop) {
  const body = {
    genome: genomeObj.name,
    dslabel,
    singleSampleGbtk: { dataType: q.singleSampleGbtk, sample: sample[q2.sample_id_key] }
  };
  const d2 = await dofetch3("termdb/mds3", { body });
  if (!d2.path) return;
  const tklst = [
    {
      type: "bigwig",
      name: sample[q2.sample_id_key],
      file: d2.path,
      height: 100,
      scale: { min: q2.min, max: q2.max },
      pcolor: q.positiveColor,
      ncolor: q.negativeColor
    }
  ];
  first_genetrack_tolist(genomeObj, tklst);
  const bb = new (await import("./block-6L77HXPY.js")).Block({
    genome: genomeObj,
    holder: holder.append("div"),
    nobox: true,
    tklst,
    chr,
    start,
    stop
  });
  return bb;
}
export {
  getSingleSampleGenomeQuantification,
  plotSingleSampleGenomeQuantification,
  renderSingleSampleGenomeQuantification
};
//# sourceMappingURL=plot.ssgq-KPYVS54F.js.map
