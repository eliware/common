import removeAbortListener from "./remove.mjs";

function cleanupAbortListener({ signal, abortListener }) {
  removeAbortListener({ signal, abortListener });
}

export default cleanupAbortListener;
