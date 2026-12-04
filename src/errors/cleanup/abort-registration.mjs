import cleanupAbortListener from "./abort/cleanup.mjs";

function createAbortRegistration(signal) {
  let abortListener;
  return {
    remove(fallbackListener) {
      cleanupAbortListener({ signal, abortListener: abortListener ?? fallbackListener });
    },
    setListener(listener) {
      abortListener = listener;
    },
  };
}

export default createAbortRegistration;
