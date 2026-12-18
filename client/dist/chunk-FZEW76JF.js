import {
  getTermLabelSuffix
} from "./chunk-X342RRJA.js";
import {
  getColors
} from "./chunk-IOMSXWGE.js";

// termdb/handlers/junction.customTerm.ts
var junctionCustomTermSource = "junction";
function makeJunctionCustomTerm(junctions, eventlabel, termSampleTypes) {
  const entry = makeEntry(junctions, eventlabel);
  if (!termSampleTypes?.sampleTypes?.length) return entry;
  entry.tw.term = withSampleTypes(entry.tw.term, termSampleTypes);
  entry.name = entry.tw.term.name;
  entry.id += `:${termSampleTypes.sampleTypes.join(",")}`;
  return entry;
}
function makeEntry(junctions, eventlabel) {
  if (!junctions.length) throw new Error("junctions[] is empty");
  if (!eventlabel) {
    const term = junctions[0];
    return {
      id: `junction:${term.id}`,
      name: term.name,
      source: junctionCustomTermSource,
      tw: {
        term,
        q: { mode: "continuous" }
      }
    };
  }
  const termlst = [...new Map(junctions.map((term) => [term.id, term])).values()];
  const colorScale = getColors(termlst.length);
  const termIds = termlst.map((term) => term.id);
  return {
    id: `junction-event:${eventlabel}`,
    name: eventlabel,
    source: junctionCustomTermSource,
    eventlabel,
    tw: {
      term: {
        type: "termCollection",
        isCustom: true,
        memberType: "numeric",
        name: eventlabel,
        termIds,
        termlst,
        propsByTermId: Object.fromEntries(termlst.map((term) => [term.id, { color: colorScale(term.id) }])),
        isleaf: true
      },
      q: {
        mode: "continuous",
        type: "values",
        lst: termIds,
        numerators: termIds
      }
    }
  };
}
function withSampleTypes(term, termSampleTypes) {
  const { sampleTypes, sampleTypeLabel } = termSampleTypes;
  const t = { ...term, sampleTypes, sampleTypeLabel };
  const oldSuffix = getTermLabelSuffix(term);
  const name = oldSuffix && term.name.endsWith(oldSuffix) ? term.name.slice(0, -oldSuffix.length) : term.name;
  t.name = name + getTermLabelSuffix(t);
  if (Array.isArray(term.termlst)) t.termlst = term.termlst.map((m) => ({ ...m, sampleTypes }));
  return t;
}

export {
  junctionCustomTermSource,
  makeJunctionCustomTerm,
  withSampleTypes
};
//# sourceMappingURL=chunk-FZEW76JF.js.map
