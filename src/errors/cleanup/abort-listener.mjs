function createAbortListenerLifecycle({ signal, abortListener }) {
  return {
    attach() {
      if (!signal || !abortListener) return;
      if (typeof signal.addEventListener !== "function")
        throw new TypeError("signal must provide addEventListener");
      signal.addEventListener("abort", abortListener, { once: true });
      if (signal.aborted) abortListener();
    },
    remove() {
      if (abortListener && typeof signal?.removeEventListener === "function")
        signal.removeEventListener("abort", abortListener);
    },
  };
}

export default createAbortListenerLifecycle;
