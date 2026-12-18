import {
  font,
  getdomaintypes,
  to_svg
} from "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import "./chunk-OTH5U3FT.js";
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
  mds3tkMclass,
  morigin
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

// dom/htmlToSvg.ts
var NS = "http://www.w3.org/2000/svg";
var skipTags = /* @__PURE__ */ new Set(["INPUT", "SELECT", "BUTTON", "TEXTAREA", "IMG", "SCRIPT", "STYLE"]);
function htmlToSvg(root) {
  const g = document.createElementNS(NS, "g");
  const defs = g.appendChild(document.createElementNS(NS, "defs"));
  const box = root.getBoundingClientRect();
  let width = 0, height = 0, gradients = 0;
  walk(root, 1);
  if (!defs.childNodes.length) defs.remove();
  return { g, width, height };
  function walk(el, parentOpacity) {
    if (skipTags.has(el.tagName)) return;
    const cs = getComputedStyle(el);
    if (cs.display == "none" || cs.visibility == "hidden") return;
    const opacity = parentOpacity * Number(cs.opacity);
    if (!opacity) return;
    const r = el.getBoundingClientRect();
    if (el instanceof SVGSVGElement) {
      if (!r.width || !r.height) return;
      const c = el.cloneNode(true);
      c.setAttribute("x", String(r.left - box.left));
      c.setAttribute("y", String(r.top - box.top));
      c.setAttribute("width", String(r.width));
      c.setAttribute("height", String(r.height));
      add(withOpacity(c, opacity), r);
      return;
    }
    if (r.width && r.height) {
      const fill = background(cs);
      const stroke = border(cs);
      if (fill || stroke) {
        const rect = document.createElementNS(NS, "rect");
        rect.setAttribute("x", String(r.left - box.left));
        rect.setAttribute("y", String(r.top - box.top));
        rect.setAttribute("width", String(r.width));
        rect.setAttribute("height", String(r.height));
        rect.setAttribute("fill", fill || "none");
        if (stroke) {
          rect.setAttribute("stroke", stroke.color);
          rect.setAttribute("stroke-width", String(stroke.width));
        }
        add(withOpacity(rect, opacity), r);
      }
    }
    for (const n of el.childNodes) {
      if (n.nodeType == Node.TEXT_NODE) text(n, cs, opacity);
      else if (n.nodeType == Node.ELEMENT_NODE) walk(n, opacity);
    }
  }
  function text(n, cs, opacity) {
    const s = n.textContent || "";
    if (!s.trim()) return;
    const range = document.createRange();
    const lines = /* @__PURE__ */ new Map();
    for (const m of s.matchAll(/\S+/g)) {
      range.setStart(n, m.index);
      range.setEnd(n, m.index + m[0].length);
      const r = range.getBoundingClientRect();
      if (!r.width) continue;
      const key = Math.round(r.top);
      if (!lines.has(key)) lines.set(key, { left: r.left, top: r.top, bottom: r.bottom, words: [] });
      const line = lines.get(key);
      line.left = Math.min(line.left, r.left);
      line.words.push(m[0]);
      width = Math.max(width, r.right - box.left);
      height = Math.max(height, r.bottom - box.top);
    }
    const size = parseFloat(cs.fontSize);
    for (const line of lines.values()) {
      const t = document.createElementNS(NS, "text");
      t.setAttribute("x", String(line.left - box.left));
      t.setAttribute("y", String((line.top + line.bottom) / 2 - box.top + size * 0.35));
      t.setAttribute("font-family", cs.fontFamily);
      t.setAttribute("font-size", cs.fontSize);
      if (cs.fontWeight != "400" && cs.fontWeight != "normal") t.setAttribute("font-weight", cs.fontWeight);
      if (cs.fontStyle != "normal") t.setAttribute("font-style", cs.fontStyle);
      const [color, alpha] = colorAndAlpha(cs.color);
      t.setAttribute("fill", color);
      if (alpha < 1) t.setAttribute("fill-opacity", String(alpha));
      t.textContent = line.words.join(" ");
      g.appendChild(withOpacity(t, opacity));
    }
  }
  function background(cs) {
    const img = cs.backgroundImage;
    if (img.startsWith("linear-gradient(")) {
      const colors = img.match(/rgba?\([^)]*\)/g) || [];
      if (colors.length) {
        const id = `htmlToSvg-gradient-${Date.now()}-${gradients++}`;
        const lg = defs.appendChild(document.createElementNS(NS, "linearGradient"));
        lg.setAttribute("id", id);
        const across = /to (right|left)/.test(img);
        const reverse = /to (left|top)/.test(img);
        lg.setAttribute("x2", across ? "1" : "0");
        lg.setAttribute("y2", across ? "0" : "1");
        const stops = reverse ? [...colors].reverse() : colors;
        stops.forEach((c, i) => {
          const stop = lg.appendChild(document.createElementNS(NS, "stop"));
          stop.setAttribute("offset", String(stops.length > 1 ? i / (stops.length - 1) : 0));
          const [color2, alpha2] = colorAndAlpha(c);
          stop.setAttribute("stop-color", color2);
          if (alpha2 < 1) stop.setAttribute("stop-opacity", String(alpha2));
        });
        return `url(#${id})`;
      }
    }
    const [color, alpha] = colorAndAlpha(cs.backgroundColor);
    if (!alpha) return;
    return alpha < 1 ? color.replace("rgb(", "rgba(").replace(")", `,${alpha})`) : color;
  }
  function border(cs) {
    const sides = ["Top", "Right", "Bottom", "Left"];
    const w = sides.map((s) => parseFloat(cs[`border${s}Width`]));
    const c = sides.map((s) => cs[`border${s}Color`]);
    const style = sides.map((s) => cs[`border${s}Style`]);
    if (!w[0] || style.some((s) => s == "none") || w.some((x) => x != w[0]) || c.some((x) => x != c[0])) return;
    if (!colorAndAlpha(c[0])[1]) return;
    return { color: c[0], width: w[0] };
  }
  function add(e, r) {
    g.appendChild(e);
    width = Math.max(width, r.right - box.left);
    height = Math.max(height, r.bottom - box.top);
  }
}
function withOpacity(e, opacity) {
  if (opacity < 1) e.setAttribute("opacity", String(opacity));
  return e;
}
function colorAndAlpha(css) {
  const m = css.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/);
  if (!m) return [css, css == "transparent" ? 0 : 1];
  return [`rgb(${m[1]},${m[2]},${m[3]})`, m[4] === void 0 ? 1 : Number(m[4])];
}

