function validateTermCollectionTerm(term) {
  if (!Array.isArray(term?.termlst) || !term.termlst.length)
    throw new Error("termCollection requires nonempty term.termlst[]");
  const memberIds = /* @__PURE__ */ new Set();
  const types = /* @__PURE__ */ new Set();
  for (const t of term.termlst) {
    if (typeof t.id != "string" || !t.id) throw new Error("member term id not non-empty string");
    if (typeof t.type != "string" || !t.type) throw new Error("member term type not non-empty string");
    if (memberIds.has(t.id)) throw new Error(`duplicate member term id '${t.id}'`);
    memberIds.add(t.id);
    types.add(t.type == "integer" || t.type == "float" ? "numDict" : t.type);
  }
  if (types.size > 1) throw new Error("termCollection.termlst[] not allowed to mix multiple term types");
  return memberIds;
}
function validateFractionMembers(numerators, denominators, memberIds) {
  if (!Array.isArray(denominators) || !denominators.length) throw new Error("fraction requires nonempty denominators[]");
  if (!Array.isArray(numerators) || !numerators.length) throw new Error("fraction requires nonempty numerators[]");
  if (new Set(denominators).size !== denominators.length) throw new Error("fraction denominators[] contains duplicates");
  if (new Set(numerators).size !== numerators.length) throw new Error("fraction numerators[] contains duplicates");
  for (const id of denominators) {
    if (typeof id != "string" || !id) throw new Error("fraction denominator id not non-empty string");
    if (!memberIds.has(id)) throw new Error(`fraction denominator '${id}' is not a collection member`);
  }
  for (const id of numerators) {
    if (typeof id != "string" || !id) throw new Error("fraction numerator id not non-empty string");
    if (!denominators.includes(id)) throw new Error(`fraction numerator '${id}' is not included in denominators[]`);
  }
}
const FRACTION_TW_TYPE = "TermCollectionTWFraction";
function isFractionTw(tw) {
  return tw?.type === FRACTION_TW_TYPE && tw?.term?.type === "termCollection";
}
function getFractionTvsTerm(tw) {
  if (!isFractionTw(tw)) throw new Error("not a fraction termCollection tw");
  const term = structuredClone(tw.term);
  const memberIds = term.termlst?.length ? validateTermCollectionTerm(term) : new Set(term.termIds || []);
  const denominators = tw.q?.denominators?.length ? [...tw.q.denominators] : [...memberIds];
  const numerators = tw.q?.numerators?.length ? [...tw.q.numerators] : [...denominators];
  validateFractionMembers(numerators, denominators, memberIds);
  term.numerators = numerators;
  term.denominators = denominators;
  return term;
}
function validateTermCollectionFraction(q, term) {
  const memberIds = validateTermCollectionTerm(term);
  validateFractionMembers(q?.numerators, q?.denominators, memberIds);
  if (q.mode === "discrete" && q.type !== "regular-bin" && q.type !== "custom-bin")
    throw new Error("discrete fraction termCollection requires regular-bin or custom-bin q.type");
}
export {
  FRACTION_TW_TYPE,
  getFractionTvsTerm,
  isFractionTw,
  validateFractionMembers,
  validateTermCollectionFraction,
  validateTermCollectionTerm
};
//# sourceMappingURL=termCollection.js.map
