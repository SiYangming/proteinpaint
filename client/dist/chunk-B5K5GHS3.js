// mass/search/constants.ts
var MIN_PROMPT_LENGTH_FOR_GENE_SEARCH = 2;
var MIN_PROMPT_LENGTH_FOR_DICT_SEARCH = 3;
var MAX_PROMPT_LENGTH_FOR_OMNISEARCH = 20;
function withinLength(prompt, min) {
  return min <= prompt.length && prompt.length <= MAX_PROMPT_LENGTH_FOR_OMNISEARCH;
}

export {
  MIN_PROMPT_LENGTH_FOR_GENE_SEARCH,
  MIN_PROMPT_LENGTH_FOR_DICT_SEARCH,
  withinLength
};
//# sourceMappingURL=chunk-B5K5GHS3.js.map
