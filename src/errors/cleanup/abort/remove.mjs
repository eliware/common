function removeAbortListener({ signal, abortListener }) {
  if (!signal || !abortListener) return;
  if (typeof signal.removeEventListener !== "function")
    throw new TypeError("signal must provide removeEventListener");
  if (signal.removeEventListener("abort", abortListener) === false)
    throw new Error("signal rejected abort listener removal");
}

export default removeAbortListener;
