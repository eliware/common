import { registrationStates } from "../state.mjs";

function setRegistrationReady(registration, value) {
  const values = registrationStates.get(registration);
  if (values) values.ready = value;
  else registration.ready = value;
}

export default setRegistrationReady;
