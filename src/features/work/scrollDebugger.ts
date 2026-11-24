/**
 * Dev-only Scroll Debugger and Instrumentation
 * Active only when URL includes ?debug in development mode.
 */

export interface ScrollLogEntry {
  time: number;
  type: "FRAME" | "CALL" | "WHEEL" | "JUMP";
  scrollY?: number;
  deltaScrollY?: number;
  lenisScroll?: number;
  lenisTarget?: number;
  lenisAnimated?: number;
  lenisScrolling?: boolean | string;
  lenisStopped?: boolean;
  fnName?: string;
  args?: any[];
  stack?: string;
  deltaX?: number;
  deltaY?: number;
  defaultPrevented?: boolean;
  target?: string;
  message?: string;
}

const logBuffer: ScrollLogEntry[] = [];
let initialized = false;

export function initScrollDebugger(lenisInstance?: any) {
  if (typeof window === "undefined" || initialized) return;
  if (process.env.NODE_ENV !== "development" && !window.location.search.includes("debug")) return;

  initialized = true;
  console.log("%c[ScrollDebugger] Initialized with ?debug mode", "color: #10b981; font-weight: bold;");

  // 1. Wrap window.scrollTo
  const origScrollTo = window.scrollTo.bind(window);
  window.scrollTo = function (...args: any[]) {
    const stack = new Error().stack;
    const entry: ScrollLogEntry = {
      time: performance.now(),
      type: "CALL",
      fnName: "window.scrollTo",
      args,
      stack,
      scrollY: window.scrollY,
    };
    logBuffer.push(entry);
    console.trace("[ScrollDebugger] window.scrollTo called", { args, scrollY: window.scrollY });
    return (origScrollTo as any)(...args);
  };

  // 2. Wrap window.scrollBy
  const origScrollBy = window.scrollBy.bind(window);
  window.scrollBy = function (...args: any[]) {
    const stack = new Error().stack;
    const entry: ScrollLogEntry = {
      time: performance.now(),
      type: "CALL",
      fnName: "window.scrollBy",
      args,
      stack,
      scrollY: window.scrollY,
    };
    logBuffer.push(entry);
    console.trace("[ScrollDebugger] window.scrollBy called", { args, scrollY: window.scrollY });
    return (origScrollBy as any)(...args);
  };

  // 3. Wrap Element.prototype.scrollIntoView
  const origScrollIntoView = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (...args: any[]) {
    const stack = new Error().stack;
    const entry: ScrollLogEntry = {
      time: performance.now(),
      type: "CALL",
      fnName: "Element.scrollIntoView",
      target: (this as HTMLElement).id || (this as HTMLElement).tagName,
      args,
      stack,
      scrollY: window.scrollY,
    };
    logBuffer.push(entry);
    console.trace("[ScrollDebugger] Element.scrollIntoView called on", this, { args, scrollY: window.scrollY });
    return (origScrollIntoView as any).apply(this, args);
  };

  // 4. Wrap history.pushState and history.replaceState
  const origPushState = history.pushState.bind(history);
  history.pushState = function (...args: any[]) {
    const stack = new Error().stack;
    const entry: ScrollLogEntry = {
      time: performance.now(),
      type: "CALL",
      fnName: "history.pushState",
      args,
      stack,
      scrollY: window.scrollY,
    };
    logBuffer.push(entry);
    console.trace("[ScrollDebugger] history.pushState called", { args, scrollY: window.scrollY });
    return (origPushState as any)(...args);
  };

  const origReplaceState = history.replaceState.bind(history);
  history.replaceState = function (...args: any[]) {
    const stack = new Error().stack;
    const entry: ScrollLogEntry = {
      time: performance.now(),
      type: "CALL",
      fnName: "history.replaceState",
      args,
      stack,
      scrollY: window.scrollY,
    };
    logBuffer.push(entry);
    console.trace("[ScrollDebugger] history.replaceState called", { args, scrollY: window.scrollY });
    return (origReplaceState as any)(...args);
  };

  // 5. Wrap hash changes
  window.addEventListener("hashchange", (e) => {
    const entry: ScrollLogEntry = {
      time: performance.now(),
      type: "CALL",
      fnName: "window.hashchange",
      args: [e.oldURL, e.newURL],
      scrollY: window.scrollY,
    };
    logBuffer.push(entry);
    console.trace("[ScrollDebugger] hashchange event", { old: e.oldURL, new: e.newURL, scrollY: window.scrollY });
  });

  // 6. Wrap Lenis instance methods if provided
  if (lenisInstance) {
    hookLenis(lenisInstance);
  }

  // 7. Per-frame monitoring
  let prevScrollY = window.scrollY;
  let lastLogTime = 0;

  function frameLoop() {
    const now = performance.now();
    const currentScrollY = window.scrollY;
    const delta = currentScrollY - prevScrollY;

    const lScroll = lenisInstance?.scroll;
    const lTarget = lenisInstance?.targetScroll;
    const lAnim = lenisInstance?.animatedScroll;
    const lScrolling = lenisInstance?.isScrolling;
    const lStopped = lenisInstance?._isStopped ?? lenisInstance?.isStopped;

    if (Math.abs(delta) > 80) {
      const entry: ScrollLogEntry = {
        time: now,
        type: "JUMP",
        scrollY: currentScrollY,
        deltaScrollY: delta,
        lenisScroll: lScroll,
        lenisTarget: lTarget,
        lenisAnimated: lAnim,
        lenisScrolling: lScrolling,
        lenisStopped: lStopped,
        message: `LOMPATAN BESAR: |delta| = ${Math.abs(delta)}px (> 80px)!`,
      };
      logBuffer.push(entry);
      console.warn(
        `%c[ScrollDebugger] JUMP DETECTED! deltaScrollY=${delta.toFixed(1)}px (prev=${prevScrollY.toFixed(1)}, now=${currentScrollY.toFixed(1)})`,
        "background: #ef4444; color: white; font-weight: bold; padding: 2px 6px;",
        {
          scrollY: currentScrollY,
          prevScrollY,
          lenisScroll: lScroll,
          lenisTarget: lTarget,
          lenisAnimated: lAnim,
          lenisScrolling: lScrolling,
          lenisStopped: lStopped,
        }
      );
    } else if (now - lastLogTime > 100 && (Math.abs(delta) > 0.5 || lScrolling)) {
      // Record regular scrolling frames
      logBuffer.push({
        time: now,
        type: "FRAME",
        scrollY: currentScrollY,
        deltaScrollY: delta,
        lenisScroll: lScroll,
        lenisTarget: lTarget,
        lenisAnimated: lAnim,
        lenisScrolling: lScrolling,
        lenisStopped: lStopped,
      });
      lastLogTime = now;
    }

    prevScrollY = currentScrollY;
    requestAnimationFrame(frameLoop);
  }

  requestAnimationFrame(frameLoop);

  // 8. Clipboard Copy Helper & Keyboard Shortcut (Shift + L)
  const copyLogs = () => {
    const text = JSON.stringify(logBuffer, null, 2);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      console.log("%c[ScrollDebugger] Logs copied to clipboard! (" + logBuffer.length + " entries)", "color: #10b981; font-weight: bold;");
      alert("Scroll Debugger logs copied to clipboard (" + logBuffer.length + " entries)!");
    } else {
      console.log("[ScrollDebugger] Log Buffer:", logBuffer);
    }
  };

  (window as any).__copyScrollLogs = copyLogs;
  (window as any).__scrollLogBuffer = logBuffer;

  window.addEventListener("keydown", (e) => {
    if (e.shiftKey && (e.key === "L" || e.key === "l")) {
      copyLogs();
    }
  });

  console.log("%c[ScrollDebugger] Tekan Shift+L atau ketik window.__copyScrollLogs() untuk menyalin log.", "color: #3b82f6;");
}

