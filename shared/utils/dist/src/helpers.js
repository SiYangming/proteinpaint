function isNumeric(n) {
  const v = typeof n != "string" || n === "" ? n : Number(n);
  const f = parseFloat(n);
  return !isNaN(f) && Number.isFinite(v) && v === f;
}
function isStrictNumeric(n) {
  return typeof n === "number" && Number.isFinite(n);
}
function convertUnits(v, fromUnit, toUnit, scaleFactor, compact) {
  if (scaleFactor >= 1) {
    const toUnitV2 = Math.floor(v * scaleFactor);
    if (compact) return `${toUnitV2}${toUnit.charAt(0)}`;
    return `${toUnitV2} ${toUnitV2 > 1 ? toUnit + "s" : ""}`;
  }
  const toUnitV = Math.floor(v * scaleFactor);
  const fromUnitV = Math.ceil(v % (1 / scaleFactor));
  if (fromUnitV == 0) {
    if (compact) return `${toUnitV}${toUnit.charAt(0)}`;
    return `${toUnitV} ${toUnitV > 1 ? toUnit + "s" : ""}`;
  }
  if (compact) return `${toUnitV}${toUnit.charAt(0)}${fromUnitV}${fromUnit.charAt(0)}`;
  return `${toUnitV} ${toUnitV > 1 ? toUnit + "s" : toUnit} ${fromUnitV} ${fromUnitV > 1 ? fromUnit + "s" : fromUnit}`;
}
function getValueConversionFactor(term) {
  const f = Number(term?.valueConversion?.scaleFactor);
  return Number.isFinite(f) && f > 0 ? f : 1;
}
function toUserUnit(v, term, digits = 2) {
  if (!isConvertible(v, term)) return v;
  return Number((Number(v) * getValueConversionFactor(term)).toFixed(digits));
}
function toStoredUnit(v, term) {
  if (!isConvertible(v, term)) return v;
  return Number(v) / getValueConversionFactor(term);
}
function isConvertible(v, term) {
  if (getValueConversionFactor(term) == 1) return false;
  if (v === "" || v === null || v === void 0) return false;
  return Number.isFinite(Number(v));
}
function deepEqual(x, y) {
  if (x === y) {
    return true;
  } else if (typeof x == "object" && x != null && typeof y == "object" && y != null) {
    if (Object.keys(x).length != Object.keys(y).length) {
      return false;
    }
    for (const prop of Object.keys(x)) {
      if (Object.prototype.hasOwnProperty.call(y, prop)) {
        if (!deepEqual(x[prop], y[prop])) return false;
      } else {
        return false;
      }
    }
    return true;
  } else return false;
}
function uiLabel(uiLabels, key, fallback) {
  const v = uiLabels?.[key];
  if (typeof v == "string") return v;
  if (v && typeof v.label == "string") return v.label;
  return fallback;
}
function deepFreeze(obj) {
  Object.freeze(obj);
  for (const value of Object.values(obj)) {
    if (value !== null && typeof value == "object") deepFreeze(value);
  }
  return obj;
}
class CustomError extends Error {
  constructor(message, opts = {}) {
    super(message);
    this.level = "";
    if (opts.name) this.name = opts.name;
    if (opts.code) this.code = opts.code;
    if (opts.level) this.level = opts.level;
  }
}
const versionedAccession = /^(?:[a-z]{2,6}_?\d+|ens[a-z]{1,5}\d{11})\.\d+$/i;
function stripAccessionVersion(value) {
  return versionedAccession.test(value) ? value.replace(/\.\d+$/, "") : value;
}
export {
  CustomError,
  convertUnits,
  deepEqual,
  deepFreeze,
  getValueConversionFactor,
  isNumeric,
  isStrictNumeric,
  stripAccessionVersion,
  toStoredUnit,
  toUserUnit,
  uiLabel
};
//# sourceMappingURL=helpers.js.map