// src/block.svg.js
var ypad = 20;
var xpad = 2;
var rowh = 20;
var rowpad = 3;
var fontsize = 16;
function block_svg_default(block, opts = {}) {
  for (const tk of block.tklst) {
    if (tk.config_handle) tk.config_handle.text("");
    if (tk.label_close) tk.label_close.text("");
  }
  const oldheight = block.totalheight();
  let newheight;
  const [h1, g1] = proteindomain(block, oldheight + ypad);
  const [h2, g2] = mclassorigin(block, oldheight + ypad);
  newheight = oldheight + ypad + Math.max(h1, h2) + ypad;
  const oldwidth = block.svg.attr("width");
  const legend = opts.legend ? legendSvg(block) : null;
  if (legend) {
    legend.g.setAttribute("transform", `translate(${xpad},${newheight})`);
    block.svg.node().appendChild(legend.g);
    newheight += legend.height + ypad;
    if (legend.width + xpad > Number(oldwidth)) block.svg.attr("width", legend.width + xpad);
  }
  block.svg.attr("height", newheight);
  const lst = [];
  if (block.usegm && block.usegm.name) lst.push(block.usegm.name);
  if (block.usegm && block.usegm.isoform) lst.push(block.usegm.isoform);
  const svgClone = block.svg.node().cloneNode(true);
  inlineSvgImages(svgClone);
  to_svg(block.svg.node(), lst.length ? lst.join("_") : "screenshot", { svgClone });
  for (const tk of block.tklst) {
    if (tk.config_handle) tk.config_handle.text("CONFIG");
    if (tk.label_close) tk.label_close.text("Close");
  }
  if (g1) g1.remove();
  if (g2) g2.remove();
  if (legend) {
    legend.g.remove();
    block.svg.attr("width", oldwidth);
  }
  block.svg.attr("height", oldheight);
}
function legendSvg(block) {
  const table = block.legend?.holder?.node();
  if (!table) return null;
  const folded = table.parentNode;
  const display = folded.style.display;
  folded.style.display = "";
  try {
    const legend = htmlToSvg(table);
    return legend.height ? legend : null;
  } finally {
    folded.style.display = display;
  }
}
var inlineElements = /* @__PURE__ */ new Set(["svg", "circle", "polyline", "polygon"]);
var inlineAttributes = /* @__PURE__ */ new Set([
  "xmlns",
  "width",
  "height",
  "viewBox",
  "cx",
  "cy",
  "r",
  "points",
  "fill",
  "fill-opacity",
  "stroke",
  "stroke-opacity",
  "stroke-width",
  "stroke-dasharray"
]);
function inlineSvgImages(svgNode) {
  for (const img of svgNode.querySelectorAll("image")) {
    const href = img.getAttribute("xlink:href") || img.getAttribute("href") || "";
    const m = href.match(/^data:image\/svg\+xml;charset=utf-8,(.*)$/);
    if (!m) continue;
    let text;
    try {
      text = decodeURIComponent(m[1]);
    } catch {
      continue;
    }
    const svg = new DOMParser().parseFromString(text, "image/svg+xml").documentElement;
    const nodes = [svg, ...svg.querySelectorAll("*")];
    const allowed = nodes.every(
      (e) => inlineElements.has(e.localName) && [...e.attributes].every((a) => inlineAttributes.has(a.name))
    );
    if (!allowed) continue;
    for (const a of ["x", "y", "width", "height"]) if (img.hasAttribute(a)) svg.setAttribute(a, img.getAttribute(a));
    svg.setAttribute("preserveAspectRatio", "none");
    img.replaceWith(svgNode.ownerDocument.importNode(svg, true));
  }
}
function proteindomain(block, height) {
  const gm = block.usegm;
  if (!gm) {
    return [0, null];
  }
  const domains = getdomaintypes(gm);
  if (domains.length == 0) {
    return [0, null];
  }
  const showlst = [];
  for (const domain of domains) {
    if (!gm.domain_hidden[domain.name + domain.description]) {
      showlst.push(domain);
    }
  }
  if (showlst.length == 0) return [0, null];
  const g = block.svg.append("g").attr("transform", "translate(" + (xpad + block.leftheadw) + "," + height + ")");
  let h = 0;
  for (const item of showlst) {
    const row = g.append("g").attr("transform", "translate(0," + h + ")");
    row.append("rect").attr("width", 15).attr("height", rowh).attr("stroke", item.stroke).attr("fill", item.fill).attr("shape-rendering", "crispEdges");
    let w;
    row.append("text").attr("x", 20).attr("y", rowh / 2).attr("dominant-baseline", "central").attr("font-size", fontsize).attr("font-family", font).attr("fill", "black").text(item.name).each(function() {
      w = this.getBBox().width;
    });
    if (item.description) {
      row.append("text").attr("x", 30 + w).attr("y", rowh / 2).attr("dominant-baseline", "central").attr("font-size", 12).attr("font-family", font).attr("fill", "#858585").text(item.description.length > 80 ? item.description.substr(0, 70) + " ..." : item.description);
    }
    h += rowh + rowpad;
  }
  return [h, g];
}
function mclassorigin(block, height) {
  if (!block.legend) {
    return [0, null];
  }
  let totalitem = 0;
  const mclass2show = getMclasses(block);
  totalitem += mclass2show.length;
  if (block.legend.morigins && block.legend.morigins.size > 0) {
    for (const [cls, obj] of block.legend.morigins) {
      if (!obj.hidden) {
        totalitem++;
      }
    }
  }
  if (totalitem == 0) return [0, null];
  let h = 0;
  const g = block.svg.append("g").attr("transform", "translate(" + (xpad + block.leftheadw + block.lpad + block.width - 200) + "," + height + ")");
  for (const [cls, count] of mclass2show) {
    const { color, label } = mds3tkMclass(cls);
    let label2 = label;
    const tk = block.tklst.find((i) => i.type == "mds3");
    if (tk) {
      label2 = tk.mds?.termdbConfig?.mclass?.[cls]?.label || label;
    }
    const row = g.append("g").attr("transform", "translate(0," + h + ")");
    row.append("circle").attr("cx", rowh / 2).attr("cy", rowh / 2).attr("r", rowh / 2).attr("fill", color);
    row.append("text").text(`${label2}, n=${count}`).attr("x", rowh + 10).attr("y", rowh / 2).attr("dominant-baseline", "central").attr("font-size", fontsize).attr("font-family", font).attr("fill", color);
    h += rowh + rowpad;
  }
  if (block.legend.morigins && block.legend.morigins.size > 0) {
    for (const [org, o] of block.legend.morigins) {
      if (o.hidden) {
        continue;
      }
      const row = g.append("g").attr("transform", "translate(0," + h + ")");
      const circleg = row.append("g").attr("transform", "translate(5,0)");
      circleg.html(morigin[org].legend);
      row.append("text").text(morigin[org].label + ", n=" + o.count).attr("x", rowh + 10).attr("y", rowh / 2).attr("dominant-baseline", "central").attr("font-size", fontsize).attr("font-family", font).attr("fill", "black");
      h += rowh + rowpad;
    }
  }
  return [h, g];
}
function getMclasses(block) {
  const mclass2show = [];
  if (block.legend.mclasses && block.legend.mclasses.size > 0) {
    for (const [cls, o] of block.legend.mclasses) {
      if (!o.hidden) mclass2show.push([cls, o.count]);
    }
  }
  const tk = block.tklst.find((i) => i.type == "mds3");
  if (tk && tk.legend?.mclass?.currentData) {
    for (const m of tk.legend.mclass.currentData) {
      if (!tk.legend.mclass.hiddenvalues.has(m[0])) {
        mclass2show.push(m);
      }
    }
  }
  return mclass2show;
}
export {
  block_svg_default as default,
  inlineSvgImages
};
//# sourceMappingURL=block.svg-A6JLQU6U.js.map
