import rollbackHandlers from "./handlers/rollback.mjs";
import attachFailure from "../../errors/failure.mjs";
import installBeforeExitListener from "./handlers/before-exit.mjs";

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
    beforeExitListener = installBeforeExitListener({
      processObj,
      onBeforeExit,
      isActive: () => active,
      onListenerCreated: (listener) => {
        beforeExitListener = listener;
      },
    });
  } catch (error) {
    active = false;
    const recovery = rollbackHandlers(processObj, listeners, beforeExitListener);
    try {
      recovery.removeHandlers();
    } catch (cleanupError) {
      attachFailure(error, "cleanupError", cleanupError);
      attachFailure(error, "registration", recovery);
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
