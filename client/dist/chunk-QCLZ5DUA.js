import {
  convertUnits,
  isNumeric,
  isStrictNumeric
} from "./chunk-CDLFXYFZ.js";
import {
  isNumericTerm
} from "./chunk-PTSFZXIV.js";
import {
  ISOFORM_EXPRESSION,
  SINGLECELL_CELLTYPE,
  SINGLECELL_GENE_EXPRESSION,
  TermTypes,
  dtcnv,
  dtfusionrna,
  dtitd,
  dtsnvindel,
  dtsv,
  getColors,
  mclass,
  mclassdeletion,
  mclassinsertion,
  mclassitd,
  mclassmnv,
  mclassnonstandard,
  mclasssnv,
  morigingermline,
  morigingermlinenonpathogenic,
  morigingermlinepathogenic,
  moriginrelapse,
  moriginsomatic,
  vepinfo
} from "./chunk-2DGBNLMN.js";
import {
  deepFreeze,
  sleep
} from "./chunk-ASEZQPPW.js";
import {
  format
} from "./chunk-ZZEAF6WQ.js";
import {
  select
} from "./chunk-P4TS6YMS.js";
import {
  __commonJS,
  __toESM
} from "./chunk-HS5PO5ZQ.js";

// ../node_modules/secure-json-parse/index.js
var require_secure_json_parse = __commonJS({
  "../node_modules/secure-json-parse/index.js"(exports, module) {
    "use strict";
    var hasBuffer = typeof Buffer !== "undefined";
    var suspectProtoRx = /"(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])"\s*:/;
    var suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
    function _parse(text, reviver, options) {
      if (options == null) {
        if (reviver !== null && typeof reviver === "object") {
          options = reviver;
          reviver = void 0;
        }
      }
      if (hasBuffer && Buffer.isBuffer(text)) {
        text = text.toString();
      }
      if (text && text.charCodeAt(0) === 65279) {
        text = text.slice(1);
      }
      const obj = JSON.parse(text, reviver);
      if (obj === null || typeof obj !== "object") {
        return obj;
      }
      const protoAction = options && options.protoAction || "error";
      const constructorAction = options && options.constructorAction || "error";
      if (protoAction === "ignore" && constructorAction === "ignore") {
        return obj;
      }
      if (protoAction !== "ignore" && constructorAction !== "ignore") {
        if (suspectProtoRx.test(text) === false && suspectConstructorRx.test(text) === false) {
          return obj;
        }
      } else if (protoAction !== "ignore" && constructorAction === "ignore") {
        if (suspectProtoRx.test(text) === false) {
          return obj;
        }
      } else {
        if (suspectConstructorRx.test(text) === false) {
          return obj;
        }
      }
      return filter(obj, { protoAction, constructorAction, safe: options && options.safe });
    }
    function filter(obj, { protoAction = "error", constructorAction = "error", safe } = {}) {
      let next = [obj];
      while (next.length) {
        const nodes = next;
        next = [];
        for (const node of nodes) {
          if (protoAction !== "ignore" && Object.prototype.hasOwnProperty.call(node, "__proto__")) {
            if (safe === true) {
              return null;
            } else if (protoAction === "error") {
              throw new SyntaxError("Object contains forbidden prototype property");
            }
            delete node.__proto__;
          }
          if (constructorAction !== "ignore" && Object.prototype.hasOwnProperty.call(node, "constructor") && node.constructor !== null && typeof node.constructor === "object" && Object.prototype.hasOwnProperty.call(node.constructor, "prototype")) {
            if (safe === true) {
              return null;
            } else if (constructorAction === "error") {
              throw new SyntaxError("Object contains forbidden prototype property");
            }
            delete node.constructor;
          }
          for (const key in node) {
            const value = node[key];
            if (value && typeof value === "object") {
              next.push(value);
            }
          }
        }
      }
      return obj;
    }
    function parse(text, reviver, options) {
      const { stackTraceLimit } = Error;
      Error.stackTraceLimit = 0;
      try {
        return _parse(text, reviver, options);
      } finally {
        Error.stackTraceLimit = stackTraceLimit;
      }
    }
    function safeParse(text, reviver) {
      const { stackTraceLimit } = Error;
      Error.stackTraceLimit = 0;
      let result;
      try {
        result = _parse(text, reviver, { safe: true });
      } catch {
        result = void 0;
      } finally {
        Error.stackTraceLimit = stackTraceLimit;
      }
      return result;
    }
    module.exports = parse;
    module.exports.default = parse;
    module.exports.parse = parse;
    module.exports.safeParse = safeParse;
    module.exports.scan = filter;
  }
});

// ../shared/utils/dist/src/boxplot.js
function boxplot_getvalue(lst, removeOutliers = false) {
  const l = lst.length;
  if (l < 5) return { out: lst };
  const isN = typeof lst[0] === "number";
  const valueOf = isN ? (item) => item : (item) => item.value;
  const p50 = valueOf(lst[Math.floor(l / 2)]);
  const p25 = valueOf(lst[Math.floor(l / 4)]);
  const p75 = valueOf(lst[Math.floor(l * 3 / 4)]);
  const p05 = valueOf(lst[Math.floor(l * 0.05)]);
  const p95 = valueOf(lst[Math.floor(l * 0.95)]);
  const iqr = p75 - p25;
  let w1, w2;
  if (iqr === 0) {
    w1 = p25;
    w2 = p25;
  } else {
    const i = lst.findIndex((item) => valueOf(item) > p25 - iqr * 1.5);
    w1 = valueOf(lst[i === -1 ? 0 : i]);
    const j = lst.findIndex((item) => valueOf(item) > p75 + iqr * 1.5);
    w2 = valueOf(lst[j === -1 ? l - 1 : j - 1]);
  }
  const out = removeOutliers ? [] : lst.filter((item) => valueOf(item) < p25 - iqr * 1.5 || valueOf(item) > p75 + iqr * 1.5);
  return { w1, w2, p05, p25, p50, p75, p95, iqr, out };
}

// ../shared/utils/dist/src/bulk.js
function init_bulk_flag(genome) {
  if (!genome) {
    return null;
  }
  const mclasslabel2key2 = {};
  for (const n in mclass) {
    mclasslabel2key2[mclass[n].label.toUpperCase()] = n;
  }
  return {
    genome,
    mclasslabel2key: mclasslabel2key2,
    data: {},
    // m.sample/m.patient come from parsed file lines; use null-prototype objects so a
    // value of "__proto__"/"constructor" cannot pollute Object.prototype
    sample2disease: /* @__PURE__ */ Object.create(null),
    // (proof) k: sample, v: disease
    // will only record this when origin is used
    patient2st: /* @__PURE__ */ Object.create(null),
    // k: patient, v: { k: sampletype, v: sample }
    // new sample names always override old
    good: 0,
    geneToUpper: true,
    // option to not force uppercase on gene names
    snv: {
      loaded: false,
      header: null,
      badlines: [],
      // jinghui: based on missense/silent ratio of entire dataset to decide whether to include silent when importing...
      // hard-coded class codes
      missense: 0,
      silent: 0
    },
    svjson: {
      loaded: false,
      header: null,
      badlines: []
    },
    fusion: {
      loaded: false,
      header: null,
      badlines: [],
      original: []
    },
    sv: {
      loaded: false,
      header: null,
      badlines: [],
      original: []
    },
    cnv: {
      loaded: false,
      header: null,
      badlines: []
    },
    itd: {
      loaded: false,
      header: null,
      badlines: []
    },
    del: {
      loaded: false,
      header: null,
      badlines: []
    },
    truncation: {
      loaded: false,
      header: null,
      badlines: []
    }
  };
}
function parsesample(m, flag, i, lst) {
  let variantorigin = moriginsomatic;
  if (m.sampletype) {
    const s = m.sampletype.toLowerCase();
    switch (s) {
      case "relapse":
        variantorigin = moriginrelapse;
        break;
      case "germline":
        variantorigin = morigingermline;
        break;
      case "somatic":
      case "diagnosis":
        break;
    }
    if (m.sample) {
      if (m.patient) {
      } else {
        m.patient = m.sample + " " + m.sampletype;
      }
    } else {
      if (m.patient) {
        m.sample = m.patient + " " + m.sampletype;
      } else {
      }
    }
  } else {
    if (m.patient) {
      if (m.sample) {
        m.sampletype = m.sample;
      } else {
        m.sample = m.sampletype = m.patient;
      }
    } else {
      if (m.sample) {
        m.sampletype = m.sample;
      } else {
      }
    }
  }
  if (m.origin) {
    const s = m.origin.toLowerCase();
    switch (s) {
      case "r":
      case "relapse":
        variantorigin = moriginrelapse;
        m.isrim2 = true;
        break;
      case "g":
      case "germline":
        variantorigin = morigingermline;
        m.isrim1 = true;
        break;
      case "gp":
      case "germline pathogenic":
        variantorigin = morigingermlinepathogenic;
        m.isrim1 = true;
        break;
      case "gnp":
      case "germline nonpathogenic":
      case "germline non-pathogenic":
        variantorigin = morigingermlinenonpathogenic;
        m.isrim1 = true;
        break;
      case "s":
      case "somatic":
      case "diagnosis":
        variantorigin = moriginsomatic;
        break;
    }
  }
  m.origin = variantorigin;
  if (!m.sample && !m.patient) {
    return;
  }
  const nopatientname = "no patient/individual name";
  if (m.patient) {
    if (!flag.patient2st[m.patient]) {
      flag.patient2st[m.patient] = /* @__PURE__ */ Object.create(null);
    }
    flag.patient2st[m.patient][m.sampletype] = m.sample;
  } else {
    if (!flag.patient2st[nopatientname]) {
      flag.patient2st[nopatientname] = /* @__PURE__ */ Object.create(null);
    }
    flag.patient2st[nopatientname][m.sampletype] = m.sample;
  }
  if (m.sample) {
    if (m.disease) {
      if (m.sample in flag.sample2disease) {
        if (m.disease != flag.sample2disease[m.sample]) {
          flag.snv.badlines.push([
            i,
            'conflict of disease types for sample "' + m.sample + '": ' + m.disease + ", " + flag.sample2disease[m.sample],
            lst
          ]);
          return true;
        }
      } else {
        flag.sample2disease[m.sample] = m.disease;
      }
    }
  }
  return false;
}

// ../shared/utils/dist/src/clustering.js
var clusterMethodLst = [
  {
    label: "Average",
    value: "average",
    title: `Cluster by average value`
  },
  {
    label: `Complete`,
    value: "complete",
    title: `Use the complete clustering method`
  },
  {
    label: `Single`,
    value: "single",
    title: `Use the single clustering method`
  },
  {
    label: `Ward.D`,
    value: "ward.D",
    title: `Use the ward.D clustering method`
  },
  {
    label: `Ward.D2`,
    value: "ward.D2",
    title: `Use the ward.D2 clustering method`
  },
  {
    label: `Mcquitty`,
    value: "mcquitty",
    title: `Use the Mcquity clustering method`
  }
  /* These methods are currently disabled because the dendrogram lines tend to cross one another.
  {
  	label: `Centroid`,
  	value: 'centroid',
  	title: `Use the centroid clustering method`
  },
     	{
  	label: `Median`,
  	value: 'median',
  	title: `Use the median clustering method`
  }
         */
];
var distanceMethodLst = [
  {
    label: "Euclidean",
    value: "euclidean",
    title: `Calculate distance using euclidean method`
  },
  {
    label: "Maximum",
    value: "maximum",
    title: `Maximum distance between two components of x and y`
  },
  {
    label: "Manhattan",
    value: "manhattan",
    title: `Calculate distance using the absolute distance between the two vectors`
  },
  {
    label: "Canberra",
    value: "canberra",
    title: `Calculate distance using Canberra method`
  }
];

