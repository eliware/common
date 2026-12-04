import withEventLoopKeepAlive from "./keep-alive.mjs";

const createBeforeExit = ({
  isActive,
  isShuttingDown,
  getShutdownPromise,
  beginShutdown,
  logSafely,
  runHooks,
  onHooksFinished,
}) => {
  return (code) => {
    if (!isActive()) return undefined;
    if (isShuttingDown()) return getShutdownPromise();
    logSafely("debug", `Process exiting (code ${code}). Running shutdown hooks...`);
    const shutdown = beginShutdown();
    withEventLoopKeepAlive(() => runHooks("beforeExit"))
      .then(() => {
        onHooksFinished();
      })
      .then(shutdown.resolve, shutdown.reject);
    return shutdown.promise;
  };
};

export default { createBeforeExit };
