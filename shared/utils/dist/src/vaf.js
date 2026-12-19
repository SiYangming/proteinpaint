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
export {
  getVafCounts
};
//# sourceMappingURL=vaf.js.map
