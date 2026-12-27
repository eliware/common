export const registrationStates = new WeakMap();

function createRegistrationState() {
  return { removed: false, ready: false };
}

export default createRegistrationState;
