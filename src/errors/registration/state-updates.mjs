import { registrationStates } from "./state.mjs";

function setRegistrationReady(registration, value) {
  const values = registrationStates.get(registration);
  if (values) values.ready = value;
  else registration.ready = value;
}

function setRegistrationRemoved(registration, value) {
  const values = registrationStates.get(registration);
  if (values) values.removed = value;
  else registration.removed = value;
}

export default { setRegistrationReady, setRegistrationRemoved };
