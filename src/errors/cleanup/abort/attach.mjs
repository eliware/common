import attachFailure from "../../failure.mjs";
import removeAbortListener from "./remove.mjs";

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
  try {
    signal.addEventListener("abort", listener, { once: true });
  } catch (error) {
    adding = false;
    try {
      removeAbortListener({ signal, abortListener: listener });
    } catch (cleanupError) {
      attachFailure(error, "abortCleanupError", cleanupError);
    }
    throw error;
  }
  adding = false;
  if (firedWhileAdding) removeAbortListener({ signal, abortListener: listener });
  else if (signal.aborted) listener();
}

export default attachAbortListener;
