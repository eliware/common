const createAbortListener = ({ signal, onAbort }) => {
  let abortHandler;

  const attach = () => {
    if (!signal) return;
    if (signal.aborted) onAbort();
    else {
      abortHandler = onAbort;
      signal.addEventListener("abort", abortHandler, { once: true });
    }
  };

  return { attach, getHandler: () => abortHandler };
};

export default createAbortListener;
