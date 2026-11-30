import __methods from "./registration.mjs";
const { deleteRegistration } = __methods;
import removeProcessHandlers from "./cleanup/process-handlers.mjs";

const createCleanup = ({ processObj, listeners, onBeforeExit, deactivate }) => {
  let removed = false;
  const removedHandlers = new Set();

  const removeHandlers = () => {
    if (removed) return;
    removeProcessHandlers({
      processObj,
      listeners,
      onBeforeExit,
      deactivate,
      deleteRegistration,
      removedHandlers,
    });
    removed = true;
  };

  return { removeHandlers };
};

export default createCleanup;
