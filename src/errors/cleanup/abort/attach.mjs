import createAbortCoordination from "./coordination.mjs";
import attachFailure from "../../failure.mjs";
import removeAbortListener from "./remove.mjs";

function attachAbortListener({ signal, abortListener, onAttach }) {
  if (!signal || !abortListener) return;
  if (typeof signal.addEventListener !== "function")
    throw new TypeError("signal must provide addEventListener");
  const coordination = createAbortCoordination(abortListener);
  const listener = coordination.listener;
  onAttach?.(listener);
  try {
    signal.addEventListener("abort", listener, { once: true });
  } catch (error) {
    coordination.finish();
    try {
      removeAbortListener({ signal, abortListener: listener });
    } catch (cleanupError) {
      attachFailure(error, "abortCleanupError", cleanupError);
    }
    throw error;
  }
  if (coordination.finish()) removeAbortListener({ signal, abortListener: listener });
  else if (signal.aborted) listener();
}

export default attachAbortListener;
