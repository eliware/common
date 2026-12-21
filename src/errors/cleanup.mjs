import createHandlerRemoval from "./handler-removal.mjs";
import createAbortRegistration from "./cleanup/abort/registration.mjs";
import finalizeCleanup from "./cleanup/finalize.mjs";
import setRegistrationRemoved from "./registration/update/removed.mjs";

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
  const abortRegistration = createAbortRegistration(signal);
  const removeHandlersFromProcess = createHandlerRemoval({
    processObj,
    remove,
    selected,
    handlers,
    detachedEvents,
  });
  const removeHandlers = () => {
    if (registration.removed) return;
    setRegistrationRemoved(registration, true);
    try {
      removeHandlersFromProcess();
      abortRegistration.remove(removeHandlers);
      finalizeCleanup({ registrations, processObj });
    } catch (error) {
      setRegistrationRemoved(registration, false);
      throw error;
    }
  };
  return { removeHandlers, setAbortListener: abortRegistration.setListener };
}

export default createCleanup;
