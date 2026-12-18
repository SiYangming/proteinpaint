import {
  defaultMaxPairwiseTestGroups
} from "./chunk-Q5FTV2XM.js";
import {
  plotColor
} from "./chunk-IOMSXWGE.js";

// plots/boxplot/defaults.ts
function getDefaultBoxplotSettings(app, overrides = {}) {
  const defaults = {
    plotLength: 550,
    color: plotColor,
    displayMode: "default",
    labelPad: 10,
    isLogScale: false,
    isVertical: false,
    orderByMedian: false,
    rowHeight: 50,
    rowSpace: 15,
    removeOutliers: false,
    showAssocTests: true,
    maxPairwiseTestGroups: defaultMaxPairwiseTestGroups
  };
  return Object.assign(defaults, overrides);
}

export {
  getDefaultBoxplotSettings
};
//# sourceMappingURL=chunk-GLZDZJFW.js.map
