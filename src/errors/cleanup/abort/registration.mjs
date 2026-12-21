import removeAbortListener from "./remove.mjs";

function createAbortRegistration(signal) {
  let abortListener;
  return {
    remove(fallbackListener) {
      removeAbortListener({ signal, abortListener: abortListener ?? fallbackListener });
    },
    setListener(listener) {
      abortListener = listener;
    },
  };
}

export default createAbortRegistration;