// ../shared/utils/dist/src/continuousTransform.js
function getContinuousValueTransform(q) {
  if (q?.mode != "continuous") return;
  if (q.transform == "log10p1") return { forward: (v) => Math.log10(v + 1), inverse: (v) => 10 ** v - 1 };
  if (q.transform) throw `unknown tw.q.transform='${q.transform}'`;
  const scale = Number(q.scale);
  if (q.scale && scale != 1) {
    if (!Number.isFinite(scale)) throw `invalid tw.q.scale='${q.scale}'`;
    return { forward: (v) => v / scale, inverse: (v) => v * scale };
  }
}
function getTransformedName(q, name) {
  if (q?.mode == "continuous" && q.transform == "log10p1") return `log10(${name}+1)`;
  return name;
}
function getStoredValueRange(q, start, stop) {
  const transform = getContinuousValueTransform(q);
  if (!transform) return { start, stop };
  const a = transform.inverse(start), b = transform.inverse(stop);
  const lo = Math.min(a, b), hi = Math.max(a, b);
  return { start: lo - getMargin(lo), stop: hi + getMargin(hi) };
}
function getMargin(v) {
  return Math.max(1, Math.abs(v)) * 1e-9;
}

// ../shared/utils/dist/src/daSampleLimits.js
var maxSampleCutoff = 4e3;
function sampleLimitAlert(total, noun = "samples", limit = maxSampleCutoff) {
  return total > limit ? `${total} ${noun} selected exceeds the limit of ${limit} per run. Please narrow the cohort.` : "";
}

// ../shared/utils/dist/src/compute.percentile.js
function computePercentile(values, percentile, sorted = false) {
  if (!sorted) values.sort((a, b) => a - b);
  const index = Math.abs(percentile / 100 * values.length - 1);
  const value = Number.isInteger(index) ? (values[index] + values[index + 1]) / 2 : values[Math.ceil(index)];
  return value;
}

// ../shared/utils/dist/src/hash.js
var encoder = new TextEncoder();
async function hash(message) {
  const msgUint8 = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-1", msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  return hexToBase64(hashHex).replace("=", "-");
}
function hexToBase64(hexStr) {
  return btoa(
    [...hexStr].reduce(
      (acc, _, i) => acc += !(i - 1 & 1) ? String.fromCharCode(parseInt(hexStr.substring(i - 1, i + 1), 16)) : "",
      ""
    )
  );
}

// ../shared/utils/dist/src/urljson.js
var import_secure_json_parse = __toESM(require_secure_json_parse(), 1);
var reserved = ["false", "true", "null", "undefined"];
var delimiters = ['"', "{", "["];
function encode(rawObject) {
  const params = [];
  for (const [key, value] of Object.entries(rawObject)) {
    if (typeof value == "string" && !isNumeric(value) && !reserved.includes(value) && !delimiters.includes(value[0])) {
      params.push(`${key}=${encodeURIComponent(value)}`);
    } else if (value !== void 0) {
      params.push(`${key}=${encodeURIComponent(JSON.stringify(value))}`);
    }
  }
  return params.join("&");
}

// ../shared/utils/dist/src/fetch-helpers.js
async function processResponse(r) {
  const ct = r.headers.get("content-type");
  if (!ct) throw `missing response.header['content-type']`;
  if (ct.includes("/json")) {
    const payload = await r.json();
    return payload;
  }
  if (ct.includes("/text") || ct.includes("text/")) {
    return r.text();
  }
  if (ct.includes("multipart")) {
    if (ct.startsWith("multipart/form-data")) return processFormData(r);
    else throw `cannot handle response content-type: '${ct}'`;
  }
  if (ct == "application/x-ndjson-nestedkey") {
    return processNDJSON_nestedKey(r);
  }
  return r.blob();
}
async function processFormData(res) {
  const data = {};
  const form = await res.formData();
  for (const [key, value] of form.entries()) {
    if (value.type) {
      data[key] = { headers: { "content-type": value.type }, body: value };
    } else {
      const body = !value ? [] : value.trim().split("\n").map(JSON.parse);
      data[key] = { headers: { "content-type": "application/json" }, body };
    }
  }
  return data;
}
async function processNDJSON_nestedKey(r) {
  const stream = r.body.pipeThrough(new TextDecoderStream());
  const reader = stream.getReader();
  let rootObj = {};
  let buffer = "";
  let done = false;
  while (!done) {
    const readResult = await reader.read();
    done = readResult.done;
    if (done) break;
    const value = readResult.value;
    buffer += value;
    const parts = buffer.split("\n");
    buffer = parts.pop() ?? "";
    for (const line of parts) {
      if (line.trim()) {
        const [keys, data] = JSON.parse(line);
        if (!keys.length) rootObj = data;
        else {
          const lastKey = keys.pop();
          let target = rootObj;
          for (const k of keys) target = target[k];
          target[lastKey] = data;
        }
      }
    }
  }
  return rootObj;
}
var cacheLifetime = 1e3 * 60 * 5;
async function getDataName(url, init) {
  const dataName = url + " | " + init.method + " | " + init.body + " | " + JSON.stringify(init.headers);
  return await hash(dataName);
}

// ../shared/utils/dist/src/fileSize.js
function fileSize(v) {
  if (v > 1e9) return (v / 1e9).toFixed(2) + " GB";
  if (v > 1e6) return (v / 1e6).toFixed(2) + " MB";
  if (v > 1e3) return (v / 1e3).toFixed(2) + " KB";
  return v + " Bytes";
}

// ../shared/utils/dist/src/gmcoord.js
function genomic2gm(pos, gm, tempoff = 0) {
  const rev = gm.strand == "-";
  const cd = {};
  if (pos < gm.start) {
    if (rev) {
      cd.atdownstream = { off: gm.start - pos };
      cd.rnapos = gm.rnalen;
      if (gm.cdslen) {
        cd.aapos = gm.cdslen / 3;
      }
    } else {
      cd.atupstream = { off: gm.start - pos };
      cd.rnapos = 0;
      if (gm.cdslen) {
        cd.aapos = 0;
      }
    }
    return cd;
  }
  if (pos >= gm.stop) {
    if (rev) {
      cd.atupstream = { off: pos - gm.stop + 1 };
      cd.rnapos = 0;
      if (gm.cdslen) {
        cd.aapos = 0;
      }
    } else {
      cd.atdownstream = { off: pos - gm.stop + 1 };
      cd.rnapos = gm.rnalen;
      if (gm.cdslen) {
        cd.aapos = gm.cdslen / 3;
      }
    }
    return cd;
  }
  if (pos >= gm.start && pos < gm.stop) {
    for (let i = 0; i < gm.exon.length; i++) {
      const e = gm.exon[i];
      if (rev) {
        if (e[1] + tempoff <= pos) {
          cd.atexon = i + 1;
          cd.atintron = i;
          break;
        }
        if (e[0] - tempoff <= pos) {
          cd.atexon = i + 1;
          break;
        }
      } else {
        if (e[0] - tempoff > pos) {
          cd.atexon = i + 1;
          cd.atintron = i;
          break;
        }
        if (e[1] + tempoff > pos) {
          cd.atexon = i + 1;
          break;
        }
      }
    }
  }
  let rnapos = 0;
  for (const e of gm.exon) {
    if (rev) {
      if (pos >= e[1]) {
        rnapos += 0.5;
        break;
      }
      if (pos < e[0]) {
        rnapos += e[1] - e[0];
        continue;
      }
      rnapos += e[1] - pos;
      break;
    } else {
      if (pos < e[0]) {
        rnapos += 0.5;
        break;
      }
      if (pos >= e[1]) {
        rnapos += e[1] - e[0];
        continue;
      }
      rnapos += pos - e[0] + 1;
      break;
    }
  }
  cd.rnapos = rnapos;
  if (gm.coding) {
    let utr5len = 0;
    if (gm.utr5) {
      utr5len = gm.utr5.reduce((i, j) => i + j[1] - j[0], 0);
    }
    let utr3len = 0;
    if (gm.utr3) {
      utr3len = gm.utr3.reduce((i, j) => i + j[1] - j[0], 0);
    }
    if (rnapos <= utr5len) {
      cd.aapos = 0;
    } else if (rnapos > utr5len + gm.cdslen) {
      cd.aapos = gm.cdslen / 3;
    } else {
      cd.aapos = Math.ceil((rnapos - utr5len) / 3);
    }
    if (pos < gm.codingstart) {
      let bpoff = 0;
      if (rev) {
        if (gm.utr3) {
          for (const i of gm.utr3) {
            bpoff += Math.max(i[1], pos) - Math.max(i[0], pos);
          }
          cd.atutr3 = {
            total: utr3len,
            off: bpoff
          };
        }
      } else {
        if (gm.utr5) {
          for (const i of gm.utr5) {
            bpoff += Math.min(i[1], pos) - Math.min(i[0], pos);
          }
          cd.atutr5 = {
            total: utr5len,
            off: bpoff
          };
        }
      }
    } else if (pos > gm.codingstop) {
      let bpoff = 0;
      if (rev) {
        if (gm.utr5) {
          for (const i of gm.utr5) {
            bpoff += Math.max(i[1], pos) - Math.max(i[0], pos);
          }
          cd.atutr5 = {
            total: utr5len,
            off: bpoff
          };
        }
      } else {
        if (gm.utr3) {
          for (const i of gm.utr3) {
            bpoff += Math.min(i[1], pos) - Math.min(i[0], pos);
          }
          cd.atutr3 = {
            total: utr3len,
            off: bpoff
          };
        }
      }
    }
  }
  return cd;
}
function aa2gmcoord(aa, gm) {
  if (!Number.isInteger(aa)) return null;
  if (!gm.coding) return null;
  let cds = 0;
  for (const e of gm.coding) {
    if (cds + e[1] - e[0] >= (aa - 1) * 3) {
      if (gm.strand == "+") {
        return e[0] + (aa - 1) * 3 - cds;
      }
      return e[1] - 1 - ((aa - 1) * 3 - cds);
    }
    cds += e[1] - e[0];
  }
  if (gm.strand == "+") return gm.codingstop;
  return gm.codingstart;
}
function rna2gmcoord(pos, gm) {
  if (!Number.isFinite(pos)) return null;
  if (!gm.exon) return null;
  let cum = 0;
  for (const e of gm.exon) {
    if (cum + e[1] - e[0] >= pos) {
      if (gm.strand == "+") {
        return e[0] + pos - cum;
      }
      return e[1] - 1 - pos + cum;
    }
    cum += e[1] - e[0];
  }
  if (gm.strand == "+") return gm.stop;
  return gm.start;
}

