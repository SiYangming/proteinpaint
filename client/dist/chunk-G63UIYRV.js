// mass/search/buttons.ts
function addActionButton(parent, deps, opts) {
  return parent.append("button").attr("type", "button").attr("class", "sja_menuoption").attr("data-testid", opts.testid).style("display", "inline-block").style("margin", "0px 3px").style("padding", "5px 10px").style("border-radius", "5px").style("border", "none").style("cursor", "pointer").text(opts.label).on("click", function() {
    opts.onClick(this).catch((e) => deps.popup.showError(e, this));
  });
}

export {
  addActionButton
};
//# sourceMappingURL=chunk-G63UIYRV.js.map
