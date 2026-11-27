import logger from "../log/index.mjs";
import { defaultEvents } from "./constants.mjs";
import normalizeEvents from "./validation/events.mjs";
import validateProcessObject from "./validation/process-object.mjs";
import validateLogger from "./validation/logger.mjs";
import validateSignal from "./validation/signal.mjs";
import createCleanup from "./cleanup.mjs";
import createEventHandlers from "./event-handlers.mjs";
import createRegistrationLifecycle from "./registration/lifecycle.mjs";
import createRegistrationState from "./registration/state.mjs";
import createEventState from "./registration/events.mjs";
import createRegistrationSetupState from "./registration/setup-state.mjs";
import installHandlers from "./setup.mjs";
import finalizeRegistration from "./finalize.mjs";

const registrations = createRegistrationLifecycle();

function registerHandlers({
  processObj = process,
  log = logger,
  events,
  once = false,
  signal,
} = {}) {
  const selected = normalizeEvents(events);
  const remove = validateProcessObject(processObj);
  validateLogger(log);
  validateSignal(signal);
  const existing = registrations.get(processObj);
  if (existing) {
    if (!existing.ready) throw new Error("registration setup is incomplete");
    return existing;
  }
  const add = once && typeof processObj.once === "function" ? "once" : "on";
  const oneShot = once;
  const registration = createRegistrationState();
  const eventState = createEventState();
  const setupState = createRegistrationSetupState();
  const { fired, detachedEvents, addedEvents } = eventState;
  const handlers = createEventHandlers({
    selected,
    log,
    oneShot,
    add,
    registration,
    eventState,
    setupState,
  });
  registrations.set(processObj, registration);
  const cleanup = createCleanup({
    processObj,
    remove,
    selected,
    handlers,
    signal,
    registrations,
    registration,
    detachedEvents,
  });
  registration.removeHandlers = cleanup.removeHandlers;
  installHandlers({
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
    isCleanupPending: setupState.isCleanupPending,
    markSetupComplete: setupState.markSetupComplete,
  });
  return finalizeRegistration({ signal, log, registration, registrations, processObj });
}

export { defaultEvents };
export default registerHandlers;