// ../shared/utils/dist/src/mds3tk.js
var ssmIdFieldsSeparator = "__";
function summarize_mclass(mlst) {
  const m2c = /* @__PURE__ */ new Map();
  const cnvs = [];
  for (const m of mlst) {
    if (m.dt == dtcnv) {
      cnvs.push(m);
      continue;
    }
    const key = m.class || m.dt;
    m2c.set(key, 1 + (m2c.get(key) || 0));
  }
  if (cnvs.length) {
    if (Number.isFinite(cnvs[0].value)) {
      m2c.set(dtcnv, cnvs.length);
    } else {
      for (const c of cnvs) {
        if (!c.class) continue;
        m2c.set(c.class, 1 + (m2c.get(c.class) || 0));
      }
    }
  }
  return [...m2c].sort((i, j) => j[1] - i[1]);
}
function guessSsmid(ssmid) {
  const l = ssmid.split(ssmIdFieldsSeparator);
  if (l.length == 4) {
    const [chr, tmp, ref, alt] = l;
    const pos = Number(tmp);
    if (Number.isNaN(pos)) throw "ssmid snvindel pos not integer";
    return { dt: dtsnvindel, l: [chr, pos, ref, alt] };
  }
  if (l.length == 5) {
    const [chr, _start, _stop, _class, _value] = l;
    const start = Number(_start), stop = Number(_stop);
    if (Number.isNaN(start) || Number.isNaN(stop)) throw new Error("ssmid cnv start/stop not integer");
    const value = _value == "" ? null : Number(_value);
    if (_class == mclassitd) {
      return { dt: dtitd, l: [chr, start, stop, _class, value] };
    }
    return { dt: dtcnv, l: [chr, start, stop, _class, value] };
  }
  if (l.length == 6) {
    if (l[3] == "+" || l[3] == "-") {
      const [_dt, chr2, _pos, strand, _pi, _mname] = l;
      const mname = decodeURIComponent(_mname);
      const dt = Number(_dt);
      if (dt != dtsv && dt != dtfusionrna) throw "ssmid dt not sv/fusion";
      const pos = Number(_pos);
      if (Number.isNaN(pos)) throw "ssmid svfusion position not integer";
      const pairlstIdx = Number(_pi);
      if (Number.isNaN(pairlstIdx)) throw "ssmid pairlstIdx not integer";
      return { dt, l: [dt, chr2, pos, strand, pairlstIdx, mname] };
    }
    const [chr, _start, _stop, _class, _value, sample] = l;
    const start = Number(_start), stop = Number(_stop);
    if (Number.isNaN(start) || Number.isNaN(stop)) throw new Error("ssmid cnv start/stop not integer");
    if (_class == mclassitd) {
      return { dt: dtitd, l: [chr, start, stop, _class, _value, sample] };
    }
    const value = _value == "" ? null : Number(_value);
    return { dt: dtcnv, l: [chr, start, stop, _class, value, sample] };
  }
  throw new Error("unknown ssmid");
}

// ../shared/utils/dist/src/pairwiseTests.js
var defaultMaxPairwiseTestGroups = 8;
var pairwiseTestGroupsLimit = 30;

// ../shared/utils/dist/src/scatter.js
var xAxisOffSet = 80;
var yAxisOffSet = 30;
function getCoordinate(val, min, max) {
  if (min != null && val < min) return min;
  if (max != null && val > max) return max;
  return val;
}
function isAnalyzedSample(sample) {
  return !sample.isRef && !sample.hidden?.category && !sample.hidden?.shape;
}
function calculatePadding(minScale, maxScale, min, max) {
  return minScale != null || maxScale != null ? 0 : (max - min) * 0.01;
}

// ../shared/utils/dist/src/termdb.bins.js
function validate_bins(binconfig) {
  const bc = binconfig;
  if (!bc || typeof bc !== "object") throw "bin schema must be an object";
  if (!("type" in bc)) bc.type = "regular-bin";
  if (bc.type == "custom-bin") {
    if (!Array.isArray(bc.lst)) throw "binconfig.lst must be an array";
    if (!bc.lst.length) throw "binconfig.lst must have entries";
    const first_bin = bc.lst[0];
    const last_bin = bc.lst[bc.lst.length - 1];
    for (const bin of bc.lst) {
      if (!("startinclusive" in bin) && !("stopinclusive" in bin)) {
        throw "custom bin.startinclusive and/or bin.stopinclusive must be defined";
      }
      if (bin == first_bin) {
        if ("startunbounded" in bin && !bin.startunbounded) {
          throw `a custom first bin must not set bin.startunbounded to false`;
        }
        bin.startunbounded = true;
        if ("start" in bin) {
          throw "a custom first bin must not set a bin.start value";
        }
        if ("start_percentile" in bin) {
          throw "the first bin must not set a bin.start_percentile value";
        }
        if (!("stop" in bin)) {
          throw `a custom first bin must define a bin.stop value`;
        }
        if (!isStrictNumeric(bin.stop)) {
          throw `a custom first bin.stop value should be numeric`;
        }
      } else if (bin == last_bin) {
        if (!("start" in bin)) {
          throw `a custom last bin must define a bin.start value`;
        }
        if (!isStrictNumeric(bin.start)) {
          throw `a custom last bin.start must be numeric`;
        }
        if ("stopunbounded" in bin && !bin.stopunbounded) {
          throw "a custom last bin must not set bin.stopunbounded to false";
        }
        bin.stopunbounded = true;
        if ("stop" in bin) {
          throw "a custom last bin must not set a bin.stop value";
        }
      } else {
        if (bin.startunbounded || bin.stopunbounded) {
          throw "bin.startunbounded and bin.stopunbounded must not be set for non-first/non-last bins";
        }
        if (!isStrictNumeric(bin.start)) throw "bin.start must be numeric for a non-first bin";
        if (!isStrictNumeric(bin.stop)) throw "bin.stop must be numeric for a non-last bin";
      }
    }
  } else if (bc.type == "regular-bin") {
    if (!Number.isFinite(bc.bin_size)) throw "non-numeric bin_size";
    if (!bc.bin_size || bc.bin_size <= 0) throw "bin_size must be greater than 0";
    if (!bc.startinclusive && !bc.stopinclusive) {
      bc.startinclusive = true;
      bc.stopinclusive = false;
    }
    if (!bc.first_bin) throw "first_bin{} missing";
    if (typeof bc.first_bin != "object") throw "first_bin{} is not an object";
    if (!Object.keys(bc.first_bin).length) throw "first_bin is an empty object";
    {
      const b = bc.first_bin;
      b.startunbounded = true;
      if (b.stop_percentile) {
        if (!Number.isInteger(b.stop_percentile)) throw "first_bin.stop_percentile should be integer";
        if (b.stop_percentile <= 0 || b.stop_percentile >= 100) throw "first_bin.stop_percentile out of bound (0-100)";
      } else if (!Number.isFinite(b.stop)) {
        throw "first_bin.stop not a number when stop_percentile is not set";
      }
    }
    if (bc.last_bin) {
      const b = bc.last_bin;
      if (b.start_percentile) {
        if (!Number.isInteger(b.start_percentile)) throw "last_bin.start_percentile should be integer";
        if (b.start_percentile <= 0 || b.start_percentile >= 100) throw "last_bin.start_percentile out of bound (0-100)";
      } else if (!Number.isFinite(b.start)) {
        throw "last_bin.start not a number when start_percentile is not set";
      }
      b.stopunbounded = true;
      if ("stop" in b) {
        throw "a regular last bin must not set a bin.stop value";
      }
    }
  } else {
    throw `invalid binconfig.type="${bc.type}"`;
  }
}
var maxNumBins = 100;
function compute_bins(binconfig, summaryfxn, valueConversion) {
  const bc = binconfig;
  validate_bins(bc);
  if (bc.lst) {
    if (!Array.isArray(bc.lst)) throw `bc.lst is not an array`;
    if (bc.lst.length > maxNumBins) throw `bc.lst exceed the maximum of ${maxNumBins} allowed entries`;
    assignBinColors(bc.lst);
  }
  if (bc.type == "custom-bin") return JSON.parse(JSON.stringify(bc.lst));
  if (typeof summaryfxn != "function") throw "summaryfxn required for modules/termdb.bins.js compute_bins()";
  const percentiles = target_percentiles(bc);
  const summary = summaryfxn(percentiles);
  if (!summary || typeof summary !== "object") throw "invalid returned value by summaryfxn";
  bc.results = { summary };
  if (!bc.binLabelFormatter) bc.binLabelFormatter = getNumDecimalsFormatter(bc);
  const minFloor = Math.floor(summary.min * 100) / 100;
  const maxCeil = Math.ceil(summary.max * 100) / 100;
  const min = bc.first_bin.startunbounded ? minFloor : bc.first_bin.start_percentile ? summary["p" + bc.first_bin.start_percentile] : bc.first_bin.start;
  let max = maxCeil, last_start, last_stop;
  if (bc.last_bin) {
    max = bc.last_bin.stopunbounded ? maxCeil : bc.last_bin.stop_percentile ? summary["p" + bc.last_bin.stop_percentile] : isNumeric(bc.last_bin.stop) && bc.last_bin.stop <= summary.max ? bc.last_bin.stop : maxCeil;
    last_start = isStrictNumeric(bc.last_bin.start_percentile) ? summary["p" + bc.last_bin.start_percentile] : isStrictNumeric(bc.last_bin.start) ? bc.last_bin.start : void 0;
    last_stop = bc.last_bin.stopunbounded ? null : bc.last_bin.stop_percentile ? summary["p" + bc.last_bin.stop_percentile] : isStrictNumeric(bc.last_bin.stop) ? bc.last_bin.stop : null;
  } else if (bc.lst) {
    const last_bin = bc.lst[bc.lst.length - 1];
    last_start = last_bin.start;
    last_stop = "stop" in last_bin && !last_bin.stopunbounded ? last_bin.stop : maxCeil;
    max = last_stop;
  } else {
    last_start = maxCeil;
    last_stop = maxCeil;
  }
  const numericMax = isStrictNumeric(max);
  const numericLastStart = isStrictNumeric(last_start);
  const numericLastStop = isStrictNumeric(last_stop);
  if (!numericMax && !numericLastStart) return [];
  const bins = [];
  let currBin = {
    startunbounded: bc.first_bin.startunbounded,
    start: bc.first_bin.startunbounded ? void 0 : min,
    stop: isStrictNumeric(bc.first_bin.stop_percentile) ? +summary["p" + bc.first_bin.stop_percentile] : isStrictNumeric(bc.first_bin.stop) ? +bc.first_bin.stop : min + bc.bin_size,
    startinclusive: bc.startinclusive,
    stopinclusive: bc.stopinclusive
  };
  if (!isStrictNumeric(currBin.stop)) throw "the computed first_bin.stop is non-numeric" + currBin.stop;
  while (numericMax && currBin.stop <= max || currBin.startunbounded && !bins.length || currBin.stopunbounded) {
    bins.push(currBin);
    if (currBin.stop >= max) {
      currBin.stopunbounded = true;
      if (bins.length > 1) {
        delete currBin.stop;
      }
    }
    currBin.label = get_bin_label(currBin, bc, valueConversion);
    if (currBin.stopunbounded) break;
    const upper = currBin.stop + bc.bin_size;
    const previousStop = currBin.stop;
    currBin = {
      startinclusive: bc.startinclusive,
      stopinclusive: bc.stopinclusive,
      start: previousStop,
      stop: numericLastStop && (previousStop == last_start || upper > last_stop) ? last_stop : numericLastStart && upper > last_start && previousStop != last_start ? last_start : upper
    };
    if (currBin.stop >= max) {
      currBin.stop = max;
      if (bc.last_bin && bc.last_bin.stopunbounded) currBin.stopunbounded = 1;
      if (bc.last_bin && bc.last_bin.stopinclusive) currBin.stopinclusive = 1;
    }
    if (numericLastStart && currBin.start == last_start) {
      if (bc.last_bin && bc.last_bin.stopunbounded) currBin.stopunbounded = 1;
    }
    if (currBin.start > currBin.stop) {
      if (numericLastStart && currBin.stop == last_start && bc.last_bin && bc.last_bin.stopunbounded)
        currBin.stopunbounded = true;
      else break;
    }
    if (bins.length + 1 >= maxNumBins) {
      delete currBin.stop;
      currBin.stopunbounded = true;
      currBin.label = get_bin_label(currBin, bc, valueConversion);
      if (!bins.includes(currBin)) bins.push(currBin);
      const hint = "Please increase the bin_size or first bin stop, or have a lower last bin start.";
      throw new Error(hint + " (max_num_bins_reached)");
    }
  }
  delete bc.binLabelFormatter;
  if (bins.length > 1) {
    delete bins[bins.length - 1].stop;
  }
  assignBinColors(bins);
  return bins;
}
function assignBinColors(lst) {
  const k2c = getColors(lst.length);
  for (const [i, bin] of lst.entries()) bin.color = k2c(String(i));
  return lst;
}
function getNumDecimalsFormatter(bc) {
  return "rounding" in bc ? format(bc.rounding) : (d) => d;
}
function get_bin_label(bin, binconfig, valueConversion) {
  if (!bin) return "missing bin.label";
  if (bin.label) return bin.label;
  const bc = binconfig;
  const binLabelFormatter = bc.binLabelFormatter || getNumDecimalsFormatter(bc);
  if (!bin.startunbounded && !bin.stopunbounded && !("startinclusive" in bin) && !("stopinclusive" in bin)) {
    if (bc.startinclusive) bin.startinclusive = true;
    else if (bc.stopinclusive) bin.stopinclusive = true;
  }
  const start = bc.use_as == "bins" || bin.start;
  const stop = bc.use_as == "bins" || bin.stop;
  let label_offset = 0;
  if ("label_offset" in bc) {
    const label_offset_ignored = "bin_size" in bc && bc.bin_size < bc.label_offset;
    if (!label_offset_ignored) label_offset = bc.label_offset;
  } else if (bc.bin_size === 1 && bc.termtype == "integer") {
    label_offset = 1;
  }
  if (bin.startunbounded) {
    const oper = bin.stopinclusive ? "\u2264" : "<";
    const v1 = valueConversion ? convertUnits(stop, valueConversion.fromUnit, valueConversion.toUnit, valueConversion.scaleFactor, true) : binLabelFormatter(stop);
    return oper + v1;
  }
  if (bin.stopunbounded || start === stop) {
    const oper = bin.startinclusive ? "\u2265" : ">";
    const v0 = valueConversion ? convertUnits(start, valueConversion.fromUnit, valueConversion.toUnit, valueConversion.scaleFactor, true) : binLabelFormatter(start);
    return oper + v0;
  }
  if (label_offset && bin.startinclusive && !bin.stopinclusive) {
    if (Number.isInteger(bc.bin_size) && Math.abs(start - stop) === label_offset) {
      return "" + (valueConversion ? convertUnits(start, valueConversion.fromUnit, valueConversion.toUnit, valueConversion.scaleFactor, true) : binLabelFormatter(start));
    } else {
      const v0 = valueConversion ? convertUnits(start, valueConversion.fromUnit, valueConversion.toUnit, valueConversion.scaleFactor, true) : binLabelFormatter(start);
      const v1 = valueConversion ? convertUnits(
        stop - label_offset,
        valueConversion.fromUnit,
        valueConversion.toUnit,
        valueConversion.scaleFactor,
        true
      ) : binLabelFormatter(stop - label_offset);
      return +v0 >= +v1 ? v0.toString() : v0 + " to " + v1;
    }
  } else {
    const oper0 = bin.startinclusive ? "" : ">";
    const oper1 = bin.stopinclusive ? "" : "<";
    const v0 = valueConversion ? convertUnits(start, valueConversion.fromUnit, valueConversion.toUnit, valueConversion.scaleFactor, true) : Number.isInteger(start) ? start : binLabelFormatter(start);
    const v1 = valueConversion ? convertUnits(stop, valueConversion.fromUnit, valueConversion.toUnit, valueConversion.scaleFactor, true) : Number.isInteger(stop) ? stop : binLabelFormatter(stop);
    if (+v0 >= +v1) {
      const oper = bin.startinclusive ? "\u2265" : ">";
      return oper + v0;
    } else {
      return oper0 + v0 + " to " + oper1 + v1;
    }
  }
}
function get_bin_range_equation(bin, binconfig, valueConversion) {
  const x = '<span style="font-family:Times;font-style:italic;">x</span>';
  let range_eq;
  const copy = structuredClone(bin);
  copy.label = "";
  for (const k of ["start", "stop"]) {
    if (k in copy && typeof copy[k] != "number") copy[k] = isNumeric(copy[k]) ? Number(copy[k]) : NaN;
  }
  const bin_label = get_bin_label(copy, binconfig, valueConversion);
  if (bin.startunbounded || bin.stopunbounded) {
    range_eq = x + " " + bin_label;
  } else if (bin.startinclusive) {
    range_eq = bin_label.replace("to <", "\u2264 " + x + " <");
  } else if (bin.stopinclusive) {
    range_eq = bin_label.replace(">", "").replace("to", "< " + x + " \u2264");
  }
  return range_eq;
}
function target_percentiles(binconfig) {
  const percentiles = [];
  const f = binconfig.first_bin;
  if (f && isStrictNumeric(f.start_percentile)) percentiles.push(f.start_percentile);
  if (f && isStrictNumeric(f.stop_percentile)) percentiles.push(f.stop_percentile);
  const l = binconfig.last_bin;
  if (l && isStrictNumeric(l.start_percentile)) percentiles.push(l.start_percentile);
  if (l && isStrictNumeric(l.stop_percentile)) percentiles.push(l.stop_percentile);
  return percentiles;
}

