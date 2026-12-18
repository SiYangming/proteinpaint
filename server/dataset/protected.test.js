import termdbTestInit from "./termdb.test.js";
const minSize = 10;
const allowedDatasets = ["ABC", "XYZ"];
function protected_test_default() {
  const ds = termdbTestInit();
  if (!ds.cohort) ds.cohort = { termdb: {} };
  ds.cohort.termdb.checkAccessToSampleData = {
    need: "count",
    assess: (q, data) => {
      const userDatasets = q.__protected__?.datasets;
      return {
        minSize,
        canAccess: data.count >= minSize || Array.isArray(userDatasets) && allowedDatasets.every((d) => userDatasets.includes(d))
      };
    }
  };
  ds.demoJwtInput = {
    user: {
      datasets: ["ABC", "XYZ"]
    }
  };
  return ds;
}
export {
  protected_test_default as default
};
