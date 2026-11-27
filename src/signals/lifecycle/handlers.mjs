import rollbackHandlers from "./handlers/rollback.mjs";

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
    rollbackHandlers(processObj, listeners, beforeExitListener);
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
