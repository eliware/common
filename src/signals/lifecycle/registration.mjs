const registrations = new WeakMap();

const getRegistration = (processObj) => registrations.get(processObj);
const setRegistration = (processObj, registration) => registrations.set(processObj, registration);
const deleteRegistration = (processObj) => registrations.delete(processObj);

export default { getRegistration, setRegistration, deleteRegistration };
