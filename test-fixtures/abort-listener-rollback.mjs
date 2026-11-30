function createAbortListenerRollbackFixture(log) {
  const processListeners = new Map();
  const abortListeners = new Set();
  const processObj = {
    on(event, listener) {
      const listeners = processListeners.get(event) ?? [];
      listeners.push(listener);
      processListeners.set(event, listeners);
    },
    off(event, listener) {
      processListeners.set(
        event,
        (processListeners.get(event) ?? []).filter((value) => value !== listener),
      );
    },
    listeners: (event) => processListeners.get(event) ?? [],
  };
  let failAttach = true;
  let failRemove = true;
  const signal = {
    aborted: false,
    addEventListener(_event, listener) {
      abortListeners.add(listener);
      if (failAttach) {
        failAttach = false;
        throw Error("abort setup failed");
      }
    },
    removeEventListener(_event, listener) {
      if (failRemove) {
        failRemove = false;
        throw Error("abort removal failed");
      }
      abortListeners.delete(listener);
    },
  };

  return {
    options: { processObj, log, signals: ["SIGTERM"], signal },
    processListeners,
    abortListeners,
  };
}

export default createAbortListenerRollbackFixture;
