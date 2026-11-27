import createAbortCleanup from "./cleanup.mjs";
import createAbortListener from "./listener.mjs";

const createAbortRegistration = ({ signal, removeHandlers }) => {
  const abortCleanup = createAbortCleanup({ signal });
  let abortListener;
  const cleanup = () => {
    let cleanupError;
    let hasCleanupError = false;
    try {
      abortCleanup.remove(abortListener.getHandler());
    } catch (error) {
      cleanupError = error;
      hasCleanupError = true;
    }
    try {
      removeHandlers();
    } catch (error) {
      if (!hasCleanupError) {
        cleanupError = error;
        hasCleanupError = true;
      }
    }
    if (hasCleanupError) throw cleanupError;
  };
  abortListener = createAbortListener({ signal, onAbort: cleanup });

  return { attach: abortListener.attach, removeHandlers: cleanup };
};

export default createAbortRegistration;
