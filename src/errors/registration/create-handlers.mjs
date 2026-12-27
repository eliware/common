import createEventHandlers from "../event-handlers.mjs";
import createRegistrationState from "./state.mjs";
import createRegistrationPublicState from "./public-state.mjs";
import createEventState from "./events.mjs";
import createRegistrationSetupState from "./setup-state.mjs";

function createRegistrationHandlers({ selected, log, oneShot, add }) {
  const registration = createRegistrationPublicState(createRegistrationState());
  const eventState = createEventState();
  const setupState = createRegistrationSetupState();
  const handlers = createEventHandlers({
    selected,
    log,
    oneShot,
    add,
    registration,
    eventState,
    setupState,
  });
  return { registration, eventState, setupState, handlers };
}

export default createRegistrationHandlers;
