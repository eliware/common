import __methods from "./exit.mjs";
const { createBeforeExit } = __methods;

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
  const beginShutdown = () => {
    let resolve;
    let reject;
    setShuttingDown(true);
    const promise = new Promise((resolvePromise, rejectPromise) => {
      resolve = resolvePromise;
      reject = rejectPromise;
    });
    setShutdownPromise(promise);
    return { promise, resolve, reject };
  };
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
