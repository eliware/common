import setRegistrationRemoved from "../registration/update/removed.mjs";

function runCleanupState(registration, remove) {
  if (registration.removed) return;
  setRegistrationRemoved(registration, true);
  try {
    remove();
  } catch (error) {
    setRegistrationRemoved(registration, false);
    throw error;
  }
}

export default runCleanupState;
