import createBeforeExitRegistration from "./before/exit-registration.mjs";
import createHookRunner from "./hooks.mjs";
import createExitPolicy from "./exit-policy.mjs";
import createSafeLogger from "./logging.mjs";

const createShutdown = ({ hooks, log, processObj, exit, exitCode }) => {
  let shuttingDown = false;
  let active = true;
  let shutdownPromise;
  let hooksFinished = false;
  const exitPolicy = createExitPolicy({ processObj, exit, exitCode });
  const logSafely = createSafeLogger(log);
  const hookRunner = createHookRunner({
    hooks,
    onError: () => logSafely("error", "A shutdown cleanup function failed."),
  });
  const runHooks = hookRunner.run;
  const shutdown = (receivedSignal = "manual") => {
    if (!active) return Promise.resolve();
    if (shutdownPromise) {
      if (hookRunner.isRunning()) return Promise.resolve();
      logSafely("warn", `Received ${receivedSignal} during shutdown.`);
      if (hooksFinished) exitPolicy.afterHooks();
      return shutdownPromise;
    }
    shuttingDown = true;
    logSafely("debug", `Received ${receivedSignal}. Shutting down gracefully...`);
    let resolveShutdown;
    let rejectShutdown;
    shutdownPromise = new Promise((resolve, reject) => {
      resolveShutdown = resolve;
      rejectShutdown = reject;
    });
    runHooks(receivedSignal)
      .then(() => {
        hooksFinished = true;
        exitPolicy.afterHooks();
      })
      .then(resolveShutdown, rejectShutdown);
    return shutdownPromise;
  };
  const shutdownForSignal = (receivedSignal) => {
    exitPolicy.request();
    return shutdown(receivedSignal);
  };
  const onBeforeExit = createBeforeExitRegistration({
    isActive: () => active,
    isShuttingDown: () => shuttingDown,
    getShutdownPromise: () => shutdownPromise,
    setShuttingDown: (value) => {
      shuttingDown = value;
    },
    setShutdownPromise: (promise) => {
      shutdownPromise = promise;
    },
    logSafely,
    runHooks,
    onHooksFinished: () => {
      hooksFinished = true;
      exitPolicy.afterHooks();
    },
  });

  return {
    shutdown,
    shutdownForSignal,
    onBeforeExit,
    deactivate: () => {
      active = false;
    },
    getShuttingDown: () => shuttingDown,
  };
};

export default createShutdown;