// ../shared/utils/dist/src/termdb.initbinconfig.js
function initBinConfig(data, opts = {}) {
  if (!data.length)
    return { mode: "discrete", type: "regular-bin", startinclusive: true, bin_size: null, first_bin: { stop: null } };
  if (data.find((d) => !Number.isFinite(d))) throw new Error("non-numeric values found");
  let binConfig;
  const s = new Set(data);
  if (s.size === 1) {
    const value = [...s][0];
    binConfig = {
      type: "custom-bin",
      lst: [
        { stop: value, stopinclusive: false, startunbounded: true, label: "<" + value },
        { start: value, stop: value, startinclusive: true, stopinclusive: true, label: "=" + value },
        { start: value, startinclusive: false, stopunbounded: true, label: ">" + value }
      ]
    };
  } else {
    data.sort((a, b) => a - b);
    const l = data.length;
    const min = data[0];
    const max = data[l - 1];
    const p5idx = Math.ceil(l * 0.05) - 1;
    const p98idx = Math.ceil(l * 0.98) - 1;
    const p5 = data[p5idx];
    const p98 = data[p98idx];
    const binSize = p98 != p5 ? (p98 - p5) / 8 : (max - min) / 8;
    const firstBinStop = Math.max(min + binSize, p5);
    const [binSize_rnd, firstBinStop_rnd, lastBinStart_rnd, rounding] = roundBinVals(binSize, firstBinStop, max, min);
    binConfig = {
      type: "regular-bin",
      startinclusive: true,
      bin_size: binSize_rnd,
      first_bin: { stop: firstBinStop_rnd }
    };
    if (lastBinStart_rnd) binConfig.last_bin = { start: lastBinStart_rnd };
    if (rounding) binConfig.rounding = rounding;
  }
  if ("format" in opts) {
    if (opts.format === "string") {
      return JSON.stringify(binConfig);
    } else {
      throw "options are not in the correct format";
    }
  } else {
    return binConfig;
  }
}
function roundBinVals(binSize, firstBinStop, max, min) {
  let binSize_rnd, firstBinStop_rnd, lastBinStart_rnd, rounding;
  const log = Math.floor(Math.log10(binSize));
  if (binSize >= 0.1 && binSize <= 2) {
    binSize_rnd = Math.round(binSize / (1 * 10 ** log)) * (1 * 10 ** log);
    firstBinStop_rnd = Math.round(firstBinStop / (1 * 10 ** log)) * (1 * 10 ** log);
  } else {
    binSize_rnd = Math.round(binSize / (5 * 10 ** log)) * (5 * 10 ** log);
    firstBinStop_rnd = Math.round(firstBinStop / (5 * 10 ** log)) * (5 * 10 ** log);
    if (binSize_rnd === 0) binSize_rnd = 1 * 10 ** log;
    if (firstBinStop_rnd === 0) firstBinStop_rnd = 1 * 10 ** log;
    if (binSize_rnd === 5 * 10 ** log && firstBinStop_rnd === 1 * 10 ** log) firstBinStop_rnd = 5 * 10 ** log;
  }
  if (firstBinStop_rnd < min) firstBinStop_rnd = firstBinStop_rnd * 2;
  const eighthBinStop_rnd = firstBinStop_rnd + binSize_rnd * 7;
  if (max > eighthBinStop_rnd) {
    lastBinStart_rnd = firstBinStop_rnd + binSize_rnd * 6;
  }
  if (binSize < 1) {
    const digits = Math.abs(log);
    binSize_rnd = Number(binSize_rnd.toFixed(digits));
    firstBinStop_rnd = Number(firstBinStop_rnd.toFixed(digits));
    if (lastBinStart_rnd) lastBinStart_rnd = Number(lastBinStart_rnd.toFixed(digits));
    rounding = "." + digits + "f";
  }
  if (Object.is(firstBinStop_rnd, -0)) firstBinStop_rnd = 0;
  return [binSize_rnd, firstBinStop_rnd, lastBinStart_rnd, rounding];
}

