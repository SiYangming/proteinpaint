import {
  violinRenderer
} from "./chunk-WUBUTTA3.js";
import {
  getValueConversionFactor
} from "./chunk-CDLFXYFZ.js";
import {
  linear
} from "./chunk-HYACCC2S.js";
import {
  drag_default
} from "./chunk-SQLCVSQE.js";
import {
  pointer_default,
  select_default
} from "./chunk-I6Y4O3RR.js";

// termsetting/handlers/NumericDensity.ts
var NumericDensity = class {
  constructor(opts) {
    this.dom = {};
    // WeakMap allows deletion of value when the object/DOM key is deleted,
    // so better for avoiding memory leak
    this.vrByDiv = /* @__PURE__ */ new WeakMap();
    this.ranges = [];
    this.no_density_data = false;
    this.brushes = [];
    this.plot_size = {
      width: 500,
      height: 100,
      xpad: 10,
      ypad: 20,
      radius: 8
    };
    this.opts = opts;
    this.termsetting = opts.termsetting;
    this.tw = opts.termsetting.tw;
  }
  /* the boundary values exchanged with the bin/knot editors, and the domain of this.xscale, are in
  	the term's user-facing unit; density_data is in the unit the values are stored in. only the two
  	getters below cross that line, to put the plot's endpoints in the same unit as those values.
  
  	they multiply instead of calling toUserUnit(), which rounds: rounding is right for a number shown
  	in an input, but a rounded domain endpoint distorts every scaled x by up to half of the last shown
  	digit, and collapses the domain outright when the converted range is smaller than that (a stored
  	range of under 2 days at scaleFactor=1/365.25). it would also disagree with violinRenderer, whose
  	axis this plot's lines overlay and which scales its own domain unrounded */
  get scaleFactor() {
    return getValueConversionFactor(this.tw.term);
  }
  get displayMin() {
    return this.density_data.min * this.scaleFactor;
  }
  get displayMax() {
    return this.density_data.max * this.scaleFactor;
  }
  async setData() {
    const self = this.termsetting;
    const q = { ...self.q };
    delete q.scale;
    delete q.transform;
    const d = await self.vocabApi.getViolinBox(
      {
        plotType: "violin",
        tw: { type: self.tw.type, term: self.term, q },
        svgw: this.plot_size.width,
        radius: this.plot_size.radius,
        filter: self.filter
      },
      self.opts.getBodyParams?.()
    );
    if (d.error) throw d;
    this.density_data = d;
    return this.density_data;
  }
  async showViolin(div, boundaryOpts) {
    await this.setData();
    if (!this.vrByDiv.has(div)) {
      div.style("padding", "5px").selectAll("*").remove();
      const loadingDiv = div.append("div").style("padding", "10px").style("text-align", "center").html("Getting distribution data ...<br/>");
      const densityDiv = div.append("div");
      loadingDiv.remove();
      const vr = new violinRenderer({
        holder: densityDiv,
        rd: this.density_data,
        width: this.plot_size.width,
        height: this.plot_size.height,
        radius: this.plot_size.radius,
        // axis ticks are labeled in the term's user-facing unit, e.g. years and not days
        scaleFactor: this.scaleFactor
      });
      this.vrByDiv.set(div, vr);
    }
    this.vr = this.vrByDiv.get(div);
    this.dom.svg = this.vr.svg;
    this.vr.render();
    if (boundaryOpts) await this.setBinLines(boundaryOpts);
    return this.density_data;
  }
  async setBinLines(boundaryOpts) {
    if (this.density_data.max == this.density_data.min) {
      this.handleNoDensity();
    } else {
      if (this.dom.binsize_g) this.dom.binsize_g.selectAll("*").remove();
      this.dom.binsize_g = this.dom.svg.append("g").attr("transform", `translate(${this.plot_size.xpad}, ${this.plot_size.ypad})`).attr("class", "binsize_g");
      const maxvalue = this.displayMax;
      const minvalue = this.displayMin;
      this.xscale = linear().domain([minvalue, maxvalue]).range([this.plot_size.xpad, this.plot_size.width + this.plot_size.xpad]);
      this.ranges = [];
      this.brushes = [];
      this.renderBinLines(boundaryOpts);
    }
  }
  handleNoDensity() {
    this.no_density_data = true;
    this.ranges = [];
    this.brushes = [];
  }
  renderBinLines(boundaryOpts) {
    const { plot_size, tw, xscale, scaleFactor } = this;
    if (!this.density_data) throw `Missing .density_data [density.ts, renderBinLines()]`;
    const scaledMinX = Math.round(this.xscale(this.displayMin));
    const scaledMaxX = Math.round(this.xscale(this.displayMax));
    const lines = [];
    for (const [index, v] of boundaryOpts.values.entries()) {
      lines.push({ ...v, index, scaledX: Math.round(this.xscale(v.x)) });
    }
    const lastVisibleLine = lines.find((l) => l.isLastVisibleLine);
    const lastVisibleScaledX = lastVisibleLine ? lastVisibleLine.scaledX : scaledMaxX;
    const dragger = drag_default().on("drag", onDrag).on("end", onDrag);
    this.dom.binsize_g.selectAll("line").remove();
    this.dom.binsize_g.selectAll("line").data(lines).enter().append("line").style("stroke", (d) => d.isDraggable ? "#cc0000" : "#555").style("stroke-width", 1).attr("x1", (d) => d.scaledX).attr("y1", 0).attr("x2", (d) => d.scaledX).attr("y2", plot_size.height).style("cursor", (d) => d.isDraggable ? "ew-resize" : "").attr("display", (d) => !d.isDraggable && d.scaledX > lastVisibleScaledX ? "none" : "").on("mouseover", function(_, d) {
      if (d.isDraggable) select_default(this).style("stroke-width", 3);
    }).on("mouseout", function() {
      select_default(this).style("stroke-width", 1);
    }).each(function(d) {
      if (d.isDraggable) select_default(this).call(dragger);
    });
    const lineElems = this.dom.binsize_g.node().querySelectorAll("line");
    function toBoundaryValue(x) {
      const inverted = xscale.invert(x);
      return Number(
        scaleFactor != 1 ? inverted.toFixed(2) : tw.term.type == "integer" ? Math.round(inverted) : inverted.toFixed(3)
      );
    }
    function toLineValue(line) {
      return line.draggedX === void 0 ? line.x : toBoundaryValue(line.draggedX);
    }
    function getNeighbors(d) {
      const x = d.draggedX ?? d.scaledX;
      let lower, upper;
      for (const line of lines) {
        if (line.index === d.index || !line.isDraggable) continue;
        const lineX = line.draggedX ?? line.scaledX;
        if (lineX <= x) {
          if (!lower || lineX > (lower.draggedX ?? lower.scaledX)) lower = line;
        } else if (!upper || lineX < (upper.draggedX ?? upper.scaledX)) upper = line;
      }
      return [lower, upper];
    }
    function onDrag(event, _d) {
      const d = _d;
      const [lower, upper] = getNeighbors(d);
      const lowerX = Math.max(scaledMinX, lower ? lower.draggedX ?? lower.scaledX : scaledMinX);
      const upperX = Math.min(scaledMaxX, upper ? upper.draggedX ?? upper.scaledX : scaledMaxX);
      if (upperX - lowerX < 2) return;
      const draggedX = Math.min(Math.max(pointer_default(event, this)[0], lowerX + 1), upperX - 1);
      const value = toBoundaryValue(draggedX);
      if (lower && value === toLineValue(lower)) return;
      if (upper && value === toLineValue(upper)) return;
      d.draggedX = draggedX;
      select_default(this).attr("x1", d.draggedX).attr("y1", 0).attr("x2", d.draggedX).attr("y2", plot_size.height);
      const lastVisibleScaledX2 = lastVisibleLine?.draggedX ?? lastVisibleLine?.scaledX ?? scaledMaxX;
      const xOffset = d.draggedX - d.scaledX;
      if (xOffset) {
        for (const elem of lineElems) {
          const c = elem.__data__;
          if (c.movesWithLineIndex !== d.index) continue;
          c.draggedX = c.scaledX + xOffset;
          select_default(elem).attr("x1", c.draggedX).attr("x2", c.draggedX).style("display", c.draggedX >= lastVisibleScaledX2 ? "none" : "");
        }
        boundaryOpts.callback(d, value);
      }
    }
  }
  destroy() {
    for (const [k, v] of Object.entries(this.dom)) {
      delete this.dom[k];
      if (typeof v.remove == "function") v.remove();
    }
  }
};

export {
  NumericDensity
};
//# sourceMappingURL=chunk-SAUHUSEK.js.map
