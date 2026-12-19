// dom/eventImages.ts
function renderEventImages(holder, images) {
  holder.text("");
  const buttons = holder.append("div").style("margin-bottom", "4px");
  const preview = holder.append("div").attr("data-testid", "sjpp-event-image-preview").style("display", "none").style("margin-top", "5px");
  let active = null;
  const setActive = (button) => {
    if (active)
      active.attr("aria-pressed", "false").style("font-weight", "").style("background-color", "").style("color", "");
    active = button;
    if (button)
      button.attr("aria-pressed", "true").style("font-weight", "bold").style("background-color", "#255398").style("color", "white");
  };
  for (const image of images) {
    const button = buttons.append("button").attr("type", "button").attr("aria-pressed", "false").style("margin", "3px").text(image.label);
    button.on("click", () => {
      preview.selectAll("*").remove();
      if (active == button) {
        setActive(null);
        preview.style("display", "none");
        return;
      }
      setActive(button);
      preview.style("display", "");
      const div = preview.append("div").style("width", "min(800px, 75vw)").style("max-height", "70vh").style("overflow", "auto").style("border", "1px solid #ccc");
      div.append("img").attr("alt", image.label).style("display", "block").style("width", "100%").on("error", () => div.text("Error: Could not display image")).attr("src", image.src);
    });
  }
}

export {
  renderEventImages
};
//# sourceMappingURL=chunk-LVFWXUUX.js.map
