// common/embedder-helpers.ts
function parentCorsMessage(res, flag = "") {
  const embedder = res.state?.embedder || {};
  const messageListener = (event) => {
    if (event.origin !== embedder.origin) return;
    if (event.data == "getActiveMassSession") {
      window.removeEventListener("message", messageListener);
      child?.postMessage({ state: res.state }, embedder.origin);
      if (embedder.origin != window.location.origin) {
        setTimeout(() => {
          try {
            if (window.history.length > 1) window.history.back();
            else window.close();
          } catch (e) {
            console.log(e);
            window.open(window.location.href, "_self")?.close();
          }
        }, 500);
      }
    }
  };
  window.addEventListener("message", messageListener, false);
  const confirmedCorsWindow = JSON.parse(localStorage.getItem("confirmedCorsWindow") || `[]`);
  if (embedder.origin && embedder.origin != window.location.origin && !confirmedCorsWindow.includes(embedder.origin)) {
    const ok = confirm(
      `Another window will open to recover the saved session. When the next window opens,
- You may need to allow popups.
- You may have to refresh it.
- After the session is recovered, this browser window should automatically close.`
    );
    if (ok) {
      if (embedder.origin && !confirmedCorsWindow.includes(embedder.origin)) confirmedCorsWindow.push(embedder.origin);
      localStorage.setItem("confirmedCorsWindow", JSON.stringify(confirmedCorsWindow.filter((d) => d != void 0)));
    }
  }
  if (flag != "noredirect") {
    document.body.innerHTML = `
			<div style='margin: 20px; padding: 20px; font-size: 24px'>
				The recovered session should be visible in another browser tab.
				You may go back in your browser history or close this browser tab.
			</div>
		`;
  }
  setTimeout(() => window.removeEventListener("message", messageListener), 8e3);
  const child = window.open(embedder.href, "_blank");
}
function childCorsMessage(opts, timeout = 1e3) {
  if (!window.opener) return Promise.resolve();
  const hostURL = sessionStorage.getItem("hostURL");
  if (hostURL === window.location.origin) return Promise.resolve();
  opts.embeddedSessionState = JSON.parse(sessionStorage.getItem("embeddedSessionState") || `{}`);
  let resolve;
  const received = new Promise((r) => resolve = r);
  const messageListener = (event) => {
    if (event.origin != window.location.origin && event.origin !== hostURL) return;
    if (event.data?.state) {
      window.removeEventListener("message", messageListener);
      Object.assign(opts.embeddedSessionState, event.data.state);
      sessionStorage.setItem("embeddedSessionState", JSON.stringify(opts.embeddedSessionState));
      resolve();
    }
  };
  window.addEventListener("message", messageListener, false);
  setTimeout(() => {
    window.removeEventListener("message", messageListener);
    resolve();
  }, timeout);
  let origin;
  try {
    if (window.opener?.origin) {
      origin = window.opener.origin;
    } else {
      origin = hostURL;
    }
  } catch (e) {
    console.log(e);
    origin = hostURL;
  }
  try {
    window.opener.postMessage("getActiveMassSession", origin);
  } catch (e) {
    console.log(e);
  }
  return received;
}

// mass/sessionForm.ts
var sampleGroupsForm = 2;
var key = "sampleGroupsForm";
function markSavedState(state) {
  state[key] = sampleGroupsForm;
  return state;
}
function getSavedStateRefusal(state) {
  if (state?.[key] >= sampleGroupsForm || !listsSamples(state)) return;
  return "This session was saved by an earlier version, with sample groups in a form that is no longer opened. Please make its groups and plots again.";
}
function listsSamples(o) {
  if (!o || typeof o != "object") return false;
  if (Array.isArray(o)) return o.some(listsSamples);
  for (const [k, v] of Object.entries(o)) {
    if ((k == "values" || k == "list") && Array.isArray(v) && v.some((i) => i && typeof i == "object" && "sampleId" in i))
      return true;
    if (listsSamples(v)) return true;
  }
  return false;
}

export {
  parentCorsMessage,
  childCorsMessage,
  markSavedState,
  getSavedStateRefusal
};
//# sourceMappingURL=chunk-TYJ34BWG.js.map
