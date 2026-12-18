import "./chunk-HS5PO5ZQ.js";

// mass/tutorial/tourDriver.ts
async function createTourDriver() {
  const [{ driver }] = await Promise.all([import("./driver.js-JKSU7KST.js"), import("./driver-XRL3KZLM.js")]);
  let onClose;
  const instance = driver({
    allowClose: true,
    // a click outside the highlighted element does nothing, instead of closing the tour by mistake
    overlayClickBehavior: "none",
    onDestroyed: (_element, _step, { reason }) => {
      if (reason == "close" || reason == "escape" || reason == "overlay") onClose?.();
    }
  });
  return {
    show(opts) {
      onClose = opts.onClose;
      instance.highlight({
        element: opts.element,
        popover: {
          title: opts.title,
          description: opts.text,
          showButtons: opts.showNext === false ? ["close"] : ["next", "close"],
          nextBtnText: opts.isLast ? "Done" : "Next",
          onNextClick: () => opts.onNext()
        }
      });
    },
    destroy() {
      onClose = void 0;
      instance.destroy();
    }
  };
}

// mass/tutorial/runTutorial.ts
var defaultTargetTimeoutMs = 3e3;
var defaultWaitForTimeoutMs = 5e3;
async function runTutorial(tutorial, opts = {}) {
  const ctx = {
    app: opts.app,
    targetTimeoutMs: opts.targetTimeoutMs ?? defaultTargetTimeoutMs,
    signal: opts.signal ?? new AbortController().signal
  };
  let driver;
  let stepIndex = 0;
  try {
    if (ctx.signal.aborted) return { status: "closed", stepIndex };
    driver = await createTourDriver();
    for (; stepIndex < tutorial.steps.length; stepIndex++) {
      if (ctx.signal.aborted) return { status: "closed", stepIndex };
      const isLast = stepIndex == tutorial.steps.length - 1;
      Object.assign(ctx, { driver, isLast });
      const outcome = await runStep(tutorial.steps[stepIndex], ctx);
      driver.destroy();
      if (outcome == "closed") return { status: "closed", stepIndex };
    }
    return { status: "done" };
  } catch (e) {
    console.error("tutorial stopped at step", stepIndex, e);
    return { status: "error", stepIndex, message: e?.message || String(e) };
  } finally {
    driver?.destroy();
  }
}
async function runStep(step, ctx) {
  if (!Object.prototype.hasOwnProperty.call(stepHandlers, step.type))
    throw new Error(`unsupported tutorial step type '${step.type}'`);
  const stop = new AbortController();
  const aborted = new Promise(
    (resolve) => ctx.signal.addEventListener("abort", () => resolve("closed"), { once: true, signal: stop.signal })
  );
  try {
    return await Promise.race([stepHandlers[step.type](step, ctx), aborted]);
  } catch (e) {
    if (ctx.signal.aborted) return "closed";
    throw e;
  } finally {
    stop.abort();
  }
}
var stepHandlers = {
  info: runInfoStep,
  highlight: runHighlightStep,
  dispatch: runDispatchStep,
  waitFor: runWaitForStep
};
function runInfoStep(step, ctx) {
  return new Promise((resolve) => {
    ctx.driver.show({
      title: step.title,
      text: step.text,
      isLast: ctx.isLast,
      onNext: () => resolve("next"),
      onClose: () => resolve("closed")
    });
  });
}
async function runHighlightStep(step, ctx) {
  const testIds = Array.isArray(step.target) ? step.target : [step.target];
  const elements = await Promise.all(testIds.map((id) => findTarget(id, ctx.targetTimeoutMs, ctx.signal)));
  if (ctx.signal.aborted) throw new Error("the tutorial was aborted");
  const advanceOnClick = step.advanceOn == "click";
  const advanceOnPlot = typeof step.advanceOn == "object" ? step.advanceOn.chartType : void 0;
  const app = advanceOnPlot ? getApp(ctx, "advanceOn chartType") : void 0;
  const plotsBefore = new Set(app ? getPlots(app).map((p) => p.id) : []);
  return new Promise((resolve) => {
    const listener = new AbortController();
    const region = elements.length > 1 ? addRegion(elements, listener.signal) : void 0;
    if (region) allowInteraction(elements, listener.signal);
    if (advanceOnClick || advanceOnPlot) allowMenus(listener.signal);
    const finish = (outcome) => {
      listener.abort();
      region?.remove();
      resolve(outcome);
    };
    ctx.signal.addEventListener("abort", () => finish("closed"), { once: true, signal: listener.signal });
    if (advanceOnClick) {
      for (const e of elements) e.addEventListener("click", () => finish("next"), { signal: listener.signal });
    }
    if (app && advanceOnPlot) {
      void watchForNewPlot(app, advanceOnPlot, plotsBefore, listener.signal).then((plot) => {
        if (!plot) return;
        ctx.plotId = plot.id;
        finish("next");
      });
    }
    ctx.driver.show({
      element: region || elements[0],
      title: step.title,
      text: step.text,
      showNext: !advanceOnClick && !advanceOnPlot,
      isLast: ctx.isLast,
      onNext: () => finish("next"),
      onClose: () => finish("closed")
    });
  });
}
async function runDispatchStep(step, ctx) {
  const app = getApp(ctx, "dispatch");
  const action = structuredClone(step.action);
  if (action.type == "plot_create") {
    await dispatchAction(app, action);
    const created = action.id && getPlots(app).find((p) => p.id == action.id);
    if (!created) throw new Error("the plot_create action did not create a plot");
    ctx.plotId = created.id;
  } else {
    if (action.type.startsWith("plot_") && !action.id) {
      if (!ctx.plotId) throw new Error(`the ${action.type} action has no id, and no earlier step made or found a plot`);
      action.id = ctx.plotId;
    }
    await dispatchAction(app, action);
  }
  return "next";
}
async function runWaitForStep(step, ctx) {
  if (!step.target && !step.chartType) throw new Error("a waitFor step needs a target or a chartType");
  const timeoutMs = step.timeoutMs ?? defaultWaitForTimeoutMs;
  const app = step.chartType ? getApp(ctx, "waitFor chartType") : void 0;
  const what = [
    step.target && `a visible element with data-testid="${step.target}"`,
    step.chartType && `a plot of chartType '${step.chartType}'`
  ].filter(Boolean).join(" and ");
  const found = await waitUntil(
    () => {
      const target = step.target ? findVisible(step.target) : void 0;
      if (step.target && !target) return;
      const plot = app && getPlots(app).filter((p) => p.chartType == step.chartType).pop();
      if (app && !plot) return;
      return { plot };
    },
    timeoutMs,
    what,
    ctx.signal
  );
  if (found.plot) ctx.plotId = found.plot.id;
  return "next";
}
async function watchForNewPlot(app, chartType, before, signal) {
  while (!signal.aborted) {
    const plot = getPlots(app).find((p) => p.chartType == chartType && !before.has(p.id));
    if (plot) return plot;
    await new Promise((r) => setTimeout(r, 100));
  }
}
async function dispatchAction(app, action) {
  const result = await app.dispatch(action);
  if (result?.error) {
    const message = result.error?.message || String(result.error);
    throw new Error(`the ${action.type} action failed: ${message}`);
  }
}
function getApp(ctx, what) {
  if (!ctx.app) throw new Error(`${what} needs the app, which runTutorial() did not get`);
  return ctx.app;
}
function allowInteraction(elements, signal) {
  const allowed = "driver-allowed-element";
  const added = elements.filter((e) => !e.classList.contains(allowed));
  for (const e of added) e.classList.add(allowed);
  signal.addEventListener("abort", () => added.forEach((e) => e.classList.remove(allowed)), { once: true });
}
function raise(e, signal) {
  const before = { value: e.style.getPropertyValue("z-index"), priority: e.style.getPropertyPriority("z-index") };
  e.style.setProperty("z-index", "10001", "important");
  signal.addEventListener("abort", () => e.style.setProperty("z-index", before.value, before.priority), { once: true });
}
function allowMenus(signal) {
  const selector = ".sja_menu_div";
  const allow = (e) => {
    allowInteraction([e], signal);
    raise(e, signal);
  };
  document.querySelectorAll(selector).forEach(allow);
  const observer = new MutationObserver((records) => {
    for (const r of records) for (const n of r.addedNodes) if (n instanceof Element && n.matches(selector)) allow(n);
  });
  observer.observe(document.body, { childList: true });
  signal.addEventListener("abort", () => observer.disconnect(), { once: true });
}
function addRegion(elements, signal) {
  const box = document.createElement("div");
  box.setAttribute("data-testid", "sjpp-tutorial-region");
  Object.assign(box.style, { position: "absolute", pointerEvents: "none" });
  const place = () => {
    const rects = elements.map((e) => e.getBoundingClientRect());
    const left = Math.min(...rects.map((r) => r.left));
    const top = Math.min(...rects.map((r) => r.top));
    Object.assign(box.style, {
      left: `${left + window.scrollX}px`,
      top: `${top + window.scrollY}px`,
      width: `${Math.max(...rects.map((r) => r.right)) - left}px`,
      height: `${Math.max(...rects.map((r) => r.bottom)) - top}px`
    });
  };
  place();
  window.addEventListener("resize", place, { signal });
  document.body.append(box);
  return box;
}
function getPlots(app) {
  return app.getState()?.plots || [];
}
function findTarget(target, timeoutMs, signal) {
  return waitUntil(() => findVisible(target), timeoutMs, `a visible element with data-testid="${target}"`, signal);
}
function findVisible(target) {
  const selector = `[data-testid="${CSS.escape(target)}"]`;
  return [...document.querySelectorAll(selector)].find(
    (e) => e.getClientRects().length && getComputedStyle(e).visibility == "visible"
  );
}
async function waitUntil(check, timeoutMs, what, signal) {
  const start = Date.now();
  while (true) {
    if (signal?.aborted) throw new Error("the tutorial was aborted");
    const result = check();
    if (result) return result;
    if (Date.now() - start >= timeoutMs) throw new Error(`${what} did not appear within ${timeoutMs} ms`);
    await new Promise((r) => setTimeout(r, 50));
  }
}
export {
  findTarget,
  runTutorial
};
//# sourceMappingURL=runTutorial-N2ROY7BY.js.map
