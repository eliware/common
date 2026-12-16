import attachFailure from "./failure.mjs";
import attachAbortListener from "./cleanup/abort/attach.mjs";
import setRegistrationReady from "./registration/update/ready.mjs";
import setRegistrationRemoved from "./registration/update/removed.mjs";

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
    if (error?.abortCleanupError) setRegistrationRemoved(registration, false);
    try {
      registration.removeHandlers();
    } catch (cleanupError) {
      cleanupFailed = true;
      attachFailure(error, "cleanupError", cleanupError);
    }
    if (cleanupFailed) {
      setRegistrationReady(registration, true);
      registrations.set(processObj, registration);
      attachFailure(error, "registration", registration);
    } else registrations.delete(processObj);
    throw error;
  }
  return registration;
}

export default finalizeRegistration;