// ../shared/utils/dist/src/termdb.usecase.js
var graphableTypes = /* @__PURE__ */ new Set([
  "categorical",
  "integer",
  "float",
  "condition",
  "survival",
  "snplst",
  "snplocus",
  "geneVariant",
  "samplelst",
  "geneExpression",
  ISOFORM_EXPRESSION,
  "dtcnv",
  "dtsnvindel",
  "dtfusion",
  "dtsv",
  "date",
  TermTypes.SSGSEA,
  TermTypes.DNA_METHYLATION,
  TermTypes.METABOLITE_INTENSITY,
  TermTypes.PROTEOME_ABUNDANCE,
  TermTypes.PSEUDOBULK,
  TermTypes.JUNCTION,
  TermTypes.LIGAND_RECEPTOR,
  SINGLECELL_GENE_EXPRESSION,
  SINGLECELL_CELLTYPE,
  TermTypes.SINGLECELL_NUMERIC_VALUE,
  TermTypes.SNP,
  TermTypes.TERM_COLLECTION,
  TermTypes.COHORT,
  TermTypes.MULTIVALUE
]);
function isUsableTerm(term, _usecase, termdbConfig, ds) {
  const usecase = _usecase || {};
  if (typeof ds?.usecase?.[usecase.target] == "function") {
    return ds.usecase[usecase.target](term, usecase);
  }
  const uses = /* @__PURE__ */ new Set();
  const child_types = term.child_types || [];
  switch (usecase.target) {
    case "barchart":
    case "violin":
    case "boxplot":
    case "summary": {
      const excluded = usecase.detail == "term2" ? ["survival", "multivalue"] : ["survival"];
      if (term.type && !excluded.includes(term.type)) uses.add("plot");
      if (hasAllowedChildTypes({ child_types, excluded_types: excluded })) uses.add("branch");
      return uses;
    }
    case "summaryInput":
      if (usecase.detail === "term2" || usecase.detail == "term0") {
        const excluded = usecase.detail === "term2" ? ["survival", "multivalue"] : ["survival"];
        if (term.type && !excluded.includes(term.type)) uses.add("plot");
        if (hasAllowedChildTypes({ child_types, excluded_types: excluded })) uses.add("branch");
        return uses;
      } else {
        if (graphableTypes.has(term.type)) uses.add("plot");
        if (!term.isleaf) uses.add("branch");
        return uses;
      }
    case "matrix":
      if (term.type) uses.add("plot");
      if (!term.isleaf) uses.add("branch");
      return uses;
    case "table":
      if (usecase.detail == "term") uses.add("plot");
      if (child_types.length > 1) uses.add("branch");
      return uses;
    case "sampleScatter":
      if (usecase.detail == "numeric") {
        if (isNumericTerm(term)) {
          uses.add("plot");
        }
        if (hasNumericChild(child_types)) uses.add("branch");
      } else {
        if (graphableTypes.has(term.type) && term.type != "multivalue") uses.add("plot");
        if (!term.isleaf) uses.add("branch");
      }
      return uses;
    case "runChart2":
      if (usecase.detail == "date" || usecase.detail == "xtw") {
        if (term.type == "date") {
          uses.add("plot");
        }
        if (child_types.includes("date")) uses.add("branch");
      } else if (usecase.detail == "numeric") {
        if (isNumericTerm(term) && term.type != "date") {
          uses.add("plot");
        }
        if (hasNumericChild(child_types)) uses.add("branch");
      } else {
        if (graphableTypes.has(term.type) && term.type != "multivalue") uses.add("plot");
        if (!term.isleaf) uses.add("branch");
      }
      return uses;
    case "numericDictTermCluster":
      if (!usecase.detail?.exclude?.includes(term.id)) {
        if (isNumericTerm(term)) {
          uses.add("plot");
        }
        if (hasNumericChild(child_types)) {
          uses.add("branch");
        }
      }
      return uses;
    case "termCollections":
      if (usecase.detail?.termIds?.includes(term.id)) uses.add("plot");
      if (usecase.detail?.branchIds?.includes(term.id)) uses.add("branch");
      return uses;
    case "profileForms":
      if (!term.isleaf) {
        const ancestors = term.id.split("__").length;
        if (ancestors == 3) {
          uses.add("plot");
        } else if (ancestors < 3) uses.add("branch");
      }
      return uses;
    // case 'boxplot':
    // 	if (term.type == 'float' || term.type == 'integer') uses.add('plot')
    // 	if (usecase.detail === 'term2' && hasNumericChild(child_types)) uses.add('branch')
    // 	return uses
    case "cuminc":
      if (usecase.detail == "term") {
        if (term.type == "condition") uses.add("plot");
        if (child_types.includes("condition")) uses.add("branch");
        return uses;
      }
      if (usecase.detail === "term2" || usecase.detail == "term0") {
        if (term.type && term.type != "condition" && term.type != "survival" && term.type != "multivalue")
          uses.add("plot");
        if (hasAllowedChildTypes({
          child_types,
          excluded_types: ["condition", "survival", "multivalue"]
        }))
          uses.add("branch");
        return uses;
      }
      return uses;
    case "survival":
      if (usecase.detail == "term") {
        if (term.type == "survival") uses.add("plot");
        if (child_types.includes("survival")) uses.add("branch");
        return uses;
      }
      if (usecase.detail === "term2" || usecase.detail == "term0") {
        if (term.type && term.type != "survival" && term.type != "multivalue") uses.add("plot");
        if (hasAllowedChildTypes({ child_types, excluded_types: ["survival", "multivalue"] })) uses.add("branch");
        return uses;
      }
      return uses;
    case "regression":
      if (usecase.detail == "outcome") {
        if (usecase.regressionType == "linear") {
          if (term.type == "float" || term.type == "integer") uses.add("plot");
          if (hasNumericChild(child_types)) uses.add("branch");
          return uses;
        }
        if (usecase.regressionType == "logistic") {
          if (term.type && term.type != "survival" && term.type != "multivalue") uses.add("plot");
          if (hasAllowedChildTypes({ child_types, excluded_types: ["survival", "multivalue"] })) uses.add("branch");
          return uses;
        } else if (usecase.regressionType == "cox") {
          if (term.type == "condition" || term.type == "survival") uses.add("plot");
          if (child_types.includes("condition") || child_types.includes("survival")) uses.add("branch");
          return uses;
        }
      }
      if (usecase.detail == "independent") {
        if (term.type == TermTypes.TERM_COLLECTION) {
          if (term.memberType == "numeric") uses.add("plot");
          return uses;
        }
        if (term.type == "float" || term.type == "integer" || term.type == "categorical" || term.type == "samplelst")
          uses.add("plot");
        if (hasAllowedChildTypes({ child_types, included_types: ["categorical", "float", "integer"] }))
          uses.add("branch");
        return uses;
      }
      return uses;
    case "filter": {
      if (term.type == "samplelst" && !samplelstListsSamples(term)) return uses;
      const exlst = termdbConfig?.excludedTermtypeByTarget?.filter;
      if (exlst) {
        if (graphableTypes.has(term.type) && !exlst.includes(term.type)) uses.add("plot");
        if (child_types.find((t) => !exlst.includes(t))) uses.add("branch");
        return uses;
      }
      if (graphableTypes.has(term.type)) uses.add("plot");
      if (!term.isleaf) uses.add("branch");
      return uses;
    }
    case "correlationVolcano":
      if (usecase.detail == "numeric") {
        if (isNumericTerm(term)) {
          uses.add("plot");
        }
        if (hasNumericChild(child_types)) uses.add("branch");
      } else {
        if (graphableTypes.has(term.type) && term.type != "multivalue") uses.add("plot");
        if (!term.isleaf) uses.add("branch");
      }
      return uses;
    case "proteinView":
      if (term.type == TermTypes.PROTEOME_ABUNDANCE) uses.add("plot");
      if (child_types.includes(TermTypes.PROTEOME_ABUNDANCE)) uses.add("branch");
      return uses;
    case "brainImaging": {
      const allowMultivalue = usecase.detail == "term0";
      if (graphableTypes.has(term.type) && (allowMultivalue || term.type != "multivalue")) uses.add("plot");
      if (!term.isleaf) uses.add("branch");
      return uses;
    }
    case "swimmer": {
      if (usecase.detail == "pointTerm") {
        const excluded2 = ["survival", "multivalue"];
        if (graphableTypes.has(term.type) && !excluded2.includes(term.type) && hasSampleType(term.sample_type, usecase.sampleTypes))
          uses.add("plot");
        if (hasAllowedChildTypes({
          child_types,
          child_sample_types: term.child_sample_types,
          excluded_types: excluded2,
          included_sample_types: usecase.sampleTypes
        }))
          uses.add("branch");
        return uses;
      }
      const excluded = ["survival"];
      if (graphableTypes.has(term.type) && !excluded.includes(term.type)) uses.add("plot");
      if (hasAllowedChildTypes({ child_types, excluded_types: excluded })) uses.add("branch");
      return uses;
    }
    case "sunburst": {
      const allowed = ["categorical", "integer", "float"];
      if (allowed.includes(term.type) && hasSampleType(term.sample_type, usecase.sampleTypes)) uses.add("plot");
      if (hasAllowedChildTypes({
        child_types,
        child_sample_types: term.child_sample_types,
        included_types: allowed,
        included_sample_types: usecase.sampleTypes
      }))
        uses.add("branch");
      return uses;
    }
    case "dictionary":
      if (graphableTypes.has(term.type)) uses.add("plot");
      if (!term.isleaf) uses.add("branch");
      return uses;
    default:
      if (graphableTypes.has(term.type) && term.type != "multivalue") uses.add("plot");
      if (!term.isleaf) uses.add("branch");
      return uses;
  }
}
function hasAllowedChildTypes(arg) {
  const {
    child_types,
    child_sample_types,
    included_types,
    excluded_types,
    included_sample_types,
    excluded_sample_types
  } = arg;
  const hasTypeCriteria = child_types?.length || included_types?.length || excluded_types?.length;
  const hasSampleTypeCriteria = child_sample_types?.length || included_sample_types?.length || excluded_sample_types?.length;
  if (!hasTypeCriteria && !hasSampleTypeCriteria) return false;
  if (hasTypeCriteria && !hasAllowedChildValues(child_types, included_types, excluded_types)) return false;
  if (hasSampleTypeCriteria && !hasAllowedChildValues(child_sample_types, included_sample_types, excluded_sample_types))
    return false;
  return true;
}
function hasAllowedChildValues(child_values, included_values, excluded_values) {
  if (!child_values?.length) return false;
  return child_values.some(
    (value) => (!included_values?.length || included_values.includes(value)) && !excluded_values?.includes(value)
  );
}
function hasNumericChild(child_types) {
  return child_types.includes("float") || child_types.includes("integer");
}
function hasSampleType(sample_type, allowed) {
  if (!allowed?.length) return true;
  return allowed.includes(Number(sample_type));
}
function samplelstListsSamples(term) {
  const groups = Object.values(term.values || {});
  return groups.length > 0 && groups.every((g) => Array.isArray(g.list));
}

// ../shared/utils/dist/src/time.js
function formatElapsedTime(ms, precision = 2) {
  if (typeof ms !== "number" || isNaN(ms)) {
    return typeof ms !== "number" ? "Invalid time: not a number" : "Invalid time: NaN";
  }
  if (!isFinite(ms)) {
    return ms > 0 ? "Infinite time" : "-Infinite time";
  }
  const absMs = Math.abs(ms);
  const sign = ms < 0 ? "-" : "";
  if (absMs < 1e3) {
    return `${sign}${absMs}ms`;
  }
  if (absMs < 6e4) {
    return `${sign}${(absMs / 1e3).toFixed(precision)}s`;
  }
  const minutes = Math.floor(absMs / 6e4);
  const seconds = (absMs % 6e4 / 1e3).toFixed(precision);
  return `${sign}${minutes}m ${seconds}s`;
}

// ../shared/utils/dist/src/vaf.js
function getVafCounts(v) {
  const altCount = toCount(v?.altCount);
  if (altCount == null) return null;
  if (v.totalCount != null) {
    const totalCount = toCount(v.totalCount);
    return totalCount != null && totalCount > 0 && totalCount >= altCount ? { altCount, totalCount } : null;
  }
  const refCount = toCount(v.refCount);
  if (refCount == null || altCount + refCount <= 0) return null;
  return { altCount, totalCount: altCount + refCount };
}
function toCount(v) {
  const n = typeof v == "string" && /^\d+$/.test(v.trim()) ? Number(v) : v;
  return typeof n == "number" && Number.isInteger(n) && n >= 0 ? n : null;
}

