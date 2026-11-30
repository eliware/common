function attachAbortListener({ signal, abortListener }) {
  if (!signal || !abortListener) return;
  if (typeof signal.addEventListener !== "function")
    throw new TypeError("signal must provide addEventListener");
  signal.addEventListener("abort", abortListener, { once: true });
  if (signal.aborted) abortListener();
}

export default attachAbortListener;
