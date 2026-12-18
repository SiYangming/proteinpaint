import {
  select_default
} from "./chunk-I6Y4O3RR.js";

// plots/tileCard.ts
var CARD_W = 230;
var CARD_MIN_H = 235;
var BORDER_COLOR = "#e5e7eb";
var BORDER_HOVER_COLOR = "#9ca3af";
var CARD_OUTER_W = CARD_W + 26;
function makeTileGrid(holder) {
  return holder.append("div").style("display", "grid").style("grid-template-columns", `repeat(auto-fill, ${CARD_OUTER_W}px)`).style("grid-auto-flow", "row dense").style("gap", "14px").style("margin-top", "10px").style("white-space", "normal");
}
var expandedInGrid = /* @__PURE__ */ new WeakMap();
var NO_EXPAND_SELECTOR = 'button,select,input,textarea,label,a,[role="button"],[role="tab"],[data-no-expand]';
function tileExpandState(self, key) {
  return {
    open: self.expandedTileKey === key,
    onToggle: (open) => {
      if (open) self.expandedTileKey = key;
      else if (self.expandedTileKey === key) self.expandedTileKey = null;
    }
  };
}
function makeTileCard(grid, opts) {
  const card = grid.append("div").style("border", `1px ${opts.disabled ? "dashed" : "solid"} ${BORDER_COLOR}`).style("border-radius", "8px").style("padding", "10px 12px").style("background", opts.disabled ? "#f9fafb" : "#fff").style("min-width", "0");
  const fixedH = opts.uniform && opts.fixedHeight;
  const setFootprint = () => {
    if (!opts.uniform) return;
    card.style("width", `${CARD_W}px`).style("min-height", `${CARD_MIN_H}px`);
    if (fixedH) card.style("height", `${CARD_MIN_H}px`);
  };
  if (opts.uniform) {
    setFootprint();
    card.style("display", "flex").style("flex-direction", "column");
  }
  const header = card.append("div").style("display", "flex").style("align-items", "baseline").style("gap", "8px").style("flex-wrap", "wrap");
  header.append("span").style("font-weight", "600").style("font-size", ".9em").style("min-width", "0").style("color", opts.disabled ? "#9ca3af" : "#111827").text(opts.title);
  if (opts.subtitle) {
    card.append("div").style("font-size", ".75em").style("color", "#6b7280").style("margin", "2px 0 4px 0").text(opts.subtitle);
  }
  const face = card.append("div");
  if (fixedH) face.style("flex", "1 1 auto").style("min-height", "0").style("overflow", "hidden");
  const expand = opts.expand;
  if (!expand) return face;
  const expandedBody = card.append("div").style("display", "none").style("overflow-x", "auto");
  const gridNode = opts.openGroup || grid.node();
  let isOpen = false;
  let hovered = false;
  const setBorder = () => card.style("border-color", hovered && !isOpen ? BORDER_HOVER_COLOR : BORDER_COLOR);
  card.style("transition", "border-color .15s").on("mouseenter", () => {
    hovered = true;
    setBorder();
  }).on("mouseleave", () => {
    hovered = false;
    setBorder();
  });
  const toggleBtn = header.append("span").attr("role", "button").attr("tabindex", "0").style("margin-left", "auto").style("cursor", "pointer").style("color", "#9ca3af").style("font-size", "1em").style("line-height", "1").on("mouseover", function() {
    select_default(this).style("color", "#374151");
  }).on("mouseout", function() {
    select_default(this).style("color", "#9ca3af");
  });
  const setToggleBtn = () => toggleBtn.text(isOpen ? "\u2921" : "\u2922").attr("title", isOpen ? "Collapse" : "Expand").attr("aria-label", `${isOpen ? "Collapse" : "Expand"} ${opts.title}`).attr("aria-expanded", String(isOpen));
  setToggleBtn();
  const collapse = () => {
    if (!isOpen) return;
    isOpen = false;
    if (expandedInGrid.get(gridNode) === collapse) expandedInGrid.delete(gridNode);
    const bodyNode = expandedBody.node();
    bodyNode.replaceChildren();
    expandedBody.style("display", "none");
    face.style("display", null);
    card.style("grid-column", null).style("cursor", "pointer");
    setFootprint();
    setToggleBtn();
    setBorder();
    expand.onToggle?.(false);
  };
  const open = (scroll) => {
    if (isOpen) return;
    expandedInGrid.get(gridNode)?.();
    isOpen = true;
    expandedInGrid.set(gridNode, collapse);
    face.style("display", "none");
    card.style("grid-column", "1 / -1").style("width", null).style("min-height", null).style("height", null).style("cursor", null);
    expandedBody.style("display", null);
    expandedBody.node().replaceChildren();
    setToggleBtn();
    setBorder();
    expand.onToggle?.(true);
    const holder = expandedBody.append("div").style("padding", "4px 4px 0 4px");
    try {
      const p = expand.render(holder);
      if (p instanceof Promise) {
        const wait = holder.append("div").style("color", "#6b7280").style("font-size", ".85em").text("Loading\u2026");
        p.catch((err) => renderTileError(holder, err, null)).finally(() => wait.remove());
      }
    } catch (err) {
      renderTileError(holder, err, null);
    }
    if (scroll) card.node().scrollIntoView?.({ block: "nearest", behavior: "smooth" });
  };
  toggleBtn.on("click", (event) => {
    event.stopPropagation();
    if (isOpen) collapse();
    else open(true);
  }).on("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (isOpen) collapse();
      else open(true);
    }
  });
  card.style("cursor", "pointer").on("click", (event) => {
    if (isOpen) return;
    const t = event.target;
    if (t?.closest?.(NO_EXPAND_SELECTOR)) return;
    open(true);
  });
  if (expand.open) (expand.faceDrawn || Promise.resolve()).finally(() => open(false));
  return face;
}
function renderTileError(holder, err, self) {
  holder.append("div").style("color", "#b91c1c").style("font-size", ".8em").text(`Failed to render: ${err?.message || err}`);
  if (self?.app?.opts?.debug) console.error(err);
}
function renderPlaceholderCard(grid, title, note) {
  const body = makeTileCard(grid, { title, disabled: true, uniform: true });
  body.style("flex", "1").style("display", "flex").style("align-items", "center").style("justify-content", "center").append("div").style("font-size", ".75em").style("color", "#9ca3af").style("max-width", "200px").style("text-align", "center").text(note);
  return body;
}
function makeAsyncCard(grid, opts) {
  const slot = grid.append("div").style("display", "contents");
  makeTileCard(slot, { title: opts.title, uniform: true, fixedHeight: true }).append("div").style("color", "#6b7280").style("font-size", ".85em").text("Loading\u2026");
  opts.data.then(
    (data) => {
      if (!slot.node().isConnected) return;
      slot.node().replaceChildren();
      if (data == null) {
        slot.remove();
        return;
      }
      let faceDone;
      const faceDrawn = new Promise((resolve) => faceDone = resolve);
      const face = makeTileCard(slot, {
        title: opts.title,
        uniform: true,
        fixedHeight: true,
        openGroup: grid.node(),
        expand: {
          open: opts.open,
          faceDrawn,
          onToggle: opts.onToggle,
          render: (holder) => opts.renderExpanded(holder, data)
        }
      });
      new Promise((resolve) => resolve(opts.renderFace(face, data))).catch((e) => renderTileError(face, e, null)).finally(faceDone);
    },
    (e) => {
      if (!slot.node().isConnected) return;
      slot.node().replaceChildren();
      renderTileError(makeTileCard(slot, { title: opts.title, uniform: true, fixedHeight: true }), e, null);
    }
  );
  return slot;
}

export {
  makeTileGrid,
  tileExpandState,
  makeTileCard,
  renderTileError,
  renderPlaceholderCard,
  makeAsyncCard
};
//# sourceMappingURL=chunk-HYXYK556.js.map
