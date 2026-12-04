import createBeforeExit from "./create-before-exit.mjs";
import createShutdownState from "./shutdown-state.mjs";

function createBeforeExitRegistration({
  isActive,
  isShuttingDown,
  getShutdownPromise,
  setShuttingDown,
  setShutdownPromise,
  logSafely,
  runHooks,
  onHooksFinished,
}) {
  const beginShutdown = createShutdownState({ setShuttingDown, setShutdownPromise });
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
