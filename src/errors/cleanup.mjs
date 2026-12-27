import createHandlerRemoval from "./handler-removal.mjs";
import createAbortRegistration from "./cleanup/abort/registration.mjs";
import finalizeCleanup from "./cleanup/finalize.mjs";
import runCleanupState from "./cleanup/state.mjs";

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
  const removeHandlers = () =>
    runCleanupState(registration, () => {
      removeHandlersFromProcess();
      abortRegistration.remove(removeHandlers);
      finalizeCleanup({ registrations, processObj });
    });
  return { removeHandlers, setAbortListener: abortRegistration.setListener };
}

export default createCleanup;
