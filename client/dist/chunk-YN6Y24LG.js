import {
  getVolcanoHandler,
  withOthersGroup
} from "./chunk-WUBUTTA3.js";
import {
  dofetch3
} from "./chunk-Q5FTV2XM.js";
import {
  STARBURST_COLORS
} from "./chunk-IOMSXWGE.js";
import {
  rgb
} from "./chunk-BD2KF65J.js";

// plots/volcano/colors.ts
function getGroupColors(config) {
  if (config?.termType == "dnaMethylation")
    return { caseColor: STARBURST_COLORS.same, controlColor: STARBURST_COLORS.opposite };
  const groups = config?.samplelst?.groups;
  const termValues = config?.tw?.term?.values;
  const rawDown = termValues?.[groups?.[0]?.name]?.color || "red";
  const rawUp = termValues?.[groups?.[1]?.name]?.color || "blue";
  return {
    controlColor: toHex(rawDown, "red"),
    caseColor: toHex(rawUp, "blue")
  };
}
function toHex(color, fallback) {
  const c = rgb(color || fallback);
  return c.displayable() ? c.formatHex() : rgb(fallback).formatHex();
}

// plots/volcano/model/VolcanoModel.ts
var VolcanoModel = class {
  /** TODO: This model is used in both the volcano and gsea.
   * In the future, create base model in DA and use specific
   * classes for the volcano and gsea. */
  constructor(plot, termType) {
    this.plot = plot;
    this.app = plot.app;
    this.termType = termType;
  }
  /** looked up on use, not in the constructor: a volcano of an unsupported type is still created,
   * and fails when it asks for data */
  get handler() {
    return getVolcanoHandler(this.termType);
  }
  async getData(config, settings) {
    this.config = config;
    this.settings = settings;
    const handler = this.handler;
    const body = await handler.getRequestBody(this);
    const response = await dofetch3(handler.route, { body, signal: this.plot.api?.getAbortSignal() });
    if (handler.comparesGroups && response && !response.error) {
      response.daRequest = body;
      this.setGroupSizes(response);
    }
    return response;
  }
  /** Parameters telling the server to run the `volcano` Rust renderer and return a
   * volcano PNG + top-significant rows instead of the full dot list. */
  getVolcanoRender() {
    const dotRadius = Math.max(this.settings.width, this.settings.height) / 80;
    const { caseColor, controlColor } = getGroupColors(this.config);
    const axis = this.handler.getEffectAxis?.(this.settings) || { cutoff: this.settings.foldChangeCutoff };
    const render = {
      significanceThresholds: {
        pValueCutoff: this.settings.pValue,
        pValueType: this.settings.pValueType,
        foldChangeCutoff: axis.cutoff
      },
      ...axis.xField ? { xField: axis.xField } : {},
      ...axis.centerX ? { centerX: true } : {},
      pixelWidth: this.settings.width,
      pixelHeight: this.settings.height,
      colorSignificant: toHex(this.settings.defaultSignColor, "red"),
      colorSignificantUp: caseColor,
      colorSignificantDown: controlColor,
      colorNonsignificant: toHex(this.settings.defaultNonSignColor, "black"),
      dotRadius,
      maxInteractiveDots: this.settings.maxInteractiveDots,
      // Render the PNG at device-pixel resolution so it stays sharp on
      // retina screens. The server reports the plot extent in CSS-space,
      // so SVG overlay coords are unaffected.
      //
      // Oversample by 2× so the PNG also stays sharp when the user
      // *zooms in after* the initial render (the captured DPR is frozen
      // at fetch time — bigger headroom = more tolerable post-render
      // zoom before pixelation appears). The server clamp keeps the
      // bitmap memory bounded.
      devicePixelRatio: (typeof window !== "undefined" ? window.devicePixelRatio : 1) * 2
    };
    return render;
  }
  //This is a workaround until the server can accept an arr of confounder tws
  addConfounderTw(body) {
    const confounders = this.config?.confounderTws;
    if (confounders?.length) {
      body.tw = this.config.confounderTws[0];
      if (confounders.length > 1) body.tw2 = this.config.confounderTws[1];
    }
  }
  /** The "others" group arrives as a placeholder with {in: false}. Replace it with the group that
   * it stands for: the filter of the app without the samples of the other group, which the server
   * resolves. */
  setOthersGroup(samplelst) {
    samplelst.groups = withOthersGroup(samplelst.groups, this.app.getState().termfilter);
  }
  /** A group that the server resolved from a filter lists no sample here. Keep the number of its
   * samples that the analysis ran on, where the group does not carry one, for getSampleNum(). */
  setGroupSizes(response) {
    for (const [i, g] of this.config.samplelst.groups.entries()) {
      const n = response[`sample_size${i + 1}`];
      if (!Array.isArray(g.values) && g.sampleCount === void 0 && Number.isFinite(n)) g.sampleCount = n;
    }
  }
};

export {
  getGroupColors,
  VolcanoModel
};
//# sourceMappingURL=chunk-YN6Y24LG.js.map
