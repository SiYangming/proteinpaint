// dom/escapeHtml.ts
function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

export {
  escapeHtml
};
//# sourceMappingURL=chunk-MYV2MMQH.js.map
