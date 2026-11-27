function removeAbortListener({ signal, abortListener }) {
  if (abortListener && typeof signal?.removeEventListener === "function")
    signal.removeEventListener("abort", abortListener);
}

export default removeAbortListener;
