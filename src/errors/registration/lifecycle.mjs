import createRegistrationRegistry from "./registry.mjs";

const registrations = createRegistrationRegistry();

function getRegistration(processObj) {
  const registration = registrations.get(processObj);
  if (registration && !registration.ready) throw new Error("registration setup is incomplete");
  return registration;
}

function setRegistration(processObj, registration) {
  registrations.set(processObj, registration);
}

function deleteRegistration(processObj) {
  return registrations.delete(processObj);
}

export default { get: getRegistration, set: setRegistration, delete: deleteRegistration };
