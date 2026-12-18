import { mclassdeletion, mclasssnv, mclassmnv, mclassinsertion, mclassnonstandard } from "./common.js";
function getVariantType(ref, alt) {
  if (ref.length == 1 && alt.length == 1) {
    if (alt == ".") {
      return mclassdeletion;
    }
    return mclasssnv;
  }
  if (ref.length == alt.length) return mclassmnv;
  if (ref.length < alt.length) return mclassinsertion;
  if (ref.length > alt.length) return mclassdeletion;
  return mclassnonstandard;
}
export {
  getVariantType
};
//# sourceMappingURL=vcf.type.js.map
