import {
  pickCollectionFraction,
  renderTable
} from "./chunk-DG5GNQSU.js";

// termdb/handlers/termCollection.ts
var SearchHandler = class {
  async init(opts) {
    this.callback = opts.callback;
    this.app = opts.app;
    opts.holder.style("display", "");
    const termlst = opts.details.termlst ?? [];
    const memberType = opts.details.memberType || opts.details.type;
    if (opts.termCollectionSelectionMode === "fraction" && memberType === "numeric") {
      pickCollectionFraction({
        holder: opts.holder,
        term: makeTerm(opts.details, termlst, opts.usecase),
        callback: (tw) => opts.callback(tw)
      });
      return;
    }
    const tableDiv = opts.holder.append("div");
    renderTable({
      columns: [{ label: "VARIABLES" }],
      rows: termlst.map((t) => {
        return [{ value: t.name }];
      }),
      div: tableDiv,
      maxWidth: "30vw",
      maxHeight: "40vh",
      // the button is disabled while the selection cannot be submitted
      noButtonCallback: () => updateSelectBtn(),
      striped: false,
      showHeader: true,
      //false,
      selectAll: true,
      columnButtons: void 0,
      //Leave until table.js is typed
      buttons: void 0
    });
    let categoryTable;
    let ckSource = [];
    if (opts.details.categoryKeys) {
      ckSource = opts.details.categoryKeys;
      const categoryDiv = opts.holder.append("div").style("margin-top", "15px");
      const values = opts.details.termlst[0].values || {};
      categoryTable = categoryDiv.append("div");
      renderTable({
        columns: [{ label: "CATEGORIES" }],
        rows: ckSource.map((ck) => {
          return [{ value: values[ck.key]?.label ?? ck.key, checked: ck.shown }];
        }),
        div: categoryTable,
        maxWidth: "30vw",
        maxHeight: "40vh",
        noButtonCallback: () => updateSelectBtn(),
        striped: false,
        showHeader: true,
        //false,
        selectAll: true,
        columnButtons: void 0,
        //Leave until table.js is typed
        buttons: void 0
      });
    }
    function getRowChecks(div) {
      const trs = div.select("table").select("tbody").node().querySelectorAll("tr");
      return [...trs].map((tr) => tr.querySelectorAll("td")[1]?.querySelector("input")?.checked === true);
    }
    function getSelectedTermlst() {
      const checked = getRowChecks(tableDiv);
      return termlst.filter((term, i) => checked[i]);
    }
    function getCategoryKeys() {
      if (!categoryTable) return void 0;
      const checked = getRowChecks(categoryTable);
      return ckSource.map((ck, i) => ({ key: ck.key, shown: checked[i] }));
    }
    function getSelectionError() {
      if (getSelectedTermlst().length < 2) return "Select at least two variables.";
      if (getCategoryKeys()?.every((ck) => !ck.shown)) return "Select at least one category.";
      return void 0;
    }
    function updateSelectBtn() {
      if (!selectBtn) return;
      const error = getSelectionError();
      selectBtn.property("disabled", Boolean(error)).attr("title", error || null);
    }
    const selectBtn = opts.holder.append("div").style("float", "right").style("padding", "6px 20px").append("button").attr("data-testid", "sjpp-term-collection-select").text("Select").on("click", () => {
      opts.callback({
        // makeTerm() extracts propsByTermId (color, etc) for the selected terms
        ...makeTerm(opts.details, getSelectedTermlst(), opts.usecase),
        categoryKeys: getCategoryKeys()
      });
    });
    updateSelectBtn();
  }
};
function makeTerm(details, termlst, usecase) {
  const propsByTermId = {};
  if (details.propsByTermId) {
    for (const term of termlst) {
      if (details.propsByTermId[term.id]) propsByTermId[term.id] = details.propsByTermId[term.id];
    }
  }
  return {
    type: "termCollection",
    termIds: termlst.map((term) => term.id),
    termlst,
    name: details.name,
    valueTransform: details.valueTransformByPlots?.[usecase?.target],
    // memberType = ds.cohort.termdb.termCollections[].type for client code
    memberType: details.memberType || details.type,
    categoryKeys: details.categoryKeys,
    isleaf: true,
    propsByTermId
  };
}

export {
  SearchHandler
};
//# sourceMappingURL=chunk-IBPBM2YZ.js.map
