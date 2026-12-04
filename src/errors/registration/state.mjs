export const registrationStates = new WeakMap();

function createRegistrationState() {
  const values = { removed: false, ready: false };
  const registration = {};
  registrationStates.set(registration, values);
  Object.defineProperties(registration, {
    removed: { enumerable: true, get: () => values.removed },
    ready: { enumerable: true, get: () => values.ready },
  });
  return registration;
}

export default createRegistrationState;