export function hookLenis(lenis: any) {
  if (!lenis || (lenis as any).__scrollDebugHooked) return;
  (lenis as any).__scrollDebugHooked = true;

  const origScrollTo = lenis.scrollTo?.bind(lenis);
  if (origScrollTo) {
    lenis.scrollTo = function (...args: any[]) {
      const stack = new Error().stack;
      logBuffer.push({
        time: performance.now(),
        type: "CALL",
        fnName: "lenis.scrollTo",
        args,
        stack,
        scrollY: window.scrollY,
        lenisScroll: lenis.scroll,
        lenisTarget: lenis.targetScroll,
      });
      console.trace("[ScrollDebugger] lenis.scrollTo called", { args, scrollY: window.scrollY });
      return origScrollTo(...args);
    };
  }

  const origStop = lenis.stop?.bind(lenis);
  if (origStop) {
    lenis.stop = function (...args: any[]) {
      const stack = new Error().stack;
      logBuffer.push({
        time: performance.now(),
        type: "CALL",
        fnName: "lenis.stop",
        args,
        stack,
        scrollY: window.scrollY,
      });
      console.trace("[ScrollDebugger] lenis.stop called", { scrollY: window.scrollY });
      return origStop(...args);
    };
  }

  const origStart = lenis.start?.bind(lenis);
  if (origStart) {
    lenis.start = function (...args: any[]) {
      const stack = new Error().stack;
      logBuffer.push({
        time: performance.now(),
        type: "CALL",
        fnName: "lenis.start",
        args,
        stack,
        scrollY: window.scrollY,
      });
      console.trace("[ScrollDebugger] lenis.start called", { scrollY: window.scrollY });
      return origStart(...args);
    };
  }
}

export function logCarouselWheelEvent(e: WheelEvent) {
  if (process.env.NODE_ENV !== "development" && (typeof window === "undefined" || !window.location.search.includes("debug"))) return;

  logBuffer.push({
    time: performance.now(),
    type: "WHEEL",
    deltaX: e.deltaX,
    deltaY: e.deltaY,
    defaultPrevented: e.defaultPrevented,
    target: (e.target as HTMLElement)?.tagName || "UNKNOWN",
    scrollY: window.scrollY,
  });

  // Only log if ?debug is in URL
  if (typeof window !== "undefined" && window.location.search.includes("debug")) {
    console.log(
      `[ScrollDebugger WHEEL] deltaX=${e.deltaX.toFixed(1)}, deltaY=${e.deltaY.toFixed(1)}, prevented=${e.defaultPrevented}, target=${(e.target as HTMLElement)?.tagName}, scrollY=${window.scrollY.toFixed(1)}`
    );
  }
}
