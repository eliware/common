import rollbackRegistration from "./rollback.mjs";
import registrationStateUpdates from "../registration/state-updates.mjs";

function installWithRollback({
  processObj,
  add,
  remove,
  selected,
  handlers,
  detachedEvents,
  addedEvents,
  registration,
  registrations,
  fired,
  oneShot,
  isCleanupPending,
  markSetupComplete,
}) {
  const attachedEvents = new Set();
  try {
    for (const event of selected) {
      let added;
      try {
        added = processObj[add](event, handlers[event]);
      } catch (error) {
        attachedEvents.add(event);
        throw error;
      }
      if (added === false) throw new Error(`processObj rejected listener for ${event}`);
      addedEvents.add(event);
      attachedEvents.add(event);
    }
    markSetupComplete();
    if (isCleanupPending() || (oneShot && fired.size === selected.length))
      registration.removeHandlers();
    registrationStateUpdates.setRegistrationReady(registration, true);
  } catch (error) {
    rollbackRegistration({
      error,
      attachedEvents,
      processObj,
      remove,
      handlers,
      detachedEvents,
      registration,
      registrations,
    });
    throw error;
  }
}

export default installWithRollback;