// ../shared/utils/dist/src/vcf.ann.js
function parse_ANN(str, header, m) {
  if (!header) {
    return null;
  }
  for (const thisannotation of str.split(",")) {
    const lst = thisannotation.replace(/&/g, ",").split("|");
    const o = {};
    for (let i = 0; i < header.length; i++) {
      if (lst[i]) {
        o[header[i].name] = lst[i];
      }
    }
    if (!o.Allele) {
      continue;
    }
    let allele = null;
    for (const a of m.alleles) {
      if (a.allele == o.Allele) {
        allele = a;
        break;
      }
    }
    if (!allele) {
      continue;
    }
    if (!allele.ann) {
      allele.ann = [];
    }
    allele.ann.push(o);
    o._gene = o.Gene_Name;
    if (o.Feature_Type && o.Feature_Type == "transcript" && o.Feature_ID) {
      o._isoform = o.Feature_ID.split(".")[0];
    }
    if (o.Annotation) {
      const [dt, cls, rank] = vepinfo(o.Annotation);
      o._dt = dt;
      o._class = cls;
      o._csqrank = rank;
    } else {
      o._dt = dtsnvindel;
      o._class = mclassnonstandard;
    }
    if (o["HGVS.p"]) {
      o._mname = o["HGVS.p"];
    } else if (o["HGVS.c"]) {
      o._mname = o["HGVS.c"];
    }
  }
  return true;
}

// ../shared/utils/dist/src/vcf.csq.js
function parse_CSQ(str, header, m) {
  if (!header) {
    return null;
  }
  for (const thisannotation of str.split(",")) {
    const lst = thisannotation.replace(/&/g, ",").split("|");
    const o = {};
    for (let i = 0; i < header.length; i++) {
      if (lst[i]) {
        o[header[i].name] = lst[i];
      }
    }
    if (!o.Allele) {
      continue;
    }
    let allele = null;
    for (const a of m.mlst || m.alleles) {
      if (a.allele_original == o.Allele) {
        allele = a;
        break;
      }
    }
    if (!allele) {
      if (o.Allele == "-") {
        if (m.mlst) {
          if (m.mlst.length == 1) {
            allele = m.mlst[0];
          }
        } else if (m.alleles) {
          if (m.alleles.length == 1) {
            allele = m.alleles[0];
          }
        }
      } else {
        for (const a of m.mlst || m.alleles) {
          if (a.allele_original.substr(1) == o.Allele) {
            allele = a;
            break;
          }
        }
      }
      if (!allele) {
        continue;
      }
    }
    if (!allele.csq) {
      allele.csq = [];
    }
    allele.csq.push(o);
    o._gene = o.SYMBOL || o.Gene;
    if (o.Feature_type && o.Feature_type == "Transcript") {
      o._isoform = o.Feature.split(".")[0];
    } else {
      o._isoform = o._gene;
    }
    if (o.Consequence) {
      const [dt, cls, rank] = vepinfo(o.Consequence);
      o._dt = dt;
      o._class = cls;
      o._csqrank = rank;
    } else {
      o._dt = dtsnvindel;
      o._class = mclassnonstandard;
    }
    if (o.HGVSp) {
      o._mname = decodeURIComponent(o.HGVSp.substr(o.HGVSp.indexOf(":") + 1));
    } else if (o.Protein_position && o.Amino_acids) {
      o._mname = decodeURIComponent(o.Protein_position + o.Amino_acids);
    } else if (o.HGVSc) {
      o._mname = o.HGVSc.substr(o.HGVSc.indexOf(":") + 1);
    } else if (o.Existing_variation) {
      o._name = o.Existing_variation;
    }
  }
  return true;
}

// ../shared/utils/dist/src/vcf.info.js
function dissect_INFO(str) {
  let findsemicolon = false;
  let findequalorsemicolon = true;
  let i = 0;
  let idx = 0;
  const k2v = {};
  let lastkey;
  while (i < str.length) {
    const c = str[i];
    if (findequalorsemicolon) {
      if (c == "=") {
        findsemicolon = true;
        findequalorsemicolon = false;
        lastkey = str.substring(idx, i);
        idx = i + 1;
      } else if (c == ";") {
        k2v[str.substring(idx, i)] = 1;
        idx = i + 1;
      }
    } else if (findsemicolon && c == ";") {
      findequalorsemicolon = true;
      findsemicolon = false;
      k2v[lastkey] = str.substring(idx, i);
      lastkey = null;
      idx = i + 1;
    }
    i++;
  }
  const remainstr = str.substr(idx, i);
  if (lastkey) {
    k2v[lastkey] = remainstr;
  } else {
    k2v[remainstr] = 1;
  }
  return k2v;
}

// ../shared/utils/dist/src/vcf.type.js
function getVariantType(ref, alt) {
  if (ref.length == 1 && alt.length == 1) {
    if (alt == ".") {
      return mclassdeletion;
    }
    return mclasssnv;
  }
  if (ref.length == alt.length) return mclassmnv;
  if (ref.length < alt.length) return mclassinsertion;
  if (ref.length > alt.length) return mclassdeletion;
  return mclassnonstandard;
}

