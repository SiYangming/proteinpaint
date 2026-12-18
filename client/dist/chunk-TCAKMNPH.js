import {
  plotColor
} from "./chunk-2DGBNLMN.js";

// plots/scatter/settings/defaults.ts
var defaultGradientStartColor = "#e7f702";
var defaultGradientStopColor = "#041ee7";
function getDefaultScatterSettings(opts = {}) {
  const overrides = opts?.overrides || {};
  const defaults = {
    size: 0.8,
    minShapeSize: 0.5,
    maxShapeSize: 4,
    scaleDotOrder: "Ascending",
    refSize: 0.8,
    svgw: 600,
    svgh: 600,
    svgd: 600,
    axisTitleFontSize: 16,
    showAxes: true,
    showRef: true,
    opacity: 0.6,
    defaultColor: plotColor,
    regression: "None",
    correlation: "none",
    fov: 50,
    threeSize: 5e-3,
    threeFOV: 70,
    maxSvgSamplesCutoff: 2e4,
    // if a cohort is larger than this, switch from svg to webgl/canvas rendering
    //ColorScale settings
    colorScaleMode: "auto",
    colorScalePercentile: 95,
    colorScaleMinFixed: null,
    colorScaleMaxFixed: null,
    noExpColor: "#F5F5F5",
    // light gray, for dots with no gene expression value
    expColor: "#ff000d",
    // default color for the maximum gene expression value
    //3D Plot settings
    showContour: false,
    colorContours: false,
    contourBandwidth: 30,
    contourThresholds: 10,
    duration: 500,
    useGlobalMinMax: true,
    saveZoomTransform: false,
    // Axis scale settings
    minXScale: null,
    maxXScale: null,
    minYScale: null,
    maxYScale: null,
    itemLabel: opts?.singleCellPlot ? "Cell" : "Sample",
    maxTooltipRows: 5
  };
  return Object.assign(defaults, overrides);
}

export {
  defaultGradientStartColor,
  defaultGradientStopColor,
  getDefaultScatterSettings
};
//# sourceMappingURL=chunk-TCAKMNPH.js.map
