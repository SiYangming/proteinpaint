// src/block.lazyload.js
var Block;
async function blocklazyload(arg) {
  if (!Block) {
    const b = await import("./block-7CLPMLRC.js");
    Block = b.Block;
  }
  return new Block(arg);
}

export {
  blocklazyload
};
//# sourceMappingURL=chunk-GCAPRZCM.js.map
