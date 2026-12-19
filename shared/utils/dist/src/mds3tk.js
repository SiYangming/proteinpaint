import { dtcnv, dtsnvindel, dtsv, dtfusionrna, dtitd, mclassitd } from "./common.js";
const ssmIdFieldsSeparator = "__";
function summarize_mclass(mlst) {
  const m2c = /* @__PURE__ */ new Map();
  const cnvs = [];
  for (const m of mlst) {
    if (m.dt == dtcnv) {
      cnvs.push(m);
      continue;
    }
    const key = m.class || m.dt;
    m2c.set(key, 1 + (m2c.get(key) || 0));
  }
  if (cnvs.length) {
    if (Number.isFinite(cnvs[0].value)) {
      m2c.set(dtcnv, cnvs.length);
    } else {
      for (const c of cnvs) {
        if (!c.class) continue;
        m2c.set(c.class, 1 + (m2c.get(c.class) || 0));
      }
    }
  }
  return [...m2c].sort((i, j) => j[1] - i[1]);
}
function guessSsmid(ssmid) {
  const l = ssmid.split(ssmIdFieldsSeparator);
  if (l.length == 4) {
    const [chr, tmp, ref, alt] = l;
    const pos = Number(tmp);
    if (Number.isNaN(pos)) throw "ssmid snvindel pos not integer";
    return { dt: dtsnvindel, l: [chr, pos, ref, alt] };
  }
  if (l.length == 5) {
    const [chr, _start, _stop, _class, _value] = l;
    const start = Number(_start), stop = Number(_stop);
    if (Number.isNaN(start) || Number.isNaN(stop)) throw new Error("ssmid cnv start/stop not integer");
    const value = _value == "" ? null : Number(_value);
    if (_class == mclassitd) {
      return { dt: dtitd, l: [chr, start, stop, _class, value] };
    }
    return { dt: dtcnv, l: [chr, start, stop, _class, value] };
  }
  if (l.length == 6) {
    if (l[3] == "+" || l[3] == "-") {
      const [_dt, chr2, _pos, strand, _pi, _mname] = l;
      const mname = decodeURIComponent(_mname);
      const dt = Number(_dt);
      if (dt != dtsv && dt != dtfusionrna) throw "ssmid dt not sv/fusion";
      const pos = Number(_pos);
      if (Number.isNaN(pos)) throw "ssmid svfusion position not integer";
      const pairlstIdx = Number(_pi);
      if (Number.isNaN(pairlstIdx)) throw "ssmid pairlstIdx not integer";
      return { dt, l: [dt, chr2, pos, strand, pairlstIdx, mname] };
    }
    const [chr, _start, _stop, _class, _value, sample] = l;
    const start = Number(_start), stop = Number(_stop);
    if (Number.isNaN(start) || Number.isNaN(stop)) throw new Error("ssmid cnv start/stop not integer");
    if (_class == mclassitd) {
      return { dt: dtitd, l: [chr, start, stop, _class, _value, sample] };
    }
    const value = _value == "" ? null : Number(_value);
    return { dt: dtcnv, l: [chr, start, stop, _class, value, sample] };
  }
  throw new Error("unknown ssmid");
}
export {
  guessSsmid,
  ssmIdFieldsSeparator,
  summarize_mclass
};
//# sourceMappingURL=mds3tk.js.map
