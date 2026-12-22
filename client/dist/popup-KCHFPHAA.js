import {
  sayerror
} from "./chunk-DG5GNQSU.js";
import "./chunk-FTRQE7MV.js";
import {
  Menu
} from "./chunk-AHPCXZV3.js";
import "./chunk-BJT3DRV6.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-QCLZ5DUA.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-O3WSBXEW.js";
import "./chunk-PTSFZXIV.js";
import "./chunk-2DGBNLMN.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-ZZEAF6WQ.js";
import "./chunk-VCLXRPF3.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-P4TS6YMS.js";
import "./chunk-FDENPSA2.js";
import "./chunk-HS5PO5ZQ.js";

// mass/search/popup.ts
var ResultsPopup = class {
  constructor(inputNode, opts) {
    /** the "No match" message is shown once at the first miss, not on every keystroke */
    this.noMatchShown = false;
    this.inputNode = inputNode;
    this.noMatchText = opts.noMatchText;
    this.tip = new Menu({ padding: "5px" });
    this.resultDiv = this.tip.d.style("border-left", "solid 1px rgb(133,182,225)").style("padding-left", "5px").attr("tabindex", -1);
  }
  /** empty the popup; hide it, or keep it open under the input */
  clear(opts = {}) {
    this.tip.clear();
    if (opts.hide) this.tip.hide();
    else this.tip.showunder(this.inputNode);
  }
  /** dismiss the popup and forget the no-match state (input cleared, tab left, plot launched) */
  hide() {
    clearTimeout(this.noResultTimer);
    this.noMatchShown = false;
    this.clear({ hide: true });
  }
  /** show a table with one <tr> per row, rendered by `renderRow` */
  showRows(rows, renderRow) {
    clearTimeout(this.noResultTimer);
    this.noMatchShown = false;
    this.clear({ hide: !rows.length });
    if (!rows.length) return;
    const table = this.resultDiv.append("table");
    for (const row of rows) renderRow(table.append("tr"), row);
  }
  /** "No match" message, auto-hidden after a delay. Tracked so successive misses don't stack timers and
   * showRows can cancel it. */
  showNoMatch() {
    if (this.noMatchShown) return;
    this.noMatchShown = true;
    this.clear();
    this.resultDiv.append("div").text(this.noMatchText).style("padding", "3px 3px 3px 0px").style("opacity", 0.5);
    clearTimeout(this.noResultTimer);
    this.noResultTimer = setTimeout(() => this.clear({ hide: true }), 1500);
  }
  /** replace the popup content with a titled holder for an inline picker */
  openPicker(title, anchor) {
    this.tip.clear();
    this.tip.showunder(anchor || this.inputNode);
    const holder = this.resultDiv.append("div").style("margin", "10px");
    if (title) holder.append("div").style("margin-bottom", "5px").text(title);
    return holder;
  }
  /** `anchor`: the clicked button, so the message opens under it. The popup is hidden once a gene is selected,
   * so it is shown again here; otherwise an error from a button click would be invisible. */
  showError(e, anchor) {
    this.tip.showunder(anchor || this.inputNode);
    sayerror(this.resultDiv, "Error: " + (e?.message || e));
  }
};
export {
  ResultsPopup
};
//# sourceMappingURL=popup-KCHFPHAA.js.map
