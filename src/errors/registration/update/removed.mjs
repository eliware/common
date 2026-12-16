import { registrationStates } from "../state.mjs";

function setRegistrationRemoved(registration, value) {
  const values = registrationStates.get(registration);
  if (values) values.removed = value;
  else registration.removed = value;
}

export default setRegistrationRemoved;
