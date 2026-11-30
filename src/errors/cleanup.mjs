import createHandlerRemoval from "./handler-removal.mjs";
import removeAbortListener from "./cleanup/abort/remove.mjs";
import finalizeCleanup from "./cleanup/finalize.mjs";
import createRegistrationState from "./registration/state.mjs";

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
    createRegistrationState.setRegistrationRemoved(registration, true);
    try {
      removeHandlersFromProcess();
      removeAbortListener({ signal, abortListener: abortListener ?? removeHandlers });
      finalizeCleanup({ registrations, processObj });
    } catch (error) {
      createRegistrationState.setRegistrationRemoved(registration, false);
      throw error;
    }
  };
  return { removeHandlers, setAbortListener: (listener) => (abortListener = listener) };
}

export default createCleanup;
