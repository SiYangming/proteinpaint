// src/block.lazyload.js
var Block;
async function blocklazyload(arg) {
  if (!Block) {
    const b = await import("./block-6L77HXPY.js");
    Block = b.Block;
  }
  return new Block(arg);
}

export {
  blocklazyload
};
//# sourceMappingURL=chunk-A3IPRFHT.js.map
