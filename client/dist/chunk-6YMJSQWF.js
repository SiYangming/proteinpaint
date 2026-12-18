// dom/numericRangeInput.ts
var NumericRangeInput = class {
  constructor(holder, range, callback, opts) {
    this.scaleFactor = opts?.scaleFactor && opts.scaleFactor > 0 ? opts.scaleFactor : 1;
    this.min = opts?.min;
    this.max = opts?.max;
    this.input = holder.append("input").attr("name", "rangeInput").attr("data-testid", "sjpp-range-input").attr("aria-label", "Leave blank for the allowed minimum value").style("width", opts?.width || "180px").style("margin", "3px 5px").on("change", () => {
      try {
        this.parseRange();
      } catch (ex) {
        alert(ex);
        this.setRange();
      }
    });
    this.setRange(range);
    this.callback = callback;
  }
  getInput() {
    return this.input;
  }
  parseRange() {
    const str = this.input.node().value;
    const new_range = toStoredUnits(parseRange(str), this.scaleFactor);
    this.validateBounds(new_range);
    this.range = new_range;
    this.callback(new_range);
    return new_range;
  }
  /** throws on a range that selects nothing within the allowed bounds. a bound at the min or max is
   * allowed when inclusive, e.g. x>=1 for a fraction */
  validateBounds(r) {
    const min = this.min, max = this.max;
    const minLabel = toDisplayValue(min, this.scaleFactor), maxLabel = toDisplayValue(max, this.scaleFactor);
    if (r.value != void 0) {
      if (min != void 0 && r.value < min) throw `Invalid value < minimum allowed (${minLabel})`;
      if (max != void 0 && r.value > max) throw `Invalid value > maximum allowed (${maxLabel})`;
      return;
    }
    if (min != void 0) {
      if (!r.startunbounded && r.start < min) throw `Invalid start value < minimum allowed (${minLabel})`;
      if (!r.stopunbounded && (r.stop < min || r.stop == min && !r.stopinclusive))
        throw `Invalid stop value ${r.stopinclusive ? "<" : "<="} minimum allowed (${minLabel})`;
    }
    if (max != void 0) {
      if (!r.stopunbounded && r.stop > max) throw `Invalid stop value > maximum allowed (${maxLabel})`;
      if (!r.startunbounded && (r.start > max || r.start == max && !r.startinclusive))
        throw `Invalid start value ${r.startinclusive ? ">" : ">="} maximum allowed (${maxLabel})`;
    }
  }
  getRange() {
    return this.range;
  }
  setRange(range) {
    if (!range) range = this.range;
    else this.range = range;
    if (!range) return;
    const [start, stop] = formatRangeBounds(range, this.scaleFactor);
    this.input.node().value = range.value != void 0 ? ` x=${toDisplayValue(range.value, this.scaleFactor)} ` : `${start} x ${stop}`;
  }
};
function toStoredUnits(range, scaleFactor) {
  if (scaleFactor == 1) return range;
  for (const k of ["start", "stop", "value"]) {
    if (Number.isFinite(range[k])) range[k] = range[k] / scaleFactor;
  }
  return range;
}
function toDisplayValue(v, scaleFactor) {
  if (scaleFactor == 1 || !Number.isFinite(Number(v))) return v;
  return Number((Number(v) * scaleFactor).toFixed(2));
}
function formatRangeBounds(range, scaleFactor = 1) {
  const startV = toDisplayValue(range.start, scaleFactor);
  const stopV = toDisplayValue(range.stop, scaleFactor);
  const start = range.startunbounded || range.start == void 0 ? "" : `${startV} ${range.startinclusive ? "<=" : "<"}`;
  const stop = range.stopunbounded || range.stop == void 0 ? "" : `${range.stopinclusive ? "<=" : "<"} ${stopV}`;
  return [start, stop];
}
function parseRange(str) {
  if (!str) throw "Empty range";
  const tokens = str.replace(/\s/g, "").split("x");
  let start, stop, startinclusive, stopinclusive, value;
  if (tokens[0]) parseRangeToken(tokens[0]);
  if (tokens[1]) parseRangeToken(tokens[1]);
  if (value != void 0) return { value, label: `x = ${value}` };
  const startunbounded = start === void 0;
  const stopunbounded = stop === void 0;
  if (!startunbounded && !stopunbounded && start > stop) throw "start must be lower than stop";
  return { start, stop, value, startinclusive, stopinclusive, startunbounded, stopunbounded };
  function parseRangeToken(rangeToken) {
    const floatExpr = "[+-]?\\d+(\\.\\d+)?";
    if (new RegExp(`^${floatExpr}<$`).test(rangeToken) || new RegExp(`^>${floatExpr}$`).test(rangeToken)) {
      start = parseFloat(rangeToken.match(floatExpr));
      startinclusive = false;
    } else if (new RegExp(`^${floatExpr}<=$`).test(rangeToken) || new RegExp(`^>=${floatExpr}$`).test(rangeToken)) {
      start = parseFloat(rangeToken.match(floatExpr));
      startinclusive = true;
    } else if (new RegExp(`^${floatExpr}>$`).test(rangeToken) || new RegExp(`^<${floatExpr}$`).test(rangeToken)) {
      stop = parseFloat(rangeToken.match(floatExpr));
      stopinclusive = false;
    } else if (new RegExp(`^${floatExpr}>=$`).test(rangeToken) || new RegExp(`^<=${floatExpr}$`).test(rangeToken)) {
      stop = parseFloat(rangeToken.match(floatExpr));
      stopinclusive = true;
    } else if (new RegExp(`^${floatExpr}=$`).test(rangeToken) || new RegExp(`^=${floatExpr}$`).test(rangeToken)) {
      value = parseFloat(rangeToken.match(floatExpr));
      stopinclusive = true;
      startinclusive = true;
    } else throw `Could not parse expression '${rangeToken}'`;
  }
}

export {
  NumericRangeInput,
  formatRangeBounds,
  parseRange
};
//# sourceMappingURL=chunk-6YMJSQWF.js.map
