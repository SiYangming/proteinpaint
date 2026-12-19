function flattenCaseByFields(sample, caseObj, tw, startIdx = 1, opts = {}) {
  const fields = tw.term.id.split(".");
  if (fields.includes("diagnoses") && Array.isArray(caseObj.diagnoses)) {
    const chosen = chooseDiagnosis(caseObj.diagnoses, getDiagnosisEvaluator(opts.filter0), caseObj);
    if (!chosen) return;
    caseObj.diagnoses = chosen;
  }
  query(fields, sample, tw, caseObj, startIdx);
  if (sample[tw.term.id] instanceof Set) {
    sample[tw.term.id] = [...sample[tw.term.id]].filter((v) => v !== null).sort(basicSort)[0];
  }
  if (tw.term.id in sample) {
    if (tw.term.type == "categorical") {
      const v = mayApplyGroupsetting(sample[tw.term.id], tw);
      if (v) sample[tw.term.id] = v;
    }
  }
}
function query(fields, sample, tw, current, i) {
  const field = fields[i];
  if (i == fields.length - 1) {
    if (sample[tw.term.id] instanceof Set) {
      sample[tw.term.id].add(current[field]);
    } else {
      sample[tw.term.id] = current[field];
    }
    return;
  }
  const next = current[field];
  if (next == void 0) {
    return;
  }
  if (Array.isArray(next)) {
    sample[tw.term.id] = /* @__PURE__ */ new Set();
    for (const n of next) {
      query(fields, sample, tw, n, i + 1);
    }
    return;
  }
  query(fields, sample, tw, next, i + 1);
}
function isPrimaryDisease(d) {
  const v = d.diagnosis_is_primary_disease;
  return v === true || v === "true";
}
function isNotPrimaryDisease(d) {
  const v = d.diagnosis_is_primary_disease;
  return v === false || v === "false";
}
function chooseDiagnosis(allDiagnoses, evalDiagnosis, caseObj) {
  if (evalDiagnosis) {
    const trueMatches = [], unknownMatches = [];
    for (const d of allDiagnoses) {
      const t = evalDiagnosis(d, caseObj);
      if (t === TRI_TRUE) trueMatches.push(d);
      else if (t === TRI_UNKNOWN) unknownMatches.push(d);
    }
    const pool = trueMatches.length ? trueMatches : unknownMatches;
    if (pool.length) {
      pool.sort(diagnosisSort);
      return pool[0];
    }
  }
  const diagnoses = allDiagnoses.filter((d) => diagnosisFilter(d));
  if (!diagnoses.length) return void 0;
  if (diagnoses.length > 1) {
    if (diagnoses.filter(diagnosisIsPrimaryDisease).length !== 1 && diagnoses.filter(primaryDiseasesIsDefined).length)
      return void 0;
  }
  diagnoses.sort(diagnosisSort);
  return diagnoses[0];
}
const TRI_TRUE = 1, TRI_FALSE = 0, TRI_UNKNOWN = -1;
const filter0EvalCache = /* @__PURE__ */ new WeakMap();
function getDiagnosisEvaluator(filter0) {
  if (filter0EvalCache.has(filter0)) return filter0EvalCache.get(filter0);
  if (!filter0 || typeof filter0 != "object") return null;
  const leaves = [];
  collectDiagnosisLeaves(filter0, leaves);
  const evalTree = leaves.length ? compileFilter0Tri(filter0) : null;
  filter0EvalCache.set(filter0, evalTree);
  return evalTree;
}
function compileFilter0Tri(node) {
  if (!node || typeof node != "object") return () => TRI_UNKNOWN;
  const op = node.op;
  if (op == "or" && Array.isArray(node.content)) {
    const kids = node.content.map(compileFilter0Tri);
    return (d, caseObj) => {
      let res = TRI_FALSE;
      for (const k of kids) {
        const v = k(d, caseObj);
        if (v == TRI_TRUE) return TRI_TRUE;
        if (v == TRI_UNKNOWN) res = TRI_UNKNOWN;
      }
      return res;
    };
  }
  if (op == "and" && Array.isArray(node.content)) {
    const flat = [];
    flattenAndContent(node.content, flat);
    const caseLeaves = [];
    const kids = [];
    for (const c of flat) {
      const info = caseLevelLeafInfo(c);
      if (info) caseLeaves.push(info);
      else kids.push(compileFilter0Tri(c));
    }
    if (caseLeaves.length) kids.push((_d, caseObj) => evalLeavesInScope(caseObj, caseLeaves));
    return (d, caseObj) => {
      let res = TRI_TRUE;
      for (const k of kids) {
        const v = k(d, caseObj);
        if (v == TRI_FALSE) return TRI_FALSE;
        if (v == TRI_UNKNOWN) res = TRI_UNKNOWN;
      }
      return res;
    };
  }
  if (op == "not") {
    const inner = Array.isArray(node.content) ? compileFilter0Tri({ op: "and", content: node.content }) : compileFilter0Tri(node.content);
    return (d, caseObj) => {
      const v = inner(d, caseObj);
      return v == TRI_UNKNOWN ? TRI_UNKNOWN : v == TRI_TRUE ? TRI_FALSE : TRI_TRUE;
    };
  }
  const field = node.content?.field;
  if (typeof field != "string") return () => TRI_UNKNOWN;
  const fieldSegments = field.split(".");
  const diagnosesIndex = fieldSegments.indexOf("diagnoses");
  if (diagnosesIndex != -1 && diagnosesIndex < fieldSegments.length - 1) {
    const key = fieldSegments.slice(diagnosesIndex + 1).join(".");
    if (key.includes(".")) return () => TRI_UNKNOWN;
    const leaf = { op, key, value: node.content.value };
    return (d) => evalDiagnosisLeaf(leaf, d) ? TRI_TRUE : TRI_FALSE;
  }
  const cm = field.match(/^cases?\.(.+)$/);
  const segs = (cm ? cm[1] : field).split(".");
  const leafOp = op, leafValue = node.content.value;
  return (d, caseObj) => {
    const values = [];
    collectPathValues(caseObj, segs, 0, values);
    if (!values.length) return TRI_UNKNOWN;
    return caseLeafMatch(values, leafOp, leafValue) ? TRI_TRUE : TRI_FALSE;
  };
}
function filter0Fields(filter0) {
  const out = [];
  collectFilter0Fields(filter0, out);
  return [...new Set(out)];
}
function collectFilter0Fields(node, out) {
  if (!node || typeof node != "object") return;
  if (Array.isArray(node.content) && (node.op == "and" || node.op == "or")) {
    for (const c of node.content) collectFilter0Fields(c, out);
    return;
  }
  if (node.op == "not") {
    if (Array.isArray(node.content)) for (const c of node.content) collectFilter0Fields(c, out);
    else collectFilter0Fields(node.content, out);
    return;
  }
  const field = node.content?.field;
  if (typeof field != "string") return;
  const m = field.match(/^cases?\.(.+)$/);
  out.push(m ? m[1] : field);
}
function collectDiagnosisLeaves(node, out) {
  if (!node || typeof node != "object") return;
  if (Array.isArray(node.content) && (node.op == "and" || node.op == "or")) {
    for (const c of node.content) collectDiagnosisLeaves(c, out);
    return;
  }
  if (node.op == "not") {
    if (Array.isArray(node.content)) for (const c of node.content) collectDiagnosisLeaves(c, out);
    else collectDiagnosisLeaves(node.content, out);
    return;
  }
  const field = node.content?.field;
  if (typeof field != "string") return;
  const fieldSegments = field.split(".");
  const diagnosesIndex = fieldSegments.indexOf("diagnoses");
  if (diagnosesIndex == -1 || diagnosesIndex == fieldSegments.length - 1) return;
  const key = fieldSegments.slice(diagnosesIndex + 1).join(".");
  if (key.includes(".")) return;
  out.push({ op: node.op, key, value: node.content.value });
}
function evalDiagnosisLeaf(l, d) {
  return evalLeafOp(l.op, l.value, d?.[l.key]);
}
function looseEq(a, b) {
  if (typeof a == "string" && typeof b == "string") return a.toLowerCase() === b.toLowerCase();
  return a == b;
}
function evalLeafOp(op, filterValue, v) {
  if (v === void 0 || v === null) return false;
  if (op == "in") return Array.isArray(filterValue) ? filterValue.some((x) => looseEq(x, v)) : looseEq(filterValue, v);
  if (op == "=" || op == "==") return looseEq(filterValue, v);
  if (op == "exclude")
    return Array.isArray(filterValue) ? !filterValue.some((x) => looseEq(x, v)) : !looseEq(filterValue, v);
  if (op == "!=" || op == "<>") return !looseEq(filterValue, v);
  if (typeof v != "number" || typeof filterValue != "number") return false;
  if (op == ">=") return v >= filterValue;
  if (op == ">") return v > filterValue;
  if (op == "<=") return v <= filterValue;
  if (op == "<") return v < filterValue;
  return false;
}
function collectPathValues(node, segs, i, out) {
  if (node == null) return;
  if (Array.isArray(node)) {
    for (const el of node) collectPathValues(el, segs, i, out);
    return;
  }
  if (i == segs.length) {
    if (typeof node != "object") out.push(node);
    return;
  }
  if (typeof node != "object") return;
  collectPathValues(node[segs[i]], segs, i + 1, out);
}
function caseLeafMatch(values, op, filterValue) {
  if (op == "exclude") {
    const inSet = (v) => Array.isArray(filterValue) ? filterValue.some((x) => looseEq(x, v)) : looseEq(filterValue, v);
    return !values.some(inSet);
  }
  if (op == "!=" || op == "<>") return !values.some((v) => looseEq(filterValue, v));
  return values.some((v) => evalLeafOp(op, filterValue, v));
}
function flattenAndContent(content, out) {
  for (const c of content) {
    if (c && typeof c == "object" && c.op == "and" && Array.isArray(c.content)) flattenAndContent(c.content, out);
    else out.push(c);
  }
}
function caseLevelLeafInfo(node) {
  if (!node || typeof node != "object") return null;
  if (node.op == "and" || node.op == "or" || node.op == "not") return null;
  const field = node.content?.field;
  if (typeof field != "string") return null;
  if (/(?:^|\.)diagnoses\./.test(field)) return null;
  const cm = field.match(/^cases?\.(.+)$/);
  return { segs: (cm ? cm[1] : field).split("."), op: node.op, value: node.content.value };
}
function evalLeavesInScope(scope, leaves) {
  if (scope == null || typeof scope != "object" || Array.isArray(scope)) return TRI_UNKNOWN;
  const byNext = /* @__PURE__ */ new Map();
  for (const leaf of leaves) {
    const seg = leaf.segs[0];
    if (!byNext.has(seg)) byNext.set(seg, []);
    byNext.get(seg).push(leaf);
  }
  let overall = TRI_TRUE;
  for (const [seg, grp] of byNext) {
    const t = evalChildGroup(scope[seg], grp);
    if (t == TRI_FALSE) return TRI_FALSE;
    if (t == TRI_UNKNOWN) overall = TRI_UNKNOWN;
  }
  return overall;
}
function evalChildGroup(child, grp) {
  if (child === void 0 || child === null) return TRI_UNKNOWN;
  const terminal = [], deeper = [];
  for (const leaf of grp) {
    if (leaf.segs.length == 1) terminal.push(leaf);
    else deeper.push({ segs: leaf.segs.slice(1), op: leaf.op, value: leaf.value });
  }
  const elements = Array.isArray(child) ? child : [child];
  if (!elements.length) return TRI_UNKNOWN;
  let anyUnknown = false;
  for (const el of elements) {
    const t = evalElementAll(el, terminal, deeper);
    if (t == TRI_TRUE) return TRI_TRUE;
    if (t == TRI_UNKNOWN) anyUnknown = true;
  }
  return anyUnknown ? TRI_UNKNOWN : TRI_FALSE;
}
function evalElementAll(el, terminal, deeper) {
  let overall = TRI_TRUE;
  if (terminal.length) {
    const values = [];
    collectPathValues(el, [], 0, values);
    for (const leaf of terminal) {
      const t = !values.length ? TRI_UNKNOWN : caseLeafMatch(values, leaf.op, leaf.value) ? TRI_TRUE : TRI_FALSE;
      if (t == TRI_FALSE) return TRI_FALSE;
      if (t == TRI_UNKNOWN) overall = TRI_UNKNOWN;
    }
  }
  if (deeper.length) {
    const t = evalLeavesInScope(el, deeper);
    if (t == TRI_FALSE) return TRI_FALSE;
    if (t == TRI_UNKNOWN) overall = TRI_UNKNOWN;
  }
  return overall;
}
function diagnosisFilter(d) {
  if (d.age_at_diagnosis === null) return false;
  if (isNotPrimaryDisease(d)) return false;
  return true;
}
function diagnosisIsPrimaryDisease(d) {
  return isPrimaryDisease(d);
}
function primaryDiseasesIsDefined(d) {
  return d.diagnosis_is_primary_disease !== void 0;
}
function diagnosisSort(a, b) {
  if (isPrimaryDisease(a)) return -1;
  if (isPrimaryDisease(b)) return 1;
  if (a.age_at_diagnosis === null && b.age_at_diagnosis === null) {
    return a.submitter_id < b.submitter_id ? -1 : 1;
  }
  if (a.age_at_diagnosis === null) return 1;
  if (b.age_at_diagnosis === null) return -1;
  if (a.age_at_diagnosis < b.age_at_diagnosis) return -1;
  if (a.age_at_diagnosis > b.age_at_diagnosis) return 1;
  return a.submitter_id < b.submitter_id ? -1 : 1;
}
function basicSort(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function mayApplyGroupsetting(v, tw) {
  if (tw.q?.type == "custom-groupset") {
    if (!Array.isArray(tw.q?.customset?.groups)) throw "q.customset.groups is not array";
    for (const group of tw.q.customset.groups) {
      if (!Array.isArray(group.values)) throw "group.values[] not array from tw.q.customset.groups";
      if (group.values.findIndex((i) => i.key == v) != -1) {
        return group.name;
      }
    }
  }
  if (tw.q?.type == "predefined-groupset") {
    if (!Number.isInteger(tw.q.predefined_groupset_idx)) throw "q.predefined_groupset_idx is not an integer";
    if (!tw.term.groupsetting?.lst?.length) throw "term.groupsetting.lst is empty";
    for (const group of tw.term.groupsetting.lst[tw.q.predefined_groupset_idx]) {
      if (!Array.isArray(group.values)) throw "group.values[] not array from tw.term.groupsetting.lst[]";
      if (group.values.findIndex((i) => i.key == v) != -1) {
        return group.name;
      }
    }
  }
}
export {
  filter0Fields,
  flattenCaseByFields
};
//# sourceMappingURL=flattenCase.js.map
