// src/block.lazyload.js
var Block;
async function blocklazyload(arg) {
  if (!Block) {
    const b = await import("./block-KF6WWLMG.js");
    Block = b.Block;
  }
  return new Block(arg);
}

export {
  blocklazyload
};
//# sourceMappingURL=chunk-UO3264KY.js.map
