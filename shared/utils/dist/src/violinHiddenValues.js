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
export {
  getViolinHiddenValues
};
//# sourceMappingURL=violinHiddenValues.js.map
