import {
  linear
} from "./chunk-HYACCC2S.js";
import {
  pointer_default
} from "./chunk-I6Y4O3RR.js";

// src/block.locusHeatmap.ts
var annW = 12;
var annBarW = 40;
var annPartsW = 60;
var defaultStatRowHeight = 40;
var statGap = 4;
var linkageHeight = 60;
var intervalHeight = 10;
var intervalGap = 6;
var modelGap = 18;
var modelH = 10;
var MAX_LABEL = 140;
function initLocusHeatmapRows(tk) {
  const r = tk.rows ||= {};
  const g = tk.glider.append("g");
  r.statistics = { ...r.statistics, g: g.append("g"), height: 0 };
  r.heatmap = { height: 0, ...r.heatmap, g: g.append("g"), leftG: tk.gleft.append("g"), rightG: tk.gright.append("g") };
  r.heatmap.leftWidth = 0;
  r.linkage = { ...r.linkage, g: g.append("g"), height: 0 };
}
function locusHeatmapHeight(tk) {
  const r = tk.rows || {};
  return (r.statistics?.height || 0) + (r.heatmap?.height || 0) + (r.linkage?.height || 0);
}
function renderLocusHeatmap(tk, block, data) {
  if (!tk.rows?.heatmap?.g) initLocusHeatmapRows(tk);
  const { statistics, heatmap, linkage } = tk.rows;
  for (const g of [statistics.g, heatmap.g, linkage.g, heatmap.leftG, heatmap.rightG]) g.selectAll("*").remove();
  const nc = data.cols.length, nr = data.rows.length;
  delete heatmap.highlight;
  if (!nc || !nr) {
    statistics.height = heatmap.height = linkage.height = heatmap.leftWidth = 0;
    return 0;
  }
  const stats = data.stats || [];
  const statRowHeight = statistics.rowHeight || defaultStatRowHeight;
  const y1 = stats.length ? stats.length * (statRowHeight + statGap) : data.annotations?.length ? 16 : 0;
  heatmap.height ||= 300;
  const y2 = y1 + heatmap.height;
  const cw = block.width / nc, rh = heatmap.height / nr;
  const leftLabel = (y, text, size = 11) => heatmap.leftG.append("text").attr("x", block.tkleftlabel_xshift).attr("y", y).attr("text-anchor", "end").attr("dominant-baseline", "central").attr("font-size", size).text(text);
  stats.forEach((s, k) => {
    const g = statistics.g.append("g").attr("transform", `translate(0,${k * (statRowHeight + statGap)})`);
    const sy = linear().domain(s.domain).range([statRowHeight, 0]).clamp(true);
    const base = sy(0);
    g.append("line").attr("x2", block.width).attr("y1", base).attr("y2", base).attr("stroke", "#ccc");
    (s.bars || []).forEach((b, i) => {
      if (!b) return;
      g.append("rect").attr("x", i * cw + (cw > 3 ? 1 : 0)).attr("y", Math.min(base, sy(b.v))).attr("width", cw > 3 ? cw - 2 : cw).attr("height", Math.abs(sy(b.v) - base)).attr("fill", b.color).attr("fill-opacity", b.opacity ?? 1);
    });
    if (s.fill)
      s.fill.values[0].forEach((a, i) => {
        const b = s.fill.values[1][i];
        if (a === null || b === null || b === void 0 || a == b) return;
        g.append("rect").attr("x", i * cw).attr("y", sy(Math.max(a, b))).attr("width", cw).attr("height", Math.abs(sy(a) - sy(b))).attr("fill", s.fill.colors[b > a ? 1 : 0]).attr("fill-opacity", 0.35);
      });
    for (const l of s.lines || []) {
      let d = "", pen = "M";
      l.values.forEach((v, i) => {
        if (v === null) return pen = "M";
        if (pen == "M" && (l.values[i + 1] ?? null) === null) d += `M${i * cw},${sy(v)}h${cw}`;
        else d += `${pen}${(i + 0.5) * cw},${sy(v)}`;
        pen = "L";
      });
      g.append("path").attr("d", d).attr("fill", "none").attr("stroke", l.color).attr("stroke-width", 1.5);
    }
    leftLabel(
      k * (statRowHeight + statGap) + statRowHeight / 2 + (k ? 0 : 6),
      `${s.label} (${s.domain[0]} to ${s.domain[1]})`
    );
  });
  const canvas = document.createElement("canvas");
  canvas.width = nc;
  canvas.height = nr;
  const ctx = canvas.getContext("2d");
  data.cols.forEach(
    (c, i) => c.values.forEach((v, j) => {
      ctx.fillStyle = v === null ? data.missingColor : data.color(v);
      ctx.fillRect(i, j, 1, 1);
    })
  );
  const image = (g, c, x, width) => g.append("image").attr("href", c.toDataURL()).attr("x", x).attr("y", y1).attr("width", width).attr("height", heatmap.height).attr("preserveAspectRatio", "none").style("image-rendering", "pixelated");
  image(heatmap.g, canvas, 0, block.width);
  if (rh >= 9) data.rows.forEach((name, j) => leftLabel(y1 + (j + 0.5) * rh, name, Math.min(11, rh)));
  else (data.note || []).forEach((text, i) => leftLabel(Math.max(y1, 16) + 8 + i * 14, text));
  let labelBottom = 0;
  let ax = 0;
  for (const a of data.annotations || []) {
    const w = a.parts ? annPartsW : a.widths ? annBarW : annW;
    const c = document.createElement("canvas");
    c.width = a.parts ? 240 : w;
    c.height = nr;
    const actx = c.getContext("2d");
    if (a.parts)
      a.parts.forEach((row, j) => {
        let x = 0;
        for (const p of row) {
          actx.fillStyle = p.color;
          actx.fillRect(Math.round(x * c.width), j, Math.max(1, Math.round(p.width * c.width)), 1);
          x += p.width;
        }
      });
    else
      (a.colors || []).forEach((color, j) => {
        actx.fillStyle = color;
        actx.fillRect(0, j, a.widths ? Math.max(1, Math.round(a.widths[j] * w)) : w, 1);
      });
    image(heatmap.rightG, c, ax, w);
    const text = heatmap.rightG.append("text").attr("transform", `translate(${ax + annW / 2},${y2 + 4}) rotate(90)`).attr("dominant-baseline", "central").attr("font-size", 10);
    fitLabel(text.node(), a.label, MAX_LABEL);
    labelBottom = Math.max(labelBottom, 4 + text.node().getComputedTextLength() + 4);
    text.append("title").text(a.label);
    ax += w + 3;
  }
  const rightWidth = Math.max(ax, ...(data.models || []).filter((m) => m.rows.length).map((m) => m.rightWidth || 0));
  if (rightWidth + 10 > block.rightheadw) {
    block.rightheadw = rightWidth + 10;
    block.blocksetw();
  }
  for (const row of data.rowBreaks || [])
    for (const [g, width] of [
      [heatmap.g, block.width],
      [heatmap.rightG, ax]
    ])
      g.append("line").attr("x2", width).attr("y1", y1 + row * rh).attr("y2", y1 + row * rh).attr("stroke", "white").attr("stroke-width", 2);
  const lines = data.cols.map(
    (c, i) => c.x === void 0 ? null : linkage.g.append("line").attr("x1", (i + 0.5) * cw).attr("y1", y2 + 2).attr("x2", c.x).attr("y2", y2 + linkageHeight + (c.dy || 0)).attr("stroke", "#999").attr("stroke-width", 0.5)
  );
  const outline = heatmap.g.append("rect").attr("width", cw).attr("height", y2).attr("fill", "none").attr("stroke", "#000").attr("pointer-events", "none").attr("display", "none");
  const highlight = (col) => {
    outline.attr("x", col * cw).attr("display", col < 0 ? "none" : null);
    lines.forEach((l, i) => l?.attr("stroke", i == col ? "#000" : "#999").attr("stroke-width", i == col ? 1.5 : 0.5));
  };
  heatmap.highlight = highlight;
  const at = (event) => {
    const [mx, my] = pointer_default(event, heatmap.g.node());
    return [
      Math.min(nc - 1, Math.max(0, Math.floor(mx / cw))),
      my < y1 ? -1 : Math.min(nr - 1, Math.floor((my - y1) / rh))
    ];
  };
  heatmap.g.append("rect").attr("width", block.width).attr("height", y2).attr("fill", "transparent").on("mousemove", (event) => {
    event.stopPropagation();
    const [col, row] = at(event);
    highlight(col);
    data.onHover?.(event, col, row);
  }).on("mouseout", () => {
    highlight(-1);
    data.onOut?.();
  }).on("click", (event) => data.onClick?.(...at(event)));
  let below = 0;
  if (data.intervals) {
    const iv = data.intervals;
    const iy = y2 + linkageHeight + intervalGap;
    leftLabel(iy + intervalHeight / 2, iv.label);
    linkage.g.append("line").attr("x2", block.width).attr("y1", iy + intervalHeight / 2).attr("y2", iy + intervalHeight / 2).attr("stroke", "#eee");
    iv.items.forEach((it, i) => {
      const x0 = Math.max(0, Math.min(it.x0, it.x1)), x1 = Math.min(block.width, Math.max(it.x0, it.x1));
      if (x1 < 0 || x0 > block.width) return;
      const w = Math.max(2, x1 - x0);
      linkage.g.append("rect").attr("x", x1 - x0 < 2 ? (x0 + x1) / 2 - 1 : x0).attr("y", iy).attr("width", w).attr("height", intervalHeight).attr("fill", it.color).attr("stroke", it.stroke || null).attr("stroke-width", it.stroke ? 1 : null).style("cursor", iv.onHover ? "default" : null).on("mouseover", (event) => iv.onHover?.(event, i)).on("mouseout", () => iv.onOut?.());
    });
    below = intervalGap + intervalHeight + 2;
  }
  const linkageTop = Math.max(linkageHeight + below, labelBottom);
  let modelsHeight = 0;
  const clip = (x0, x1) => {
    const a = Math.max(0, Math.min(x0, x1)), b = Math.min(block.width, Math.max(x0, x1));
    return b < 0 || a > block.width ? null : [a, Math.max(1, b - a)];
  };
  for (const m of data.models || []) {
    if (!m.rows.length) continue;
    const header = m.headerHeight ?? modelGap;
    const top = y2 + linkageTop + modelsHeight + header;
    leftLabel(top - 9, m.label);
    m.rows.forEach((r, i) => {
      const y = top + i * m.rowHeight, cy = y + m.rowHeight / 2;
      const row = linkage.g.append("g");
      const line = clip(r.line[0], r.line[1]);
      if (line)
        row.append("line").attr("x1", line[0]).attr("x2", line[0] + line[1]).attr("y1", cy).attr("y2", cy).attr("stroke", r.color);
      const box = (e, h) => {
        const c = clip(e[0], e[1]);
        if (c)
          row.append("rect").attr("x", c[0]).attr("y", cy - h / 2).attr("width", c[1]).attr("height", h).attr("fill", r.color);
        return c;
      };
      for (const e of r.exons) box(e, r.coding ? modelH - 2 * Math.ceil(modelH / 5) : modelH);
      const coding = (r.coding || []).map((e) => box(e, modelH)).filter((c) => c);
      if (r.strand) {
        const ex = r.exons.map((e) => clip(e[0], e[1])).filter((c) => c).sort((a, b) => a[0] - b[0]);
        const introns = ex.slice(1).map((e, k) => [ex[k][0] + ex[k][1], e[0]]);
        chevrons(row, introns, cy, r.strand, r.color);
        chevrons(
          row,
          coding.map((c) => [c[0], c[0] + c[1]]),
          cy,
          r.strand,
          "white"
        );
      }
      leftLabel(cy, r.label, 10).style("user-select", "text").style("cursor", "text").on("mousedown", (event) => event.stopPropagation());
      if (m.right) m.right(heatmap.rightG.append("g").attr("transform", `translate(0,${y})`), i);
      row.append("rect").attr("y", y).attr("width", block.width).attr("height", m.rowHeight).attr("fill", "transparent").on("mouseover", (event) => m.onHover?.(event, i)).on("mouseout", () => m.onOut?.());
    });
    modelsHeight += header + m.rows.length * m.rowHeight;
  }
  statistics.height = y1;
  linkage.height = linkageTop + modelsHeight;
  heatmap.leftWidth = heatmap.leftG.node().getBBox().width;
  tk.leftLabelMaxwidth = Math.max(tk.leftLabelMaxwidth || 0, heatmap.leftWidth);
  return locusHeatmapHeight(tk);
}
function chevrons(g, spans, y, strand, color) {
  const h = modelH - 4, w = h / 2, gap = h / 2, pad = 2;
  let d = "";
  for (const [x0, x1] of spans) {
    const len = x1 - x0;
    const n = Math.floor((len - pad * 2) / (w + gap));
    if (n < 1) continue;
    let x = x0 + (len - n * (w + gap) + gap) / 2;
    for (let i = 0; i < n; i++, x += w + gap)
      d += strand == "+" ? `M${x},${y - h / 2}L${x + w},${y}L${x},${y + h / 2}` : `M${x + w},${y - h / 2}L${x},${y}L${x + w},${y + h / 2}`;
  }
  if (d) g.append("path").attr("d", d).attr("fill", "none").attr("stroke", color).attr("stroke-width", 1);
}
function fitLabel(node, label, px) {
  node.textContent = label;
  for (let n = label.length - 1; n > 0 && node.getComputedTextLength() > px; n--)
    node.textContent = label.slice(0, n) + "\u2026";
}

export {
  initLocusHeatmapRows,
  locusHeatmapHeight,
  renderLocusHeatmap
};
//# sourceMappingURL=chunk-VPTR5Z4J.js.map
