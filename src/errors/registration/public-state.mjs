import { registrationStates } from "./state.mjs";

function createRegistrationPublicState(values) {
  const registration = {};
  registrationStates.set(registration, values);
  Object.defineProperties(registration, {
    removed: { enumerable: true, get: () => values.removed },
    ready: { enumerable: true, get: () => values.ready },
  });
  return registration;
}

export default createRegistrationPublicState;
