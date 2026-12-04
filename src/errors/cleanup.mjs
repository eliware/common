import createHandlerRemoval from "./handler-removal.mjs";
import cleanupAbortListener from "./cleanup/abort/cleanup.mjs";
import finalizeCleanup from "./cleanup/finalize.mjs";
import registrationStateUpdates from "./registration/state-updates.mjs";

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
  let abortListener = null;
  const removeHandlersFromProcess = createHandlerRemoval({
    processObj,
    remove,
    selected,
    handlers,
    detachedEvents,
  });
  const removeHandlers = () => {
    if (registration.removed) return;
    registrationStateUpdates.setRegistrationRemoved(registration, true);
    try {
      removeHandlersFromProcess();
      cleanupAbortListener({ signal, abortListener: abortListener ?? removeHandlers });
      finalizeCleanup({ registrations, processObj });
    } catch (error) {
      registrationStateUpdates.setRegistrationRemoved(registration, false);
      throw error;
    }
  };
  return { removeHandlers, setAbortListener: (listener) => (abortListener = listener) };
}

export default createCleanup;
