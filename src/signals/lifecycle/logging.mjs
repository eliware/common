function createSafeLogger(log) {
  return (method, ...args) => {
    try {
      log[method](...args);
    } catch {
      // Keep cleanup active when the logger fails.
    }
  };
}

export default createSafeLogger;