// ../shared/utils/dist/src/vcf.js
var getallelename = /^<(.+)>/;
var mclasslabel2key = {};
for (const k in mclass) {
  mclasslabel2key[mclass[k].label.toUpperCase()] = k;
}
function vcfparsemeta(lines) {
  let sample = [];
  const errlst = [];
  const info = {};
  let hasinfo = false;
  const format2 = {};
  let hasformat = false;
  for (const line of lines) {
    if (!line.startsWith("#")) {
      continue;
    }
    if (line.startsWith("#C")) {
      sample = line.split("	").slice(9);
      continue;
    }
    if (line.startsWith("##INFO")) {
      const e = tohash(line.substring(8, line.length - 1), info);
      if (e) {
        errlst.push("INFO error: " + e);
      } else {
        hasinfo = true;
      }
      continue;
    }
    if (line.startsWith("##FORMAT")) {
      const e = tohash(line.substring(10, line.length - 1), format2);
      if (e) {
        errlst.push("FORMAT error: " + e);
      } else {
        hasformat = true;
      }
    }
  }
  const sampleobjlst = [];
  for (const samplename of sample) {
    const a = { name: samplename };
    sampleobjlst.push(a);
  }
  if (info.CSQ) {
    const lst = info.CSQ.Description.split(" Format: ");
    if (lst[1]) {
      const lst2 = lst[1].split("|");
      if (lst2.length > 1) {
        info.CSQ.csqheader = [];
        for (const str of lst2) {
          const attr = { name: str };
          info.CSQ.csqheader.push(attr);
        }
      } else {
        errlst.push("unknown format for CSQ header: " + info.CSQ.Description);
      }
    } else {
      errlst.push("unknown format for CSQ header: " + info.CSQ.Description);
    }
  }
  if (info.ANN) {
    const lst = info.ANN.Description.split("'");
    if (lst[1]) {
      const lst2 = lst[1].split(" | ");
      if (lst2.length) {
        info.ANN.annheader = [];
        for (const s of lst2) {
          const attr = { name: s };
          info.ANN.annheader.push(attr);
        }
      } else {
        errlst.push('no " | " joined annotation fields for ANN (snpEff annotation): ' + info.ANN.Description);
      }
    } else {
      errlst.push("no single-quote enclosed annotation fields for ANN (snpEff annotation): " + info.ANN.Description);
    }
  }
  return [hasinfo ? info : null, hasformat ? format2 : null, sampleobjlst, errlst.length ? errlst : null];
}
function vcfparseline(line, vcf) {
  const lst = line.split("	");
  if (lst.length < 8) {
    return ["line has less than 8 fields", null, null];
  }
  const rawpos = Number.parseInt(lst[2 - 1]);
  if (!Number.isInteger(rawpos)) {
    return ["invalid value for genomic position", null, null];
  }
  const refallele = lst[4 - 1];
  const m = {
    vcf_ID: lst[3 - 1],
    chr: (vcf.nochr ? "chr" : "") + lst[1 - 1],
    pos: rawpos - 1,
    ref: refallele,
    //refstr:refallele, // e.g. GA>GCC, ref:A, refstr:GA, "refstr" is required for matching in FORMAT
    altstr: lst[5 - 1],
    alleles: [
      {
        /*
        ref allele only a placeholder, to be removed, this array only contains alt alleles
        this is a must
        also allows GT allele index to work
        */
        allele: refallele,
        sampledata: []
      }
    ],
    info: {},
    // locus info, do not contain allele info
    name: lst[3 - 1] == "." ? null : lst[3 - 1]
  };
  const altinvalid = [];
  for (const alt of lst[5 - 1].split(",")) {
    const a = {
      ref: m.ref,
      // may be corrected just below!
      allele: alt,
      // 5078356.TATCAGAGAA.GGGAGGA keep original allele for matching with csq which hardcodes original allele
      allele_original: alt,
      sampledata: [],
      _m: m,
      info: {}
      // allele info, do not contain locus info
    };
    m.alleles.push(a);
    if (alt[0] == "<") {
      const tmp2 = alt.match(getallelename);
      if (!tmp2) {
        altinvalid.push(alt);
        continue;
      }
      a.type = tmp2[1];
      a.allele = tmp2[1];
      a.issymbolicallele = true;
    } else {
      const [p, ref, alt2] = correctRefAlt(m.pos, m.ref, a.allele);
      a.pos = p;
      a.ref = ref;
      a.allele = alt2;
    }
  }
  if (lst[9 - 1] && lst[10 - 1]) {
    parse_FORMAT2(lst, m, vcf);
  }
  m.alleles.shift();
  const tmp = lst[8 - 1] == "." ? [] : dissect_INFO(lst[8 - 1]);
  let badinfokeys = [];
  if (vcf.info) {
    badinfokeys = parse_INFO(tmp, m, vcf);
  } else {
    m.info = tmp;
  }
  const mlst = [];
  for (const a of m.alleles) {
    const m2 = {};
    for (const k in m) {
      if (k != "alleles") {
        m2[k] = m[k];
      }
    }
    for (const k in a) {
      if (k == "allele") {
        m2.alt = a[k];
      } else if (k == "info") {
        m2.altinfo = a[k];
      } else {
        m2[k] = a[k];
      }
    }
    if (!m2.issymbolicallele && m2.alt != "NON_REF") {
      m2.type = getVariantType(m2.ref, m2.alt);
    }
    mlst.push(m2);
  }
  return [
    badinfokeys.length ? "unknown info keys: " + badinfokeys.join(",") : null,
    mlst,
    altinvalid.length > 0 ? altinvalid : null
  ];
}
function correctRefAlt(p, ref, alt) {
  while (ref.length > 1 && alt.length > 1 && ref[ref.length - 1] == alt[alt.length - 1]) {
    ref = ref.substr(0, ref.length - 1);
    alt = alt.substr(0, alt.length - 1);
  }
  while (ref.length > 1 && alt.length > 1 && ref[0] == alt[0]) {
    ref = ref.substr(1);
    alt = alt.substr(1);
    p++;
  }
  return [p, ref, alt];
}
function parse_FORMAT2(lst, m, vcf) {
  const formatfields = lst[9 - 1].split(":");
  for (let _sampleidx = 9; _sampleidx < lst.length; _sampleidx++) {
    const valuelst = lst[_sampleidx].split(":");
    {
      let none = true;
      for (const v of valuelst) {
        if (v != ".") {
          none = false;
          break;
        }
      }
      if (none) {
        continue;
      }
    }
    const sampleidx = _sampleidx - 9;
    for (let i = 1; i < m.alleles.length; i++) {
      const sobj = {};
      if (vcf.samples && vcf.samples[sampleidx]) {
        for (const k in vcf.samples[sampleidx]) {
          sobj[k] = vcf.samples[sampleidx][k];
        }
      } else {
        sobj.name = "missing_samplename_from_vcf_header";
      }
      m.alleles[i].sampledata.push({
        sampleobj: sobj
      });
    }
    for (let fi = 0; fi < formatfields.length; fi++) {
      const field = formatfields[fi];
      const value = valuelst[fi];
      if (value == ".") {
        continue;
      }
      if (field == "GT") {
        const splitter = value.indexOf("/") != -1 ? "/" : "|";
        let gtsum = 0;
        let unknowngt = false;
        const gtalleles = [];
        for (const i of value.split(splitter)) {
          if (i == ".") {
            unknowngt = true;
            continue;
          }
          const j = Number.parseInt(i);
          if (Number.isNaN(j)) {
            unknowngt = true;
            continue;
          }
          gtsum += j;
          const ale = m.alleles[j];
          if (ale) {
            gtalleles.push(ale.allele);
          }
        }
        let gtallref = false;
        if (!unknowngt) {
          gtallref = gtsum == 0;
        }
        const genotype = gtalleles.join(splitter);
        for (let i = 1; i < m.alleles.length; i++) {
          const ms = m.alleles[i].sampledata[m.alleles[i].sampledata.length - 1];
          ms.GT = value;
          ms.genotype = genotype;
          if (gtallref) {
            ms.gtallref = true;
          }
          ms.__gtalleles = gtalleles;
        }
        continue;
      }
      const formatdesc = vcf.format ? vcf.format[field] : null;
      if (!formatdesc) {
        for (let i = 1; i < m.alleles.length; i++) {
          m.alleles[i].sampledata[m.alleles[i].sampledata.length - 1][field] = value;
        }
        continue;
      }
      const isinteger = formatdesc.Type == "Integer";
      const isfloat = formatdesc.Type == "Float";
      if (formatdesc.Number && formatdesc.Number == "R" || field == "AD") {
        const fvlst = value.split(",").map((i) => {
          if (isinteger) return Number.parseInt(i);
          if (isfloat) return Number.parseFloat(i);
          return i;
        });
        for (let i = 1; i < m.alleles.length; i++) {
          if (fvlst[i] != void 0) {
            const m2 = m.alleles[i];
            const m2s = m2.sampledata[m2.sampledata.length - 1];
            m2s[field] = {};
            m2s[field][m2.ref] = fvlst[0];
            m2s[field][m2.allele] = fvlst[i];
          }
        }
        continue;
      }
      if (formatdesc.Number && formatdesc.Number == "A") {
        const fvlst = value.split(",").map((i) => {
          if (isinteger) return Number.parseInt(i);
          if (isfloat) return Number.parseFloat(i);
          return i;
        });
        for (let i = 1; i < m.alleles.length; i++) {
          if (fvlst[i - 1] != void 0) {
            const m2 = m.alleles[i];
            const m2s = m2.sampledata[m2.sampledata.length - 1];
            m2s[field] = {};
            m2s[field][m2.allele] = fvlst[i - 1];
          }
        }
        continue;
      }
      for (let i = 1; i < m.alleles.length; i++) {
        m.alleles[i].sampledata[m.alleles[i].sampledata.length - 1][field] = value;
      }
    }
  }
  for (const a of m.alleles) {
    for (const s of a.sampledata) {
      if (s.AD) {
        s.allele2readcount = {};
        for (const k in s.AD) {
          s.allele2readcount[k] = s.AD[k];
        }
      }
    }
  }
}
function tohash(s, hash2) {
  const h = {}, err = [];
  let prev = 0, prevdoublequote = false, k = null;
  for (let i = 0; i < s.length; i++) {
    if (s[i] == '"') {
      i++;
      const thisstart = i;
      while (s[i] != '"') {
        i++;
      }
      if (k) {
        h[k] = s.substring(thisstart, i);
        k = null;
      } else {
        err.push("k undefined before double quotes");
      }
      prevdoublequote = true;
      continue;
    }
    if (s[i] == "=") {
      k = s.substring(prev, i);
      prev = i + 1;
      continue;
    }
    if (s[i] == ",") {
      if (prevdoublequote) {
        prevdoublequote = false;
      } else {
        if (k) {
          h[k] = s.substring(prev, i);
          k = null;
        } else {
          err.push("k undefined");
        }
      }
      prev = i + 1;
      continue;
    }
  }
  if (k) {
    h[k] = s.substring(prev);
  }
  if (h.ID) {
    hash2[h.ID] = h;
  } else {
    return "no ID";
  }
  if (err.length) return err.join("\n");
}
function parse_INFO(tmp, m, vcf) {
  const badinfokeys = [];
  for (const key in tmp) {
    if (vcf.info[key] == void 0) {
      badinfokeys.push(key);
      continue;
    }
    const value = tmp[key];
    if (key == "CSQ") {
      const okay = parse_CSQ(value, vcf.info.CSQ.csqheader, m);
      if (!okay) {
        m.info[key] = value;
      }
      continue;
    }
    if (key == "ANN") {
      const okay = parse_ANN(value, vcf.info.ANN.annheader, m);
      if (!okay) {
        m.info[key] = value;
      }
      continue;
    }
    if (vcf.info[key].Type == "Flag") {
      m.info[key] = key;
      continue;
    }
    const __number = vcf.info[key].Number;
    const isinteger = vcf.info[key].Type == "Integer";
    const isfloat = vcf.info[key].Type == "Float";
    if (__number == "0") {
      m.info[key] = key;
      continue;
    }
    if (__number == "A") {
      const tt = value.split(",");
      for (let j = 0; j < tt.length; j++) {
        if (m.alleles[j]) {
          m.alleles[j].info[key] = isinteger ? Number.parseInt(tt[j]) : isfloat ? Number.parseFloat(tt[j]) : tt[j];
        }
      }
      continue;
    }
    if (__number == "R") {
    }
    if (__number == "1") {
      m.info[key] = isinteger ? Number.parseInt(value) : isfloat ? Number.parseFloat(value) : value;
      continue;
    }
    if (!value.split) {
      continue;
    }
    const lst = value.split(",");
    if (isinteger) {
      m.info[key] = lst.map(Number.parseInt);
    } else if (isfloat) {
      m.info[key] = lst.map(Number.parseFloat);
    } else {
      m.info[key] = lst;
    }
  }
  return badinfokeys;
}

// ../shared/utils/dist/src/violinHiddenValues.js
function getViolinHiddenValues(tw) {
  const hidden = { ...tw?.q?.hiddenValues || {} };
  for (const [k, v] of Object.entries(tw?.term?.values || {})) {
    if (v?.uncomputable && hidden[k]) {
      delete hidden[k];
      hidden[v.label] = 1;
    }
  }
  return hidden;
}

