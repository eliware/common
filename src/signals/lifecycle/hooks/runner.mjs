import createHookRunner from "../hooks.mjs";

function createShutdownHookRunner({ hooks, logSafely }) {
  return createHookRunner({
    hooks,
    onError: () => logSafely("error", "A shutdown cleanup function failed."),
  });
}

export default createShutdownHookRunner;
