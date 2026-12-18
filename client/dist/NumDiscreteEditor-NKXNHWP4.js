import {
  NumCustomBinEditor
} from "./chunk-KWZLHAAP.js";
import {
  NumRegularBinEditor
} from "./chunk-RCNKZY6I.js";
import {
  HandlerBase,
  Tabs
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
import "./chunk-X342RRJA.js";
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

// termsetting/handlers/NumDiscreteEditor.ts
var NumDiscreteEditor = class extends HandlerBase {
  constructor(opts, handler) {
    super(opts);
    this.dom = {};
    this.boundaryInclusion = "stopinclusive";
    this.activeTab = "regular-bin";
    this.termsetting = opts.termsetting;
    this.tw = opts.termsetting.tw;
    this.handler = handler;
    this.editorsByType = {
      "regular-bin": new NumRegularBinEditor(this),
      "custom-bin": new NumCustomBinEditor(this)
    };
    if (this.tw.term.bins?.default.type != "regular-bin") this.activeTab = "custom-bin";
  }
  setDefaultBoundaryInclusion() {
    if (this.tw.q.mode == "discrete") {
      if (this.tw.q.type == "regular-bin")
        this.boundaryInclusion = this.tw.q.startinclusive ? "startinclusive" : "stopinclusive";
      else this.boundaryInclusion = this.tw.q.lst[0].startinclusive ? "startinclusive" : "stopinclusive";
    } else {
      this.boundaryInclusion = "stopinclusive";
    }
  }
  async showEditMenu(div) {
    if (this.dom.boundaryInclusionDiv) {
      if (div.node().contains(this.dom.boundaryInclusionDiv.node())) {
        await this.handler.density.showViolin(this.dom.density_div);
        if (this.tabs?.tabs) {
          const tab = this.tabs.tabs[this.activeTab == "regular-bin" ? 0 : 1];
          await this.editorsByType[this.activeTab].render(tab.contentHolder);
        } else if (this.dom.typeInputsDiv) {
          await this.editorsByType[this.activeTab].render(this.dom.typeInputsDiv);
        }
        return;
      } else delete this.dom.boundaryInclusionDiv;
    }
    this.dom.density_div = div.append("div");
    await this.handler.density.showViolin(this.dom.density_div);
    this.mayShowValueconversionMsg(div);
    const self = this.termsetting;
    if (self.term && !self.term.bins) {
      self.handler.showLoading(div);
      const tw = {
        term: self.term,
        q: self.q
        /*, $id: ''*/
      };
      try {
        await self.vocabApi.setTermBins(tw);
      } catch (e) {
        div.append("div").attr("class", "sja_errorbar").text(e);
      }
      this.handler.hideLoading();
    }
    this.tw = this.termsetting.tw;
    this.setDefaultBoundaryInclusion();
    this.renderBoundaryInclusionInput(div);
    this.renderTypeInputs(div);
  }
  renderBoundaryInclusionInput(div) {
    this.dom.boundaryInclusionDiv = div.append("div");
    this.dom.boundaryInclusionDiv.append("span").style("padding", "5px").style("color", "rgb(136, 136, 136)").html("Boundary Inclusion");
    const x = '<span style="font-family:Times;font-style:italic">x</span>';
    this.dom.boundaryInput = this.dom.boundaryInclusionDiv.append("select").style("margin-left", "10px").on("change", () => {
      this.boundaryInclusion = this.dom.boundaryInput.property("value");
      if (this.activeTab == "custom-bin") this.editorsByType[this.activeTab].handleInputChange();
      const q = this.editorsByType["regular-bin"].q;
      q.startinclusive = this.boundaryInclusion === "startinclusive";
      q.stopinclusive = this.boundaryInclusion === "stopinclusive";
    });
    const options = [];
    if (this.termsetting?.opts?.usecase?.target == "runChart2") {
    } else {
      options.push({ value: "stopinclusive", html: `start &lt; ${x} &le; end` });
    }
    options.push({ value: "startinclusive", html: `start &le; ${x} &lt; end` });
    this.dom.boundaryInput.selectAll("option").data(options).enter().append("option").property("value", (d) => d.value).property("selected", (d) => d.value === this.boundaryInclusion).html((d) => d.html);
  }
  renderTypeInputs(_div) {
    this.dom.binsDiv = _div.append("div");
    const div = this.dom.typeInputsDiv = this.dom.binsDiv.append("div").style("margin", "10px");
    if (this.tw.term.bins?.default.type == "custom-bin") {
      this.editorsByType["custom-bin"].render(div);
      return;
    }
    if (this.tw.term.bins?.default.type != "regular-bin")
      throw "self.bins.default.type is neither regular-bin or custom-bin, cannot render ui";
    const tabs = [
      {
        active: this.tw.q.type == "regular-bin",
        label: "Same bin size",
        callback: async (_, tab) => {
          if (tab.isInitialized) return;
          this.activeTab = "regular-bin";
          await this.editorsByType["regular-bin"].render(tab.contentHolder);
        }
      },
      {
        active: this.tw.q.type == "custom-bin",
        label: "Varying bin sizes",
        callback: async (event, tab) => {
          if (tab.isInitialized) return;
          this.activeTab = "custom-bin";
          await this.editorsByType["custom-bin"].render(tab.contentHolder);
        }
      }
    ];
    this.tabs = new Tabs({ holder: div, tabs });
    this.tabs.main();
  }
  getEditedQ(destroyDom = true) {
    this.boundaryInclusion = this.dom.boundaryInput.property("value");
    return this.editorsByType[this.activeTab].getEditedQ(destroyDom);
    if (destroyDom) this.destroy();
  }
  undoEdits() {
    this.setDefaultBoundaryInclusion();
    this.dom.boundaryInput.property("value", this.boundaryInclusion);
    this.editorsByType[this.activeTab].undoEdits();
  }
  destroy() {
    for (const name of Object.keys(this.dom)) {
      this.dom[name].remove();
      delete this.dom[name];
    }
  }
};
export {
  NumDiscreteEditor
};
//# sourceMappingURL=NumDiscreteEditor-NKXNHWP4.js.map
