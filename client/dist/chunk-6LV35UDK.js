import {
  first_genetrack_tolist
} from "./chunk-ACEQJICQ.js";
import {
  escapeHtml
} from "./chunk-MYV2MMQH.js";
import {
  clearsMinDeltaBeta
} from "./chunk-2DGBNLMN.js";

// plots/dmr/viewModel/DmrViewModel.ts
var CCRE_TRACK_NAME = "ENCODE cCREs";
var MASKED_COLOR = "#aaaaaa";
var signed = (v) => `${(v ?? 0) >= 0 ? "+" : ""}${(v ?? 0).toFixed(3)}`;
var BELOW_FLOOR_COLOR = "#d9d9d9";
var DmrViewModel = class {
  constructor(dmrResult, config, genomeObj, queryChr, queryStart, queryStop) {
    const { settings } = config;
    const dmrBedItems = this.makeDmrBedItems(dmrResult, settings);
    const sigCpgBedItems = this.makeSigCpgBedItems(dmrResult, settings, queryChr, queryStart, queryStop);
    const xRange = (queryStop ?? 0) - (queryStart ?? 0);
    const loess = dmrResult.diagnostic?.loess;
    const showLoess = !!(loess && loess.group1_fitted.length > 0 && loess.group2_fitted.length > 0);
    const showDots = xRange <= settings.dmr.maxLoessRegion;
    const betaTrackResult = dmrResult.diagnostic ? this.renderBetaTrack(
      dmrResult.diagnostic,
      config,
      settings.dmr.blockWidth,
      showLoess,
      showDots,
      queryStart,
      queryStop
    ) : void 0;
    this.viewData = {
      tklst: this.buildTrackList(dmrBedItems, sigCpgBedItems, genomeObj, betaTrackResult?.img),
      legendRows: this.buildLegendData(
        config,
        dmrResult.dmrs,
        dmrResult.maskedDmrs || [],
        sigCpgBedItems,
        showLoess,
        showDots,
        betaTrackResult?.showCi ?? false
      ),
      diagnostic: dmrResult.diagnostic,
      dmrs: dmrResult.dmrs,
      dmrBedItems,
      showLoess,
      showDots,
      notes: this.buildNotes(config, dmrResult, showDots)
    };
  }
  /* Plain sentences for what the view cannot say by color alone: why a DMR is gray, and when to zoom.
  A gray DMR with significant CpGs under it otherwise reads as a contradiction. */
  buildNotes(config, dmrResult, showDots) {
    const notes = [];
    const floor = config.settings.dmr.minDeltaBeta || 0;
    const below = dmrResult.dmrs.filter((d) => !clearsMinDeltaBeta(d.delta_beta_mean, floor));
    if (below.length) {
      const g1 = config.group1Name || "group 1";
      const g2 = config.group2Name || "group 2";
      const one = below.length == 1;
      let text = `Light gray: ${one ? "a DMR" : `${below.length} DMRs`} that DMRcate called, but where methylation barely changes between the groups (${one ? `\u0394\u03B2 ${signed(below[0].delta_beta_mean)}` : "each"} under the volcano's minimum of ${floor}), so the volcano does not count ${one ? "it" : "them"}.`;
      const d = config.readDepth;
      if (d && Math.min(d.control, d.case) > 0 && Math.max(d.control, d.case) / Math.min(d.control, d.case) > 1.5) {
        const [deep, shallow, dv, sv] = d.case > d.control ? [g2, g1, d.case, d.control] : [g1, g2, d.control, d.case];
        text += ` In this comparison ${deep} has ${(dv / sv).toFixed(1)}\xD7 the reads per CpG of ${shallow} (${dv.toFixed(
          2
        )} vs ${sv.toFixed(2)}). DMRcate compares ratios of methylated to unmethylated reads, which shift with read depth, so a depth difference alone can produce a call like this, and its CpGs show as significant below.`;
      }
      notes.push(text);
    }
    const masked = dmrResult.maskedDmrs || [];
    if (masked.length) {
      const by = [...new Set(masked.flatMap((m) => m.maskedBy))].join(", ").toLowerCase() || "an artifact-prone region";
      notes.push(
        `Dark gray: ${masked.length == 1 ? "a DMR" : `${masked.length} DMRs`} in ${by}, where reads from near-identical copies of the sequence can mix and the methylation measured can be wrong, so the volcano does not count ${masked.length == 1 ? "it" : "them"}.`
      );
    }
    if (!showDots) notes.push("Zoom in to see per-CpG dots.");
    if (!config.scanChromosomes?.length)
      notes.push(
        "This view was saved before region views were opened from a DMR scan. Its DMRs come from DMRcate run over the whole genome at default settings, with no minimum CpG count or Min \u0394\u03B2, so they can differ from those it showed when saved. Open the region from a DMR scan to match the scan."
      );
    return notes;
  }
  buildTrackList(dmrBedItems, sigCpgBedItems, genomeObj, betaTrackImg) {
    const tklst = [];
    first_genetrack_tolist(genomeObj, tklst);
    const ccre = (genomeObj?.tracks || []).find((t) => t.name == CCRE_TRACK_NAME);
    if (ccre) tklst.push(structuredClone(ccre));
    tklst.push({ type: "bedj", name: "DMRs", bedItems: dmrBedItems });
    tklst.push({ type: "bedj", name: "Sig. CpGs", bedItems: sigCpgBedItems });
    if (betaTrackImg) {
      tklst.push({
        type: "bigwig",
        name: "Per-CpG Means",
        height: 150,
        imgData: betaTrackImg
      });
    }
    return tklst;
  }
  buildLegendData(config, dmrs, masked, sigCpgBedItems, showLoess, showDots, showCi) {
    const { colors } = config.settings.dmr;
    const g1 = config.group1Name || "Group 1";
    const g2 = config.group2Name || "Group 2";
    const meansItems = [];
    if (showDots) {
      meansItems.push({ text: `${g1} (control)`, color: colors.group1 }, { text: `${g2} (case)`, color: colors.group2 });
    }
    if (showLoess) {
      const ciLabel = showCi ? " + 95% CI" : "";
      meansItems.push(
        { text: `${g1} LOESS trend${ciLabel}`, color: colors.group1, style: showCi ? "shaded" : "dashed" },
        { text: `${g2} LOESS trend${ciLabel}`, color: colors.group2, style: showCi ? "shaded" : "dashed" }
      );
    }
    const rows = [{ label: "Per-CpG Means", items: meansItems }];
    const floor = config.settings.dmr.minDeltaBeta || 0;
    const counted = dmrs.filter((d) => clearsMinDeltaBeta(d.delta_beta_mean, floor));
    const hasHyper = counted.some((d) => d.direction === "hyper");
    const hasHypo = counted.some((d) => d.direction === "hypo");
    const below = dmrs.length > counted.length;
    if (hasHyper || hasHypo || below || masked.length) {
      const items = [];
      if (hasHyper) items.push({ text: "Hypermethylated", color: colors.hyper });
      if (hasHypo) items.push({ text: "Hypomethylated", color: colors.hypo });
      if (below)
        items.push({ text: `Methylation change below ${floor}: not counted (see note)`, color: BELOW_FLOOR_COLOR });
      if (masked.length)
        items.push({ text: "In an artifact-prone region: not counted (see note)", color: MASKED_COLOR });
      rows.push({ label: "DMR", items });
    }
    if (sigCpgBedItems.length) {
      const items = [];
      const hasHyperCpg = sigCpgBedItems.some((b) => b.color === colors.hyper);
      const hasHypoCpg = sigCpgBedItems.some((b) => b.color === colors.hypo);
      if (hasHyperCpg) items.push({ text: "Hyper (FDR sig.)", color: colors.hyper });
      if (hasHypoCpg) items.push({ text: "Hypo (FDR sig.)", color: colors.hypo });
      rows.push({ label: "Sig. CpGs", items });
    }
    return rows;
  }
  /**
   * Draw the per-CpG means scatter plot as SVG and return it as a data URI for the bigwig
   * imgData track. SVG rather than a canvas PNG so the block's Export SVG keeps it as vector
   * (block.svg.js inlines it) and it stays sharp at any zoom.
   */
  renderBetaTrack(diagnostic, config, blockWidth, showLoess, showDots, queryStart, queryStop) {
    const { probes } = diagnostic;
    if (!probes.positions.length) return void 0;
    const { minProbesForCi } = config.settings.dmr;
    const colors = Object.fromEntries(
      Object.entries(config.settings.dmr.colors).map(([k, v]) => [k, escapeHtml(v)])
    );
    const r = Number(config.settings.dmr.dotRadius);
    const dotRadius = Number.isFinite(r) && r > 0 ? r : 4;
    const width = blockWidth;
    const height = 150;
    const xMin = queryStart ?? probes.positions[0];
    const xMax = queryStop ?? probes.positions[probes.positions.length - 1];
    const xRange = xMax - xMin || 1;
    const scaleX = (val) => +((val - xMin) / xRange * width).toFixed(1);
    const scaleY = (val) => +(height - Math.max(0, Math.min(1, val)) * height).toFixed(1);
    const parts = [];
    let showCi = false;
    if (showLoess && diagnostic.loess) {
      const { loess } = diagnostic;
      const firstProbePos = probes.positions[0];
      const lastProbePos = probes.positions[probes.positions.length - 1];
      showCi = probes.positions.length >= minProbesForCi;
      for (const [fitted, ciLower, ciUpper, color] of [
        [loess.group1_fitted, loess.group1_ci_lower, loess.group1_ci_upper, colors.group1],
        [loess.group2_fitted, loess.group2_ci_lower, loess.group2_ci_upper, colors.group2]
      ]) {
        if (!fitted.length) continue;
        const lPos = loess.positions;
        let iStart = 0;
        let iEnd = lPos.length - 1;
        while (iStart < lPos.length && lPos[iStart] < firstProbePos) iStart++;
        while (iEnd >= 0 && lPos[iEnd] > lastProbePos) iEnd--;
        if (iStart > iEnd) continue;
        const line = (ys, from, to) => {
          const pts = [];
          const step = from <= to ? 1 : -1;
          for (let i = from; i != to + step; i += step) pts.push(`${scaleX(lPos[i])},${scaleY(ys[i])}`);
          return pts.join(" ");
        };
        if (showCi) {
          const band = `${line(ciUpper, iStart, iEnd)} ${line(ciLower, iEnd, iStart)}`;
          parts.push(`<polygon points="${band}" fill="${color}" fill-opacity="0.12"/>`);
        }
        const dash = showCi ? "" : ' stroke-dasharray="6 4"';
        parts.push(
          `<polyline points="${line(
            fitted,
            iStart,
            iEnd
          )}" fill="none" stroke="${color}" stroke-opacity="0.8" stroke-width="2"${dash}/>`
        );
      }
    }
    if (showDots) {
      for (let i = 0; i < probes.positions.length; i++) {
        const x = scaleX(probes.positions[i]);
        const alpha = probes.sig[i] ? 0.85 : 0.3;
        for (const [m, color] of [
          [probes.mean_group1[i], colors.group1],
          // Group 1 (control)
          [probes.mean_group2[i], colors.group2]
          // Group 2 (case)
        ]) {
          if (m != null)
            parts.push(`<circle cx="${x}" cy="${scaleY(m)}" r="${dotRadius}" fill="${color}" fill-opacity="${alpha}"/>`);
        }
      }
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${parts.join(
      ""
    )}</svg>`;
    return { img: { minv: 0, maxv: 1, src: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg) }, showCi };
  }
  makeDmrBedItems(dmrResult, settings) {
    const floor = settings.dmr.minDeltaBeta || 0;
    const items = dmrResult.dmrs.map((dmr) => {
      if (!clearsMinDeltaBeta(dmr.delta_beta_mean, floor))
        return {
          chr: dmr.chr,
          start: dmr.start,
          stop: dmr.stop,
          color: BELOW_FLOOR_COLOR,
          name: `\u0394\u03B2 ${signed(dmr.delta_beta_mean)}, under ${floor}: not counted`
        };
      const negLog = -Math.log10(Math.max(dmr.min_smoothed_fdr, 1e-300));
      const alpha = Math.round(Math.min(255, Math.max(50, negLog / 10 * 255)));
      const hex = alpha.toString(16).padStart(2, "0");
      const base = dmr.direction === "hyper" ? settings.dmr.colors.hyper : settings.dmr.colors.hypo;
      return {
        chr: dmr.chr,
        start: dmr.start,
        stop: dmr.stop,
        color: base + hex,
        name: `\u0394\u03B2 ${signed(dmr.delta_beta_mean)}, ${dmr.no_cpgs} CpGs`
      };
    });
    for (const d of dmrResult.maskedDmrs || [])
      items.push({
        chr: d.chr,
        start: d.start,
        stop: d.stop,
        color: MASKED_COLOR,
        name: `masked: ${d.maskedBy.join(", ").toLowerCase() || "artifact-prone region"}`
      });
    return items;
  }
  makeSigCpgBedItems(dmrResult, settings, chr, queryStart, queryStop) {
    const diag = dmrResult.diagnostic;
    if (!diag) return [];
    const { probes } = diag;
    const items = [];
    const minDeltaBeta = 0.05;
    for (let i = 0; i < probes.positions.length; i++) {
      if (!probes.sig[i]) continue;
      const pos = probes.positions[i];
      if (queryStart != null && queryStop != null && (pos < queryStart || pos > queryStop)) continue;
      const mg1 = probes.mean_group1[i];
      const mg2 = probes.mean_group2[i];
      if (mg1 == null || mg2 == null) continue;
      const deltaBeta = mg2 - mg1;
      if (Math.abs(deltaBeta) < minDeltaBeta) continue;
      const color = deltaBeta >= 0 ? settings.dmr.colors.hyper : settings.dmr.colors.hypo;
      items.push({ chr, start: pos, stop: pos + 1, color });
    }
    return items;
  }
};

export {
  CCRE_TRACK_NAME,
  DmrViewModel
};
//# sourceMappingURL=chunk-6LV35UDK.js.map
