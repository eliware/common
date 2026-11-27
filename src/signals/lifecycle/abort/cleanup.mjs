const createAbortCleanup = ({ signal }) => ({
  remove: (abortHandler) => {
    if (signal && abortHandler && typeof signal.removeEventListener === "function") {
      signal.removeEventListener("abort", abortHandler);
    }
  },
});

export default createAbortCleanup;