// common/auth.js
var jwtByDsRoute;
function setJwtByDsRoute() {
  if (jwtByDsRoute) return;
  const jwtByDsRouteStr = localStorage.getItem("jwtByDsRoute") || `{}`;
  jwtByDsRoute = JSON.parse(jwtByDsRouteStr);
}
function setTokenByDsRoute(dslabel, route, jwt) {
  setJwtByDsRoute();
  if (!jwtByDsRoute[dslabel]) jwtByDsRoute[dslabel] = {};
  if (jwt) jwtByDsRoute[dslabel][route] = jwt;
  else delete jwtByDsRoute[dslabel][route];
  localStorage.setItem("jwtByDsRoute", JSON.stringify(jwtByDsRoute));
}
function getSavedToken(dslabel, route) {
  setJwtByDsRoute();
  return jwtByDsRoute[dslabel]?.[route] || jwtByDsRoute[dslabel]?.["/**"];
}
function mayAddJwtToRequest(init, body, url) {
  if (init.headers.authorization) return;
  let dslabel = body?.dslabel;
  if (!dslabel) {
    const param = url.split("?")[1]?.split("&").find((kv) => kv.includes("dslabel"));
    if (!param) return;
    let value = decodeURIComponent(param.split("=")[1]);
    if (value.startsWith("{") && value.endsWith("}")) {
      value = JSON.parse(value);
      dslabel = value.dslabel || value.mass?.vocab.dslabel || value.tracks?.find((t) => t.dslabel)?.dslabel;
    } else {
      dslabel = value;
    }
  }
  setJwtByDsRoute();
  if (!dslabel || !jwtByDsRoute[dslabel]) return;
  const h = url.split("//");
  const postProtocolStr = h[1] || h[0];
  const preQuestionMarkStr = postProtocolStr.split("?")[0];
  const pathSegments = preQuestionMarkStr.split("/");
  let route = pathSegments.find((p) => p != "" && !p.includes(":") && !p.includes("."));
  const jwt = jwtByDsRoute[dslabel][route] || jwtByDsRoute[dslabel]["/**"];
  if (jwt) init.headers.authorization = "Bearer " + btoa(jwt);
}
var dsAuthOk = /* @__PURE__ */ new Set();
var dsAuth;
var authUi;
var authUiHolder;
var getDatasetAccessToken;
function setDatasetAccessToken(fn) {
  getDatasetAccessToken = fn;
  includeEmbedder = !!fn;
}
var includeEmbedder = false;
async function setDsAuthOk(opts) {
  dsAuth = opts.dsAuth;
  getDatasetAccessToken = opts.getDatasetAccessToken;
  authUi = opts.ui || defaultAuthUi;
  authUiHolder = opts.holder || select("body");
  for (const auth of dsAuth) {
    if (auth.insession) dsAuthOk.add(auth);
  }
  includeEmbedder = opts.dsAuth?.length > 0 || !!getDatasetAccessToken;
}
function getRequiredAuth(dslabel, route) {
  if (!dsAuth || !Array.isArray(dsAuth)) return;
  for (const a of dsAuth) {
    if (a.dslabel == dslabel && (a.route == route || a.route == "*" || a.route == "/**")) return a;
  }
}
async function isInSession(dslabel, route) {
  if (!dslabel) return false;
  if (!Array.isArray(dsAuth)) return false;
  for (const a of dsAuth) {
    if (a.dslabel != dslabel || a.route != route && a.route != "/**") continue;
    if (dsAuthOk.has(a)) return true;
    if (a.checked) return false;
    const jwt = getSavedToken(dslabel, a.route);
    if (!jwt) return false;
    const { dofetch3: dofetch32 } = await import("./dofetch-6CB7V4FN.js");
    const payload = decodeJwtPayload(jwt);
    if (payload.exp && Math.ceil(Date.now() / 1e3) > payload.exp) return false;
    const data = await dofetch32("/jwt-status", {
      method: "POST",
      credentials: "include",
      headers: {
        //authorization: `Bearer ${btoa(jwt)}`
        [a.headerKey]: jwt
      },
      body: {
        dslabel,
        route,
        embedder: location.hostname
      }
    });
    a.checked = true;
    if (data.ok || data.status == "ok") {
      dsAuthOk.add(a);
      a.insession = true;
      return true;
    }
  }
  return false;
}
async function mayAddEmbedderToken(init, path) {
  if (!getDatasetAccessToken || path.endsWith("jwt-status")) return;
  const token = await getDatasetAccessToken("/**");
  if (!token) return;
  if (!init.headers) init.headers = {};
  init.headers["x-ds-access-token"] = token;
}
async function mayShowAuthUi(init, path, opts = {}) {
  const ok = { status: "ok" };
  await mayAddEmbedderToken(init, path);
  if (!dsAuth || path.endsWith("jwt-status")) return ok;
  const body = JSON.parse(init.body || `{}`);
  const params = (path.split("?")[1] || "").split("&").reduce((obj, kv) => {
    const [key, value] = kv.split("=");
    obj[key] = value;
    return obj;
  }, {});
  const q = Object.assign({}, body, params);
  const route = ((path.split("?")[0] || "").split("//")[1] || "").split("/").slice(1).join("/");
  for (const a of dsAuth) {
    if (q.dslabel == a.dslabel && (a.route == "/**" || route == a.route)) {
      if (dsAuthOk.has(a)) return ok;
      else if (a.route != "/**") return ok;
      else if (a.type == "basic") return await authUi(a.dslabel, a, opts);
      else if (a.type == "jwt") {
        if (getDatasetAccessToken) {
          a.login ||= loginWithEmbedderToken(a).finally(() => delete a.login);
          await a.login;
        }
      } else if (a.type == "forbidden") {
        alert("Forbidden access");
      } else throw `unsupported dsAuth type='${a.type}'`;
    }
  }
  return ok;
}
async function loginWithEmbedderToken(a) {
  const token = await getDatasetAccessToken(a.route);
  if (!token) return;
  const { dofetch2: dofetch22 } = await import("./dofetch-6CB7V4FN.js");
  const data = await dofetch22("/jwt-status", {
    method: "POST",
    headers: { [a.headerKey]: token, authorization: `Bearer ${btoa(token)}` },
    body: { dslabel: a.dslabel, route: a.route, embedder: location.hostname }
  });
  if (data.error) throw data.error;
  if (data.jwt) setTokenByDsRoute(a.dslabel, data.route, data.jwt);
  dsAuthOk.add(a);
}
async function defaultAuthUi(dslabel, auth, opts = {}) {
  const mask = authUiHolder.append("div").style("position", "fixed").style("top", 0).style("left", 0).style("height", "100%").style("width", "100%").style("margin", 0).style("padding", "20px").style("background-color", "rgb(150,150,150)");
  const form = mask.append("div").style("opacity", 1);
  form.append("div").html(`Restricted dataset '${dslabel}'`);
  form.append("span").html("Please enter password ");
  const pwd = form.append("input").attr("type", "password");
  pwd.node().focus();
  const btn = form.append("button").html("Submit");
  return new Promise((resolve, reject) => {
    function login() {
      fetch("/dslogin", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Basic ${btoa(pwd.property("value"))}`
        },
        body: JSON.stringify({ dslabel, route: auth.route, embedder: window.location.hostname })
      }).then((res) => res.json()).then((res) => {
        if (res.error) throw res.error;
        mask.remove();
        dsAuthOk.add(auth);
        if (res.jwt) {
          setTokenByDsRoute(dslabel, res.route, res.jwt);
        }
        if (!opts.setDomRefs) window.location.reload();
        else resolve(dslabel);
      }).catch((e) => {
        alert("login error: " + e);
      });
    }
    btn.on("click", login);
    pwd.on("change", login);
    if (opts.setDomRefs)
      opts.setDomRefs({
        pwd,
        btn,
        mask,
        authUiHolder
      });
  });
}
function decodeJwtPayload(token) {
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const paddedBase64 = base64 + "=".repeat((4 - base64.length % 4) % 4);
  const jsonPayload = decodeURIComponent(window.atob(paddedBase64).split("").map(convertAtoBresult).join(""));
  return JSON.parse(jsonPayload);
}
function convertAtoBresult(c) {
  return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
}

// common/dofetch.js
function dofetch(path, arg, opts = null) {
  if (opts && typeof opts == "object") {
    if (opts.serverData && typeof opts.serverData == "object") {
      if (!dofetch.serverData) {
        dofetch.serverData = opts.serverData;
      } else if (!opts.serverData) {
        opts.serverData = dofetch.serverData;
      }
    }
    return dofetch2(
      path,
      {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify(arg)
      },
      opts
    );
  } else {
    return dofetch2(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: { ...arg }
    });
  }
}
function dofetch2(path, init = {}, opts = {}) {
  if (path[0] == "/") {
    path = path.slice(1);
  }
  let url = path;
  const host = sessionStorage.getItem("hostURL") || window.testHost || "";
  if (host) {
    if (host.endsWith("/")) {
      url = host + path;
    } else {
      url = host + "/" + path;
    }
  }
  mayAdjustCredentials(init);
  const body = init.body || {};
  url = mayAdjustRequest(url, init);
  if (!init.headers) {
    init.headers = {};
  }
  const hasContentType = Object.keys(init.headers).some((k) => k.toLowerCase() == "content-type");
  if (!hasContentType && init.body) {
    init.headers["content-type"] = "application/json";
  }
  return mayShowAuthUi(init, url).then(async () => {
    mayAddJwtToRequest(init, body, url);
    if (opts.serverData) {
      return namedFetch(url, init, opts);
    } else {
      return fetch(url, init).then(processResponse);
    }
  });
}
var optsServerDataNames = /* @__PURE__ */ new WeakMap();
async function namedFetch(url, init, opts = {}) {
  if (!opts.serverData) throw `use ezFetch() from fetch-helpers if a fetched response is not meant to be cached`;
  if (typeof opts.serverData != "object") throw `opts.serverData is not an object`;
  let result;
  const dataName = await getDataName(url, init);
  if (opts.serverData[dataName]) {
    if (init.signal) {
      await sleep(0);
      if (init.signal.aborted) throw `stale sequenceId`;
    }
    result = structuredClone(opts.serverData[dataName]);
  }
  if (!result || typeof result != "object" && !(result instanceof Promise)) {
    delete opts.serverData[dataName];
    result = void 0;
  }
  if (!result) {
    try {
      const res = await fetch(url, init);
      result = await processResponse(res);
      if (typeof result == "object" && !(result instanceof Promise)) {
        deepFreeze(result);
        opts.serverData[dataName] = result;
        result = structuredClone(result);
      }
    } catch (e) {
      delete opts.serverData[dataName];
      throw e;
    }
  }
  if (!optsServerDataNames.has(opts.serverData)) optsServerDataNames.set(opts.serverData, []);
  const keys = optsServerDataNames.get(opts.serverData);
  const i = keys.indexOf(dataName);
  if (i > 0) {
    keys.splice(i, 1);
  }
  keys.unshift(dataName);
  const maxKeys = 360;
  while (keys.length > maxKeys) {
    const oldestDataKey = keys.pop();
    delete opts.serverData[oldestDataKey];
  }
  return result;
}
var defaultServerDataCache = {};
function dofetch3(path, init = {}, opts = {}) {
  if (!init.signal && this) {
    init.signal = this.getAbortSignal?.() || this.app?.getAbortSignal?.();
  }
  opts.serverData = defaultServerDataCache;
  return dofetch2(path, init, opts);
}
function clearServerDataCache(opts = {}) {
  const cache = opts?.serverData || defaultServerDataCache;
  if (!cache) return;
  for (const k of Object.keys(cache)) {
    delete cache[k];
  }
}
var urlMaxLength = 2e3;
function mayAdjustCredentials(init, pageOrigin = window.location.origin) {
  if (init.credentials == "include" && pageOrigin == "null") init.credentials = "same-origin";
}
function mayAdjustRequest(url, init) {
  const hostname = window.location.hostname;
  const method = init.method && init.method.toUpperCase() || "GET";
  if (method == "POST") {
    if (typeof init.body == "string") init.body = JSON.parse(init.body);
    if (!init.body.embedder && includeEmbedder) init.body.embedder = hostname;
    init.body = JSON.stringify(init.body);
    return url;
  }
  if (method != "GET" && method != "DELETE" && method != "PUT") {
    throw `unsupported init.method='${method}': must be undefined or GET or POST or DELETE or PUT`;
  }
  if (init.body) {
    if (!init.body.embedder && includeEmbedder) init.body.embedder = hostname;
    const params = encode(init.body);
    if (!url.includes("?")) url += "?";
    url += params;
  }
  if (!url.includes("embedder=") && includeEmbedder) {
    const sep = url.includes("?") ? "&" : "?";
    url += `${sep}embedder=${hostname}`;
  }
  if (url.length < urlMaxLength) {
    if (init.body) delete init.body;
    return url;
  }
  if (method != "GET") {
    throw `the ${method} request URL is too long (${url.length} characters, max=${urlMaxLength})`;
  }
  init.method = "POST";
  const [hostpath, query] = url.split("?");
  if (init.body) {
    init.body = JSON.stringify(init.body);
  } else {
    const params = {};
    if (query)
      query.split("&").forEach((p) => {
        const [k, v] = p.split("=");
        const decodedVal = decodeURIComponent(v);
        try {
          params[k] = JSON.parse(decodedVal);
        } catch {
          params[k] = decodedVal;
        }
      });
    if (!params.embedder && includeEmbedder) params.embedder = hostname;
    init.body = JSON.stringify(params);
  }
  return hostpath;
}
function setAuth(opts) {
  setDsAuthOk(opts, dofetch3);
}

export {
  boxplot_getvalue,
  init_bulk_flag,
  parsesample,
  clusterMethodLst,
  distanceMethodLst,
  getTransformedName,
  getStoredValueRange,
  maxSampleCutoff,
  sampleLimitAlert,
  computePercentile,
  processFormData,
  fileSize,
  genomic2gm,
  aa2gmcoord,
  rna2gmcoord,
  ssmIdFieldsSeparator,
  summarize_mclass,
  guessSsmid,
  defaultMaxPairwiseTestGroups,
  pairwiseTestGroupsLimit,
  xAxisOffSet,
  yAxisOffSet,
  getCoordinate,
  isAnalyzedSample,
  calculatePadding,
  compute_bins,
  get_bin_label,
  get_bin_range_equation,
  initBinConfig,
  isUsableTerm,
  formatElapsedTime,
  getVafCounts,
  vcfparsemeta,
  vcfparseline,
  getViolinHiddenValues,
  setTokenByDsRoute,
  getSavedToken,
  mayAddJwtToRequest,
  setDatasetAccessToken,
  includeEmbedder,
  setDsAuthOk,
  getRequiredAuth,
  isInSession,
  mayShowAuthUi,
  dofetch,
  dofetch2,
  namedFetch,
  dofetch3,
  clearServerDataCache,
  mayAdjustCredentials,
  setAuth
};
//# sourceMappingURL=chunk-QCLZ5DUA.js.map
