import createHandlerRemoval from "./handler-removal.mjs";
import removeAbortListener from "./cleanup/abort-listener.mjs";
import finalizeCleanup from "./cleanup/finalize.mjs";

function createCleanup({
  processObj,
  remove,
  selected,
  handlers,
  signal,
  registrations,
  registration,
  detachedEvents,
}) {
  const removeHandlersFromProcess = createHandlerRemoval({
    processObj,
    remove,
    selected,
    handlers,
    detachedEvents,
  });
  const removeHandlers = () => {
    if (registration.removed) return;
    registration.removed = true;
    try {
      removeHandlersFromProcess();
      removeAbortListener({ signal, abortListener: removeHandlers });
      finalizeCleanup({ registrations, processObj });
    } catch (error) {
      registration.removed = false;
      throw error;
    }
  };
  return { removeHandlers };
}

export default createCleanup;
