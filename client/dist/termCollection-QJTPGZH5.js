import {
  HandlerBase,
  getFractionSelectionError,
  renderFractionSelection,
  renderTable
} from "./chunk-WUBUTTA3.js";
import "./chunk-QDZDBASA.js";
import "./chunk-OTH5U3FT.js";
import "./chunk-BXY7UE6M.js";
import "./chunk-MYV2MMQH.js";
import "./chunk-XVFXIYTF.js";
import "./chunk-TVJOSRCH.js";
import "./chunk-URWGFTKV.js";
import "./chunk-Q5FTV2XM.js";
import "./chunk-CDLFXYFZ.js";
import "./chunk-GXWHWS7A.js";
import {
  termItemType
} from "./chunk-X342RRJA.js";
import "./chunk-IOMSXWGE.js";
import "./chunk-ASEZQPPW.js";
import "./chunk-PF4DSFDR.js";
import "./chunk-HYACCC2S.js";
import "./chunk-6YMJSQWF.js";
import "./chunk-TLT4YIG3.js";
import "./chunk-SQLCVSQE.js";
import "./chunk-I6Y4O3RR.js";
import "./chunk-BD2KF65J.js";
import "./chunk-HS5PO5ZQ.js";

// termsetting/handlers/termCollection.ts
var TermCollectionHandler = class extends HandlerBase {
  //main menu dom elements before drag and drop divs are added
  constructor(opts) {
    super(opts);
    this.dom = {};
    this.termsetting = opts.termsetting;
    this.tw = opts.termsetting.tw;
    this.dom.holder = opts.holder || this.termsetting.dom.tip.d;
  }
  async showEditMenu(div) {
    const self = this.termsetting;
    div.selectAll("*").remove();
    const terms = self.term.termlst;
    const groupDiv = div.append("div");
    const callback = this.tw.term.memberType == "numeric" ? self.tw.type === "TermCollectionTWFraction" ? addFractionTable(self, groupDiv, terms) : addNumericTable(self, groupDiv, terms) : addCategoricalTable(self, groupDiv, terms);
    const buttons = div.append("div").style("padding", "6px 20px");
    buttons.append("button").attr("data-testid", "sjpp-term-collection-members-apply").text("Apply").on("click", callback);
  }
  async showBinsEditMenu(div) {
    const self = this.termsetting;
    div.selectAll("*").remove();
    const { NumericHandler } = await import("./NumericHandler-ZNUC23I2.js");
    const { NumDiscreteEditor } = await import("./NumDiscreteEditor-NKXNHWP4.js");
    const numericHandler = new NumericHandler({ termsetting: self });
    const densityData = { min: 0, max: 1 };
    numericHandler.density_data = densityData;
    numericHandler.density.density_data = densityData;
    numericHandler.density.no_density_data = true;
    numericHandler.density.showViolin = async (div2) => {
      div2.selectAll("*").remove();
      div2.append("div").style("padding", "10px 5px").text("Fraction range is 0 to 1.");
      return densityData;
    };
    numericHandler.density.setBinLines = async () => {
    };
    const editor = new NumDiscreteEditor({ termsetting: self }, numericHandler);
    await editor.showEditMenu(div.append("div"));
    const buttons = div.append("div").style("margin", "0px 0px 10px 12px");
    buttons.append("button").attr("data-testid", "sjpp-term-collection-bins-apply").text("Apply").on("click", () => {
      const editedQ = editor.getEditedQ();
      self.q = {
        ...editedQ,
        denominators: self.q.denominators,
        numerators: self.q.numerators
      };
      self.dom.tip.hide();
      self.api.runCallback();
    });
    buttons.append("button").style("margin-left", "8px").text("Reset").on("click", () => editor.undoEdits());
  }
  getPillStatus() {
    return this.tw.getStatus(this.termsetting.usecase);
  }
};
function addFractionTable(self, div, terms) {
  const selection = {
    numerators: self.q.numerators?.slice() || [],
    denominators: self.q.denominators?.slice() || []
  };
  renderFractionSelection({
    holder: div,
    termlst: terms,
    selection,
    propsByTermId: self.term.propsByTermId
  });
  return () => {
    const error = getFractionSelectionError(selection);
    if (error) return window.alert(error);
    const q = self.q;
    q.denominators = selection.denominators;
    q.numerators = selection.numerators;
    self.api.runCallback();
  };
}
function addNumericTable(self, div, terms) {
  const selectedRows = getSelectedRows(self, terms);
  const rows = [];
  for (const [index, term] of terms.entries()) {
    const selected = selectedRows.includes(index);
    const checked = selected && self.q.numerators?.includes(term.id) ? "checked" : "";
    const disabled = selected ? "" : "disabled";
    rows.push([
      {},
      {
        html: `<input type='checkbox' data-testid='sjpp-term-collection-sort-member' ${checked} ${disabled} />`
      }
    ]);
  }
  const columns = [getTermNameColumn(self, terms), { label: "Use for sorting" }];
  const noButtonCallback = () => {
    for (const tr of div.select("table").select("tbody").node().querySelectorAll("tr")) {
      const memberCheckbox = tr.querySelector(
        'input[type="checkbox"]:not([data-testid="sjpp-term-collection-sort-member"])'
      );
      const sortingCheckbox = tr.querySelector(
        '[data-testid="sjpp-term-collection-sort-member"]'
      );
      if (!memberCheckbox || !sortingCheckbox) continue;
      sortingCheckbox.disabled = !memberCheckbox.checked;
      if (!memberCheckbox.checked) sortingCheckbox.checked = false;
    }
  };
  renderTable({
    rows,
    columns,
    div,
    maxHeight: "40vh",
    noButtonCallback,
    striped: false,
    showHeader: true,
    //false,
    selectedRows,
    columnButtons: void 0,
    //Leave until table.js is typed
    buttons: void 0
  });
  return () => {
    const q = self.q;
    const trs = div.select("table").select("tbody").node().querySelectorAll("tr");
    q.lst = getSelectedTermIds(terms, trs);
    q.numerators = terms.filter((term, i) => {
      const checked = trs[i].querySelector('[data-testid="sjpp-term-collection-sort-member"]')?.checked;
      return checked === true;
    }).map((t) => t.id);
    self.api.runCallback();
  };
}
function addCategoricalTable(self, div, terms) {
  const rows = [];
  for (let i = 0; i < terms.length; i++) {
    rows.push([{}]);
  }
  const selectedRows = getSelectedRows(self, terms);
  const columns = [getTermNameColumn(self, terms)];
  renderTable({
    rows,
    columns,
    div: div.append("div").style("margin-top", "10px"),
    maxWidth: "30vw",
    maxHeight: "40vh",
    noButtonCallback: () => {
    },
    striped: false,
    showHeader: true,
    //false,
    selectedRows,
    columnButtons: void 0,
    //Leave until table.js is typed
    buttons: void 0
  });
  const categoryDiv = div.append("div").style("margin-top", "15px");
  const values = Object.assign({}, ...self.tw.term.termlst?.map((t) => t.values || {}) ?? []);
  const categoryTable = categoryDiv.append("div");
  const ckSource = self.tw.q.categoryKeys || self.tw.term.categoryKeys || [];
  renderTable({
    columns: [{ label: "CATEGORIES" }],
    rows: ckSource.map((ck) => {
      return [{ value: values[ck.key]?.label ?? ck.key, checked: ck.shown }];
    }),
    div: categoryTable,
    maxWidth: "30vw",
    maxHeight: "40vh",
    noButtonCallback: () => {
    },
    // FIXME to supply a real callback
    striped: false,
    showHeader: true,
    //false,
    selectAll: true,
    columnButtons: void 0,
    //Leave until table.js is typed
    buttons: void 0
  });
  return () => {
    const trs = div.select("table").select("tbody").node().querySelectorAll("tr");
    self.q.lst = getSelectedTermIds(terms, trs);
    const catTrs = categoryTable.select("table").select("tbody").node().querySelectorAll("tr");
    self.q.categoryKeys = ckSource.map((ck, i) => {
      const checked = catTrs[i].querySelectorAll("td")[1].querySelector("input")?.checked;
      return { key: ck.key, shown: !!checked };
    });
    self.api.runCallback();
  };
}
function getSelectedRows(self, terms) {
  const selectedIds = self.q.lst?.length > 0 ? new Set(self.q.lst) : new Set(self.term.termIds?.length > 0 ? self.term.termIds : terms.map((term) => term.id));
  return terms.map((term, index) => selectedIds.has(term.id) ? index : -1).filter((index) => index !== -1);
}
function getSelectedTermIds(terms, trs) {
  return terms.filter((_, i) => trs[i].querySelectorAll("td")[1].querySelector("input")?.checked === true).map((term) => term.id);
}
function getTermNameColumn(self, terms) {
  if (!terms?.[0]) throw new Error("terms[0] missing");
  return {
    label: termItemType(terms[0]),
    fillCell(td, index) {
      const term = terms[index];
      const color = self.term.propsByTermId?.[term.id]?.color || term.color;
      if (color) {
        td.append("span").attr("data-testid", "sjpp-term-collection-member-color").style("display", "inline-block").style("width", "10px").style("height", "10px").style("margin-right", "5px").style("background-color", color);
      }
      td.append("span").text(term.name);
    }
  };
}
function fillTW(tw) {
  if (!tw.type) tw.type = "termCollection";
  if (!tw.q) tw.q = { mode: "continuous", type: "compositePercentage" };
  else tw.q.mode = "continuous";
  return tw;
}
export {
  TermCollectionHandler,
  fillTW
};
//# sourceMappingURL=termCollection-QJTPGZH5.js.map
