import selectAttachmentMode from "./registration/attachment-mode.mjs";
import logger from "../log/index.mjs";
import { defaultEvents } from "./constants.mjs";
import validateRegistrationOptions from "./registration/validate-options.mjs";
import createCleanup from "./cleanup.mjs";
import createRegistrationHandlers from "./registration/create-handlers.mjs";
import registrations from "./registration/lifecycle.mjs";
import installHandlers from "./setup.mjs";
import finalizeRegistration from "./finalize.mjs";

function registerHandlers({
  processObj = process,
  log = logger,
  events,
  once = false,
  signal,
} = {}) {
  const { selected, remove } = validateRegistrationOptions({ processObj, log, events, signal });
  const existing = registrations.get(processObj);
  if (existing && !existing.ready) throw new Error("registration setup is incomplete");
  if (existing) return existing;
  const { add, oneShot } = selectAttachmentMode(processObj, once);
  const { registration, eventState, setupState, handlers } = createRegistrationHandlers({
    selected,
    log,
    oneShot,
    add,
  });
  const { fired, detachedEvents, addedEvents } = eventState;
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
  return finalizeRegistration({
    signal,
    log,
    registration,
    registrations,
    processObj,
    setAbortListener: cleanup.setAbortListener,
  });
}

export { defaultEvents };
export default registerHandlers;
