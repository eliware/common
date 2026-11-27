import attachFailure from "../failure.mjs";
import removeAttachedHandlers from "../cleanup/attached-handlers.mjs";
import createRegistrationState from "../registration/state.mjs";

function rollbackRegistration({
  error,
  attachedEvents,
  processObj,
  remove,
  handlers,
  detachedEvents = new Set(),
  registration,
  registrations,
}) {
  const { removalError: rollbackError, hasRemovalError: rollbackFailed } = removeAttachedHandlers({
    processObj,
    remove,
    events: attachedEvents,
    handlers,
    shouldSkip: () => false,
    markRemoved: (event) => detachedEvents.add(event),
  });
  for (const event of Object.keys(handlers)) {
    if (!attachedEvents.has(event)) detachedEvents.add(event);
  }
  if (rollbackFailed) {
    createRegistrationState.setRegistrationReady(registration, true);
    registrations.set(processObj, registration);
    attachFailure(error, "rollbackError", rollbackError);
    attachFailure(error, "registration", registration);
  } else registrations.delete(processObj);
  return rollbackError;
}

export default rollbackRegistration;
