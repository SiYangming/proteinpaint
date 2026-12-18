import {
  select_default
} from "./chunk-I6Y4O3RR.js";

// plots/matrix/matrix.labelSpans.ts
function getTranslateX(transform) {
  if (!transform) return NaN;
  const match = /translate\(\s*(-?[\d.]+)/.exec(transform);
  return match ? Number(match[1]) : NaN;
}
var SPANCLS = "sjpp-matrix-label-span";
var SPANSELECTOR = `.${SPANCLS}`;
var SPANLABELPAD = 3;
function setRelatedSamples(grp) {
  grp.relatedSamples = {};
  if (!grp.lst?.length) return;
  const reorderedByAncestor = /* @__PURE__ */ new Set();
  const lstCopy = new Set(grp.lst);
  let currentRelated = [];
  for (const s of grp.lst) {
    if (reorderedByAncestor.has(s)) continue;
    reorderedByAncestor.add(s);
    lstCopy.delete(s);
    currentRelated = [s];
    if (s._ref_?.ancestors) {
      for (const a of s._ref_.ancestors) {
        const id = a.ancestor_id;
        for (const c of lstCopy) {
          if (c._ref_?.ancestors?.[0]?.ancestor_id === id) {
            reorderedByAncestor.add(c);
            lstCopy.delete(c);
            currentRelated.push(c);
          }
        }
        if (currentRelated.length > 1) grp.relatedSamples[id] = currentRelated;
      }
    }
  }
  grp.lst = [...reorderedByAncestor];
}
function getSortSamplesByAncestry(self) {
  return (a, b) => {
    const aid = a._ref_.ancestors?.[0]?.ancestor_id;
    const bid = b._ref_.ancestors?.[0]?.ancestor_id;
    if (!aid && !bid) return 0;
    if (!aid) return 1;
    if (!bid) return -1;
    const alen = self.samplesByAncestorId.get(aid)?.size;
    const blen = self.samplesByAncestorId.get(bid)?.size;
    if (!alen && !blen) return 0;
    if (!alen) return 1;
    if (!blen) return -1;
    const aa = a._ref_.ancestors || [];
    const bb = b._ref_.ancestors || [];
    if (aa.length > bb.length) return -1;
    if (aa.length < bb.length) return 1;
    for (const [i, a2] of Object.entries(aa)) {
      if (a2.ancestor_id < bb[i].ancestor_id) return -1;
      if (a2.ancestor_id > bb[i].ancestor_id) return 1;
    }
    return 0;
  };
}
function trackLabelSpanData(lab, side, direction, text, relatedSamplesByAncestorId) {
  if (side.prefix !== "sample") return;
  if (!lab.row?._ref_?.ancestors) return;
  const gTransform = side.attr.labelGTransform(lab);
  const gx = getTranslateX(gTransform);
  for (const a of lab.row._ref_.ancestors) {
    const id = a.ancestor_id;
    if (id === void 0 || id === null) continue;
    let entry = relatedSamplesByAncestorId.get(id);
    if (!entry) {
      entry = {
        ancestor_id: id,
        ancestor_name: a.ancestor_name,
        //row: lab.row,
        transform: gTransform,
        samples: [],
        startX: gx,
        endX: gx,
        maxTextLengthByAncestorDistance: {},
        direction,
        distance: a.distance
      };
      relatedSamplesByAncestorId.set(id, entry);
    }
    entry.samples.push(lab.row);
    if (a.distance > entry.distance) entry.distance = a.distance;
    if (!Number.isNaN(gx)) {
      if (Number.isNaN(entry.startX) || gx < entry.startX) entry.startX = gx;
      if (Number.isNaN(entry.endX) || gx > entry.endX) entry.endX = gx;
    }
    const textBox = text.node()?.getBBox() || { width: 0 };
    const m = entry.maxTextLengthByAncestorDistance;
    if (!m[a.distance] || textBox.width > m[a.distance]) m[a.distance] = textBox.width;
  }
}
function renderLabelSpans(relatedSamplesByAncestorId, side, d) {
  const relatedSamples = [...relatedSamplesByAncestorId.values()].filter((r) => r.samples.length > 1);
  side.box.selectAll(SPANSELECTOR).remove();
  const groups = side.box.selectAll(SPANSELECTOR).data(relatedSamples).enter().append("g").attr("class", SPANCLS).attr("transform", (r) => r.transform);
  const layoutByEntry = /* @__PURE__ */ new Map();
  groups.each(function(r) {
    const box = select_default(this).append("text").text(r.ancestor_name ?? r.ancestor_id).node()?.getBBox() || { width: 0, height: 0 };
    const availableWidth = getSpanWidth(r, d) + d.colw;
    const horizontal = box.width <= availableWidth;
    layoutByEntry.set(r, { horizontal, verticalExtent: horizontal ? box.height : box.width });
  });
  const lineOffsetByLevel = getLineOffsetByLevel(relatedSamples, layoutByEntry);
  groups.each(function(r) {
    const isTop = getDirection(r, side) === "top";
    const level = (r.distance || 1) - 1;
    const y = isTop ? -lineOffsetByLevel[level] : lineOffsetByLevel[level];
    const xw = getSpanWidth(r, d);
    const g = select_default(this);
    g.insert("line", "text").attr("x1", -d.colw + 5).attr("x2", xw + 1).attr("y1", y).attr("y2", y).attr("stroke", "#000").attr("stroke-width", 1);
    const textY = y + (isTop ? -SPANLABELPAD : SPANLABELPAD);
    const text = g.select("text").attr("transform", null);
    if (layoutByEntry.get(r)?.horizontal) {
      text.attr("text-anchor", "middle").attr("dominant-baseline", isTop ? "auto" : "hanging").attr("transform", `translate(${xw / 2},${textY})`);
    } else {
      text.attr("text-anchor", isTop ? "start" : "end").attr("dominant-baseline", "auto").attr("transform", `translate(${xw / 2},${textY})rotate(-90)`);
    }
  });
}
function getDirection(d, side) {
  return side.direction ?? d.direction;
}
function getSpanWidth(r, d) {
  const w = r.endX - r.startX;
  return Number.isFinite(w) && w > 0 ? w : d.colw * (r.samples.length - 1);
}
function getLineOffsetByLevel(relatedSamples, layoutByEntry) {
  const sampleLabelExtent = Math.max(
    0,
    ...relatedSamples.map((r) => Math.max(0, ...Object.values(r.maxTextLengthByAncestorDistance).map(Number)))
  );
  const maxLabelExtentByLevel = {};
  for (const r of relatedSamples) {
    const level = (r.distance || 1) - 1;
    const ext = layoutByEntry.get(r)?.verticalExtent || 0;
    if (!(level in maxLabelExtentByLevel) || ext > maxLabelExtentByLevel[level]) maxLabelExtentByLevel[level] = ext;
  }
  const offsetByLevel = {};
  let extent = sampleLabelExtent;
  for (const level of Object.keys(maxLabelExtentByLevel).map(Number).sort((a, b) => a - b)) {
    offsetByLevel[level] = extent + SPANLABELPAD;
    extent = offsetByLevel[level] + SPANLABELPAD + maxLabelExtentByLevel[level];
  }
  return offsetByLevel;
}

export {
  SPANSELECTOR,
  setRelatedSamples,
  getSortSamplesByAncestry,
  trackLabelSpanData,
  renderLabelSpans
};
//# sourceMappingURL=chunk-C2MCQZWH.js.map
