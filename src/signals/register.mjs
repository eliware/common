import validateRegistrationOptions from "./lifecycle/validation/registration-options.mjs";
import registrations from "./lifecycle/registration.mjs";
import applyRegistrationPolicy from "./lifecycle/registration-policy.mjs";
import createShutdown from "./lifecycle/shutdown.mjs";
import installHandlers from "./lifecycle/handlers.mjs";
import createCleanup from "./lifecycle/cleanup.mjs";
import createAbortRegistration from "./lifecycle/abort/registration.mjs";
import rollbackRegistration from "./registration/rollback.mjs";
import createRecoveryRegistration from "./registration/recovery.mjs";
import attachFailure from "../errors/failure.mjs";

const registerSignals = (options = {}) => {
  const {
    processObj,
    log,
    signals: selected,
    shutdownHook,
    exitCode,
    exit,
    signal,
  } = validateRegistrationOptions(options);
  let registration = registrations.get(processObj);
  if (registration?.recovery) {
    registration.recovery.removeHandlers();
    registrations.delete(processObj);
    registration = registrations.get(processObj);
  }
  if (registration?.getCleanupFailed?.()) {
    registration.api.removeHandlers();
    registration = registrations.get(processObj);
  }
  if (registration) {
    return applyRegistrationPolicy({
      options,
      registration,
      log,
      signals: selected,
      exitCode,
      exit,
      signal,
      shutdownHook,
    });
  }

  const hooks = shutdownHook ? [shutdownHook] : [];
  const lifecycle = createShutdown({ hooks, log, processObj, exit, exitCode });
  let handlers;
  try {
    handlers = installHandlers({
      processObj,
      signals: selected,
      shutdown: lifecycle.shutdownForSignal,
      onBeforeExit: lifecycle.onBeforeExit,
    });
  } catch (error) {
    if (error?.registration) {
      registrations.set(
        processObj,
        createRecoveryRegistration({
          processObj,
          removeHandlers: error.registration.removeHandlers,
          deleteRegistration: (processObj) => registrations.delete(processObj),
        }),
      );
    }
    throw error;
  }
  const cleanup = createCleanup({
    processObj,
    ...handlers,
    deactivate: () => {
      handlers.deactivate();
      lifecycle.deactivate();
    },
  });
  const abortRegistration = createAbortRegistration({
    signal,
    removeHandlers: cleanup.removeHandlers,
  });
  const api = {
    shutdown: lifecycle.shutdown,
    getShuttingDown: lifecycle.getShuttingDown,
    removeHandlers: abortRegistration.removeHandlers,
    get removed() {
      return abortRegistration.getRemoved();
    },
  };
  registration = {
    hooks,
    api,
    log,
    exitCode,
    exit,
    signal,
    signals: selected,
    getCleanupFailed: cleanup.getCleanupFailed,
  };
  registrations.set(processObj, registration);
  try {
    abortRegistration.attach();
    log.debug("Registered Handlers", { signals: selected.join(", ") });
  } catch (error) {
    try {
      rollbackRegistration(abortRegistration);
    } catch (cleanupError) {
      attachFailure(error, "cleanupError", cleanupError);
      const registrationWithRecovery = createRecoveryRegistration({
        processObj,
        removeHandlers: abortRegistration.removeHandlers,
        deleteRegistration: (processObj) => registrations.delete(processObj),
      });
      attachFailure(error, "registration", registrationWithRecovery.recovery);
      registrations.set(processObj, registrationWithRecovery);
    }
    throw error;
  }
  return registration.api;
};

export default registerSignals;
