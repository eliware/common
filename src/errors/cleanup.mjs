import createHandlerRemoval from "./handler-removal.mjs";
import createAbortListenerLifecycle from "./cleanup/abort-listener.mjs";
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
  let abortListener;
  const removeHandlers = () => {
    if (registration.removed) return;
    registration.removed = true;
    try {
      removeHandlersFromProcess();
      abortListener.remove();
      finalizeCleanup({ registrations, processObj });
    } catch (error) {
      registration.removed = false;
      throw error;
    }
  };
  abortListener = createAbortListenerLifecycle({
    signal,
    abortListener: removeHandlers,
  });
  return { removeHandlers };
}

export default createCleanup;
