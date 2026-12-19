import {
  chordDirected,
  ribbonArrow
} from "./chunk-BUXMLAOU.js";
import {
  arc
} from "./chunk-ACEQJICQ.js";
import {
  lab
} from "./chunk-FDENPSA2.js";

// plots/lrChord/chord.ts
var LINEAGE_COLORS = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17", "#6a4ce2", "#ec4647"];
var EXTRA_LINEAGE_COLOR = "#8c8c8c";
var SUBTYPE_LIGHTNESS_RANGE = 30;
function getGroupColors(dsGroups) {
  const colors = /* @__PURE__ */ new Map();
  const lineages = dsGroups.filter((g) => !g.parent);
  for (const [i, g] of lineages.entries()) colors.set(g.name, g.color || LINEAGE_COLORS[i] || EXTRA_LINEAGE_COLOR);
  for (const lineage of lineages) {
    const subtypes = dsGroups.filter((g) => g.parent == lineage.name);
    for (const [i, g] of subtypes.entries()) {
      if (g.color) {
        colors.set(g.name, g.color);
        continue;
      }
      const c = lab(colors.get(lineage.name));
      const step = subtypes.length > 1 ? i / (subtypes.length - 1) - 0.5 : 0;
      c.l = Math.max(30, Math.min(85, c.l - step * SUBTYPE_LIGHTNESS_RANGE));
      colors.set(g.name, c.formatHex());
    }
  }
  return colors;
}
function getChordGroups(sampleGroups, dsGroups, level) {
  const colors = getGroupColors(dsGroups);
  const inSample = new Map(sampleGroups.map((g) => [g.name, g]));
  const known = new Set(dsGroups.map((g) => g.name));
  const all = [...dsGroups, ...sampleGroups.filter((g) => !known.has(g.name))];
  const toGroup = (g) => ({
    name: g.name,
    label: g.label || g.name,
    color: colors.get(g.name) || EXTRA_LINEAGE_COLOR,
    cells: inSample.get(g.name).cells,
    ...g.parent ? { parent: g.parent } : {}
  });
  const groups = [];
  const leftOut = [];
  for (const lineage of all.filter((g) => !g.parent)) {
    if (!inSample.has(lineage.name)) continue;
    const subtypes = all.filter((g) => g.parent == lineage.name);
    if (level == "lineage" || !subtypes.length) {
      groups.push(toGroup(lineage));
      continue;
    }
    const present = subtypes.filter((g) => inSample.has(g.name));
    if (present.length) groups.push(...present.map(toGroup));
    else leftOut.push(lineage.label || lineage.name);
  }
  return { groups, leftOut };
}
function getChordPairs(data, groups, filter = {}) {
  const names = new Set(groups.map((g) => g.name));
  const pairs = /* @__PURE__ */ new Map();
  for (const r of data.rows) {
    if (!names.has(r.source) || !names.has(r.target)) continue;
    const interaction = data.interactions[r.interaction];
    if (filter.pathway && interaction?.pathway != filter.pathway) continue;
    if (filter.annotation && interaction?.annotation != filter.annotation) continue;
    const key = r.source + "	" + r.target;
    let pair = pairs.get(key);
    if (!pair) pairs.set(key, pair = { source: r.source, target: r.target, count: 0, weight: 0, rows: [] });
    pair.count++;
    pair.weight += r.prob;
    pair.rows.push(r);
  }
  return [...pairs.values()];
}
function getFilterOptions(data, groups) {
  const names = new Set(groups.map((g) => g.name));
  const pathways = /* @__PURE__ */ new Set();
  const annotations = /* @__PURE__ */ new Set();
  for (const r of data.rows) {
    if (!names.has(r.source) || !names.has(r.target)) continue;
    const interaction = data.interactions[r.interaction];
    if (interaction?.pathway) pathways.add(interaction.pathway);
    if (interaction?.annotation) annotations.add(interaction.annotation);
  }
  const sorted = (s) => [...s].sort((a, b) => a.localeCompare(b));
  return { pathways: sorted(pathways), annotations: sorted(annotations) };
}
function getChordMatrix(groups, pairs, measure) {
  const index = new Map(groups.map((g, i) => [g.name, i]));
  const matrix = groups.map(() => groups.map(() => 0));
  for (const p of pairs) {
    const i = index.get(p.source);
    const j = index.get(p.target);
    if (i === void 0 || j === void 0) continue;
    matrix[i][j] = p[measure];
  }
  return matrix;
}
function getGroupTotals(group, pairs) {
  const t = { sentCount: 0, sentWeight: 0, receivedCount: 0, receivedWeight: 0 };
  for (const p of pairs) {
    if (p.source == group) {
      t.sentCount += p.count;
      t.sentWeight += p.weight;
    }
    if (p.target == group) {
      t.receivedCount += p.count;
      t.receivedWeight += p.weight;
    }
  }
  return t;
}
function formatValue(v) {
  if (v == 0) return "0";
  return Math.abs(v) < 1e-3 ? v.toExponential(1) : String(Number(v.toPrecision(3)));
}
var ARC_THICKNESS_RATIO = 0.07;
var LABEL_FONT_SIZE = 12;
function drawChord(svg, opts) {
  const { groups, pairs, measure, radius } = opts;
  const margin = opts.margin ?? (opts.labels ? getLabelMargin(groups) : 2);
  const size = 2 * (radius + margin);
  svg.attr("width", size).attr("height", size).attr("viewBox", `${-size / 2} ${-size / 2} ${size} ${size}`);
  svg.selectAll("*").remove();
  const outer = radius;
  const inner = radius - Math.max(4, radius * ARC_THICKNESS_RATIO);
  const matrix = getChordMatrix(groups, pairs, measure);
  const layout = chordDirected().padAngle(Math.min(0.04, Math.PI * 0.6 / Math.max(1, groups.length))).sortSubgroups((a, b) => b - a)(matrix);
  const pairOf = new Map(pairs.map((p) => [p.source + "	" + p.target, p]));
  const ribbon = ribbonArrow().radius(inner - 2).padAngle(1 / inner).headRadius(Math.max(3, radius * 0.05));
  const ribbons = svg.append("g").attr("data-testid", "sjpp-lrchord-ribbons").selectAll("path").data(
    layout.map((c) => ({ chord: c, pair: pairOf.get(groups[c.source.index].name + "	" + groups[c.target.index].name) })).filter((d) => d.pair)
  ).enter().append("path").attr("d", (d) => ribbon(d.chord)).attr("fill", (d) => groups[d.chord.source.index].color).attr("fill-opacity", 0.65).attr("stroke", "#fff").attr("stroke-width", pairs.length <= 30 ? 1 : pairs.length <= 100 ? 0.5 : 0);
  const arc2 = arc().innerRadius(inner).outerRadius(outer);
  const drawn = layout.groups.filter((g) => g.value > 0);
  const arcs = svg.append("g").attr("data-testid", "sjpp-lrchord-arcs").selectAll("g").data(drawn.map((g) => ({ arc: g, group: groups[g.index], index: g.index }))).enter().append("g");
  arcs.append("path").attr("d", (d) => arc2(d.arc)).attr("fill", (d) => d.group.color);
  if (opts.labels) {
    arcs.append("text").each(function(d) {
      const angle = (d.arc.startAngle + d.arc.endAngle) / 2;
      const flip = angle > Math.PI;
      this.setAttribute(
        "transform",
        `rotate(${angle * 180 / Math.PI - 90}) translate(${outer + 6},0)${flip ? " rotate(180)" : ""}`
      );
      this.setAttribute("text-anchor", flip ? "end" : "start");
    }).attr("dy", "0.35em").attr("font-size", LABEL_FONT_SIZE).attr("fill", "#191919").text((d) => d.group.label);
  }
  let [width, height] = [size, size];
  if (opts.labels && opts.margin === void 0) {
    const box = svg.node().getBBox?.();
    if (box?.width && box?.height) {
      const pad = 4;
      width = Math.ceil(box.width + 2 * pad);
      height = Math.ceil(box.height + 2 * pad);
      svg.attr("width", width).attr("height", height).attr("viewBox", `${box.x - pad} ${box.y - pad} ${width} ${height}`);
    }
  }
  const hasArc = new Set(drawn.map((g) => g.index));
  return {
    arcs,
    ribbons,
    withoutArc: groups.filter((_, i) => !hasArc.has(i)).map((g) => g.label),
    width,
    height
  };
}
function getLabelMargin(groups) {
  const longest = Math.max(0, ...groups.map((g) => g.label.length));
  return Math.min(220, 14 + Math.ceil(longest * LABEL_FONT_SIZE * 0.6));
}

export {
  getChordGroups,
  getChordPairs,
  getFilterOptions,
  getGroupTotals,
  formatValue,
  drawChord
};
//# sourceMappingURL=chunk-UIAOGI7P.js.map
