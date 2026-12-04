import installBeforeExitListener from "./handlers/before-exit.mjs";
import recoverHandlerSetup from "./handlers/recover-setup-failure.mjs";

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
    recoverHandlerSetup({ error, processObj, listeners, beforeExitListener });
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
