import attachFailure from "./failure.mjs";
import createEventHandler from "./event/handler.mjs";

function createEventHandlers({
  selected,
  log,
  oneShot,
  add,
  registration,
  eventState,
  setupState,
}) {
  const handlers = {};
  for (const event of selected) {
    handlers[event] = createEventHandler({
      event,
      log,
      oneShot,
      fired: eventState.fired,
      detachedEvents: eventState.detachedEvents,
      addedEvents: eventState.addedEvents,
      add,
      selected,
      registration,
      isSetupComplete: setupState.isSetupComplete,
      setCleanupPending: setupState.setCleanupPending,
      attachFailure,
    });
  }
  return handlers;
}

export default createEventHandlers;
