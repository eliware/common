import __methods from "./exit.mjs";
const { createBeforeExit } = __methods;

function createBeforeExitRegistration({
  isActive,
  isShuttingDown,
  getShutdownPromise,
  beginShutdown,
  logSafely,
  runHooks,
  onHooksFinished,
}) {
  return createBeforeExit({
    isActive,
    isShuttingDown,
    getShutdownPromise,
    beginShutdown,
    logSafely,
    runHooks,
    onHooksFinished,
  });
}

export default createBeforeExitRegistration;
