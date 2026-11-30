import isAlreadyAborted from "./already-aborted.mjs";

const createAbortListener = ({ signal, onAbort }) => {
  let abortHandler;

  const attach = () => {
    if (!signal) return;
    if (isAlreadyAborted(signal)) onAbort();
    else {
      abortHandler = onAbort;
      signal.addEventListener("abort", abortHandler, { once: true });
    }
  };

  return { attach, getHandler: () => abortHandler };
};

export default createAbortListener;
