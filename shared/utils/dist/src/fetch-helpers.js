import { hash } from "./hash.js";
import { encode } from "./urljson.js";
import { deepFreeze } from "./helpers.js";
const optsServerDataNames = /* @__PURE__ */ new WeakMap();
async function ezFetch(_url, init = {}, opts = {}) {
  const url = opts.autoMethod ? mayAdjustRequest(_url, init) : _url;
  if (typeof init.body === "object") init.body = JSON.stringify(init.body);
  return fetch(url, init).then(async (r) => {
    const response = await processResponse(r);
    if (!r.ok) {
      console.log("ezFetch error " + r.status);
      console.log(response);
      throw response;
    }
    return response;
  });
}
function mayAdjustRequest(url, init) {
  const method = init.method?.toUpperCase() || "GET";
  if (method == "POST") {
    if (!init.headers) init.headers = {};
    if (init.body) {
      if (!init.headers["content-type"]) init.headers["content-type"] = "application/json";
      if (init.headers["content-type"].toLowerCase() == "application/json") {
        if (typeof init.body == "string") init.body = JSON.parse(init.body);
        init.body = JSON.stringify(init.body);
      }
    }
    return url;
  }
  if (init.body) {
    if (typeof init.body != "object") throw `init.body should be an object`;
    if (!url.includes("?")) url += "?";
    return `${url}${encode(init.body)}`;
  }
}
async function processResponse(r) {
  const ct = r.headers.get("content-type");
  if (!ct) throw `missing response.header['content-type']`;
  if (ct.includes("/json")) {
    const payload = await r.json();
    return payload;
  }
  if (ct.includes("/text") || ct.includes("text/")) {
    return r.text();
  }
  if (ct.includes("multipart")) {
    if (ct.startsWith("multipart/form-data")) return processFormData(r);
    else throw `cannot handle response content-type: '${ct}'`;
  }
  if (ct == "application/x-ndjson-nestedkey") {
    return processNDJSON_nestedKey(r);
  }
  return r.blob();
}
async function processFormData(res) {
  const data = {};
  const form = await res.formData();
  for (const [key, value] of form.entries()) {
    if (value.type) {
      data[key] = { headers: { "content-type": value.type }, body: value };
    } else {
      const body = !value ? [] : value.trim().split("\n").map(JSON.parse);
      data[key] = { headers: { "content-type": "application/json" }, body };
    }
  }
  return data;
}
async function processNDJSON_nestedKey(r) {
  const stream = r.body.pipeThrough(new TextDecoderStream());
  const reader = stream.getReader();
  let rootObj = {};
  let buffer = "";
  let done = false;
  while (!done) {
    const readResult = await reader.read();
    done = readResult.done;
    if (done) break;
    const value = readResult.value;
    buffer += value;
    const parts = buffer.split("\n");
    buffer = parts.pop() ?? "";
    for (const line of parts) {
      if (line.trim()) {
        const [keys, data] = JSON.parse(line);
        if (!keys.length) rootObj = data;
        else {
          const lastKey = keys.pop();
          let target = rootObj;
          for (const k of keys) target = target[k];
          target[lastKey] = data;
        }
      }
    }
  }
  return rootObj;
}
const dataCache = /* @__PURE__ */ new Map();
const maxNumOfDataKeys = 10;
const cacheLifetime = 1e3 * 60 * 5;
async function memFetch(url, init, opts = {}) {
  if (typeof init.body === "object") init.body = JSON.stringify(init.body);
  const dataKey = opts.q || await getDataName(url, init);
  const { response } = dataCache.get(dataKey) || {};
  const now = Date.now();
  let result = response;
  if (result) {
    dataCache.set(dataKey, { response, exp: now + cacheLifetime });
    return result;
  } else {
    try {
      result = opts.client ? opts.client(url, init, Object.assign(opts, { client: void 0 })).then((response2) => {
        dataCache.set(dataKey, { response: response2, exp: Date.now() + cacheLifetime });
        return response2;
      }) : fetch(url, init).then(async (r) => {
        const response2 = await processResponse(r);
        if (!r.ok) {
          console.trace(response2);
          throw "memFetch error " + r.status + ": " + (typeof response2 == "object" ? response2.message || response2.error : response2);
        }
        dataCache.set(dataKey, { response: deepFreeze(response2), exp: Date.now() + cacheLifetime });
        return response2;
      }).catch((e) => {
        if (dataCache.get(dataKey)) dataCache.delete(dataKey);
        throw e;
      });
      dataCache.set(dataKey, { response: result, exp: Date.now() + cacheLifetime });
      manageCacheSize(now);
      return result;
    } catch (e) {
      if (dataCache.get(dataKey) instanceof Promise) dataCache.delete(dataKey);
      throw e;
    }
  }
}
function deleteCache(key) {
  dataCache.delete(key);
}
function manageCacheSize(_now) {
  const now = _now || Date.now();
  const keyExp = [];
  for (const [key, result] of dataCache.entries()) {
    if (result.exp < now) dataCache.delete(key);
    else keyExp.push({ key, exp: result.exp });
  }
  if (dataCache.size > maxNumOfDataKeys) {
    const oldestEntries = keyExp.sort((a, b) => a.exp - b.exp).slice(maxNumOfDataKeys);
    for (const entry of oldestEntries) dataCache.delete(entry.key);
  }
}
async function getDataName(url, init) {
  const dataName = url + " | " + init.method + " | " + init.body + " | " + JSON.stringify(init.headers);
  return await hash(dataName);
}
function clearMemFetchDataCache(opts = {}) {
  if (!opts.serverData) {
    dataCache.clear();
    return;
  }
  if (typeof opts.serverData != "object") throw `opts.serverData is not an object`;
  for (const k of Object.keys(opts.serverData)) {
    delete opts.serverData[k];
  }
  if (optsServerDataNames.has(opts.serverData)) optsServerDataNames.delete(opts.serverData);
}
export {
  clearMemFetchDataCache,
  deleteCache,
  ezFetch,
  getDataName,
  manageCacheSize,
  memFetch,
  processFormData,
  processResponse
};
//# sourceMappingURL=fetch-helpers.js.map
