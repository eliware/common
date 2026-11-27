const installHandlers = ({ processObj, signals, shutdown, onBeforeExit }) => {
  let active = true;
  const listeners = new Map();
  let beforeExitListener;
  try {
    for (const name of signals) {
      const listener = () => {
        if (!active) return;
        return shutdown(name);
      };
      listeners.set(name, listener);
      processObj.on(name, listener);
    }
    beforeExitListener = (code) => {
      if (!active) return;
      return onBeforeExit(code);
    };
    processObj.on("beforeExit", beforeExitListener);
  } catch (error) {
    active = false;
    for (const [name, listener] of listeners) {
      try {
        processObj.off(name, listener);
      } catch {}
    }
    if (beforeExitListener) {
      try {
        processObj.off("beforeExit", beforeExitListener);
      } catch {}
    }
    throw error;
  }
  return {
    listeners,
    onBeforeExit: beforeExitListener,
    deactivate: () => {
      active = false;
    },
  };
};

export default installHandlers;
