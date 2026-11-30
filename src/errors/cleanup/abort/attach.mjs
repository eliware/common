function attachAbortListener({ signal, abortListener, onAttach }) {
  if (!signal || !abortListener) return;
  if (typeof signal.addEventListener !== "function")
    throw new TypeError("signal must provide addEventListener");
  let adding = true;
  let firedWhileAdding = false;
  const listener = () => {
    if (adding) firedWhileAdding = true;
    abortListener();
  };
  onAttach?.(listener);
  signal.addEventListener("abort", listener, { once: true });
  adding = false;
  if (firedWhileAdding) signal.removeEventListener("abort", listener);
  else if (signal.aborted) listener();
}

export default attachAbortListener;
