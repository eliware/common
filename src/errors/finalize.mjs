import attachFailure from "./failure.mjs";
import attachAbortListener from "./cleanup/abort/attach.mjs";
import createRegistrationState from "./registration/state.mjs";

function finalizeRegistration({
  signal,
  log,
  registration,
  registrations,
  processObj,
  setAbortListener,
}) {
  try {
    if (!registration.removed) {
      attachAbortListener({
        signal,
        abortListener: registration.removeHandlers,
        onAttach: setAbortListener,
      });
    }
    log.debug("Handler setup is complete");
  } catch (error) {
    let cleanupFailed = false;
    try {
      registration.removeHandlers();
    } catch (cleanupError) {
      cleanupFailed = true;
      attachFailure(error, "cleanupError", cleanupError);
    }
    if (cleanupFailed) {
      createRegistrationState.setRegistrationReady(registration, true);
      registrations.set(processObj, registration);
    } else registrations.delete(processObj);
    throw error;
  }
  return registration;
}

export default finalizeRegistration;
