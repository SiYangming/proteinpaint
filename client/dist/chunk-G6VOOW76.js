// src/block.tk.hicstraw.adaptor.ts
function hicstrawfromtemplate(tk, template) {
  if (tk.textdata) {
    if (!tk.textdata.raw) return ".textdata.raw missing";
    if (typeof tk.textdata.raw != "string") return ".textdata.raw should be string";
    delete template.enzyme;
  } else if (tk.bedfile || tk.bedurl) {
  } else {
    if (!template.file && !template.url)
      return "none of the data sources available: text data, bedj file, or juicebox file";
  }
  if (template.domainoverlay) {
    if (!template.domainoverlay.file && !template.domainoverlay.url) return "file or url missing for domainoverlay";
    tk.domainoverlay = {};
    for (const k in template.domainoverlay) {
      tk.domainoverlay[k] = template.domainoverlay[k];
    }
  }
  tk.hic = {
    enzyme: template.enzyme
  };
  delete tk.enzyme;
  return null;
}
function hicstrawmaketk(tk) {
  tk.uninitialized = true;
}
function hicstrawload(tk, block) {
  import("./block.tk.hicstraw-2KPGRC6E.js").then((module) => {
    module.loadTk(tk, block);
  });
}
function hicstrawSubpanelsKey(block) {
  return block.subpanels.map((p) => [p.chr, p.start, p.stop, p.width].join(":")).join(",");
}
function hicstrawloadsubpanels(tk, block) {
  if (tk.subpanelsKey == hicstrawSubpanelsKey(block)) return;
  hicstrawload(tk, block);
}

export {
  hicstrawfromtemplate,
  hicstrawmaketk,
  hicstrawload,
  hicstrawSubpanelsKey,
  hicstrawloadsubpanels
};
//# sourceMappingURL=chunk-G6VOOW76.js.map
