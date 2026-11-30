import __methods from "./registration.mjs";
const { deleteRegistration } = __methods;
import removeProcessHandlers from "./cleanup/process-handlers.mjs";

const createCleanup = ({ processObj, listeners, onBeforeExit, deactivate }) => {
  let removed = false;
  let cleanupFailed = false;
  const removedHandlers = new Set();

  const removeHandlers = () => {
    if (removed) return;
    try {
      removeProcessHandlers({
        processObj,
        listeners,
        onBeforeExit,
        deactivate,
        deleteRegistration,
        removedHandlers,
      });
      removed = true;
      cleanupFailed = false;
    } catch (error) {
      cleanupFailed = true;
      throw error;
    }
  };

  return { removeHandlers, getCleanupFailed: () => cleanupFailed };
};

export default createCleanup;
