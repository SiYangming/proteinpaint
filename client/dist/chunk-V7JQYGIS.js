import {
  runproteinpaint
} from "./chunk-CXYJZ2MR.js";

// test/front.helpers.js
var serverData = /* @__PURE__ */ Object.create(null);
function getRunPp(appname = "", defaultArgs = {}, _host = "http://localhost:3000") {
  const host = getTestHost(_host);
  const arg = {
    host,
    noheader: 1,
    nobox: true,
    debug: 1,
    norecover: true
  };
  if (appname == "mass" || appname == "termdb") {
    defaultArgs.debounceInterval = 0;
  }
  if (appname) arg[appname] = defaultArgs;
  else copyMerge(arg, defaultArgs);
  const argStr = JSON.stringify(arg);
  return function runpp(overrides = {}) {
    const argCopy = JSON.parse(argStr);
    if (appname) copyMerge(argCopy[appname], overrides);
    else copyMerge(argCopy, overrides);
    if (appname && defaultArgs.fetchOpts) {
      argCopy[appname].fetchOpts = defaultArgs.fetchOpts;
    }
    return runproteinpaint(Object.assign(argCopy, { serverData }));
  };
}
function copyMerge(base, ...args) {
  const target = typeof base == "string" ? JSON.parse(base) : base;
  for (const arg of args) {
    if (arg) {
      const source = typeof base == "string" ? JSON.parse(JSON.stringify(arg)) : arg;
      for (const key in source) {
        if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
        if (!target[key] || Array.isArray(target[key]) || typeof target[key] !== "object") target[key] = source[key];
        else copyMerge(target[key], source[key]);
      }
    }
  }
  return target;
}
function withServerDebugMode(tape, host = getTestHost()) {
  let debugMode;
  tape("server debugmode", async (test) => {
    debugMode = await getServerDebugMode(host);
    if (!debugMode) test.fail(`this test series needs a server with debugmode on, ${host} has it off`);
  });
  function wrap(name, ...args) {
    const cb = args.pop();
    return [
      name,
      ...args,
      (test) => {
        if (debugMode !== false || !name.trim()) return cb(test);
        test.skip(`${name}: needs a server with debugmode on`);
        test.end();
      }
    ];
  }
  const wrapped = (...args) => tape(...wrap(...args));
  wrapped.only = (...args) => tape.only(...wrap(...args));
  wrapped.skip = tape.skip;
  return wrapped;
}
async function getServerDebugMode(host) {
  const data = await getServerGenomes(host);
  return data ? data.debugmode === true : true;
}
function getTestHost(_host = "http://localhost:3000") {
  if (window.location.hostname == "localhost") {
    const hosturl = new URLSearchParams(window.location.search).get("hosturl");
    if (hosturl) return hosturl;
  }
  return window.testHost || _host;
}
var serverGenomes = /* @__PURE__ */ Object.create(null);
function getServerGenomes(host) {
  if (!serverGenomes[host]) {
    serverGenomes[host] = fetch(`${host}/genomes`).then((r) => r.json()).then((data) => {
      if (data?.error || !data?.genomes) throw `${host}/genomes: ${data?.error || "no genomes in the response"}`;
      return data;
    }).catch((e) => {
      console.warn(e);
      return null;
    });
  }
  return serverGenomes[host];
}

export {
  getRunPp,
  withServerDebugMode
};
//# sourceMappingURL=chunk-V7JQYGIS.js.map
