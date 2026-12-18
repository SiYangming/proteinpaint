import {
  StoreBase,
  getAppInit,
  getStoreInit
} from "./chunk-ASEZQPPW.js";

// test/test.helpers.js
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function detectLst(_opts = {}) {
  const defaults = {
    target: _opts.target || _opts.elem,
    selector: _opts.selector,
    maxTime: 12e3,
    // default is increased from 5 to 12 specifically for gdc live tests with high latency
    observe: {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true
    }
  };
  if (!_opts.matcher) {
    defaults.count = 1;
    defaults.matchAs = "=";
  }
  const opts = Object.assign(defaults, _opts);
  if (!opts.target) throw `missing opts.target (alias for opts.elem)`;
  if (!opts.trigger && opts.count > 0) await sleep(0);
  const start = Date.now();
  return new Promise((resolve, reject) => {
    if (!opts.matcher && opts.selector) {
      const elems = opts.target.querySelectorAll(opts.selector);
      const matched = matchedCount(elems.length, opts);
      if (matched) {
        resolve([...elems]);
        return;
      }
    }
    const callback = (mutations) => {
      const elems = opts.selector ? [...opts.target.querySelectorAll(opts.selector)] : [opts.target];
      const mutated = mutations.filter((m) => elems.includes(m.target));
      if (!mutated.length && opts.count !== 0) return;
      const matched = opts.matcher ? opts.matcher(mutated, observer) : matchedCount(elems.length, opts);
      const expired = Date.now() - start > opts.maxTime;
      if (matched || expired) {
        observer.disconnect();
        if (t) clearTimeout(t);
        if (matched) resolve(Array.isArray(matched) ? matched : elems);
        else reject(`test exceeded maxTime=${opts.maxTime}`);
      }
    };
    const observer = new MutationObserver(callback);
    observer.observe(opts.target, opts.observe);
    let t;
    if (opts.maxTime) {
      t = setTimeout(() => {
        if (opts.count === 0) {
        } else reject(`the elem '${opts.target}' did not render within ${opts.maxTime} milliseconds`);
      }, opts.maxTime);
    }
    if (opts.trigger) opts.trigger();
  });
}
function matchedCount(actual, opts) {
  const expected = opts.count;
  switch (opts.matchAs) {
    case "=":
      return actual === expected;
    case "<":
      return actual < expected;
    case "<=":
      return actual <= expected;
    case ">":
      return actual > expected;
    case ">=":
      return actual >= expected;
    default:
      throw `unknown matchAs='${opts.matchAs}'`;
  }
}
async function detectStyle(opts) {
  if (!opts.observe) opts.observe = {};
  opts.observe.attributes = true;
  opts.observe.attributeFilter = ["style"];
  const lst = await detectLst(opts);
  return lst;
}
async function detectGt(opts) {
  opts.matchAs = ">";
  const lst = await detectLst(opts);
  return lst;
}
async function detectGte(opts) {
  opts.matchAs = ">=";
  const lst = await detectLst(opts);
  return lst;
}
async function detectOne(opts) {
  opts.count = 1;
  const lst = await detectLst(opts);
  return lst[0];
}
var TestAppStore = class _TestAppStore extends StoreBase {
  static type = "store";
  constructor(opts) {
    super(opts);
    this.type = _TestAppStore.type;
    this.defaultState = {
      debug: true
    };
  }
  async init() {
  }
};
var storeInit = getStoreInit(TestAppStore);
var TestApp = class {
  static type = "app";
  constructor(opts) {
    this.type = "app";
    this.opts = opts;
    this.fetchOpts = opts.fetchOpts;
  }
  async init() {
    try {
      this.store = await storeInit({ app: this.api, state: this.opts.state });
      this.state = await this.store.copyState();
      if (this.opts.dom) this.dom = this.opts.dom;
      await this.api.dispatch();
    } catch (e) {
      if (e.stack) console.log(e.stack);
      else throw `TestApp Error: ${e}`;
    }
  }
};
var testAppInit = getAppInit(TestApp);

export {
  sleep,
  detectLst,
  detectStyle,
  detectGt,
  detectGte,
  detectOne
};
//# sourceMappingURL=chunk-WAVFCHC4.js.map
