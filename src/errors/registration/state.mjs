const states = new WeakMap();

function createRegistrationState() {
  const values = { removed: false, ready: false };
  const registration = {};
  states.set(registration, values);
  Object.defineProperties(registration, {
    removed: { enumerable: true, get: () => values.removed },
    ready: { enumerable: true, get: () => values.ready },
  });
  return registration;
}

function setRegistrationReady(registration, value) {
  const values = states.get(registration);
  if (values) values.ready = value;
  else registration.ready = value;
}

function setRegistrationRemoved(registration, value) {
  const values = states.get(registration);
  if (values) values.removed = value;
  else registration.removed = value;
}

Object.assign(createRegistrationState, { setRegistrationReady, setRegistrationRemoved });

export default createRegistrationState;
