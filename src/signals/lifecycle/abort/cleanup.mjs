const createAbortCleanup = ({ signal }) => ({
  remove: (abortHandler) => {
    if (signal && abortHandler && typeof signal.removeEventListener === "function") {
      if (signal.removeEventListener("abort", abortHandler) === false)
        throw new Error("signal rejected abort listener removal");
    }
  },
});

export default createAbortCleanup;
