function removeAbortListener({ signal, abortListener }) {
  if (!signal || !abortListener) return;
  if (typeof signal.removeEventListener !== "function")
    throw new TypeError("signal must provide removeEventListener");
  signal.removeEventListener("abort", abortListener);
}

export default removeAbortListener;
