import aggregateCleanup from "./aggregate-cleanup.mjs";

function createRegistrationCleanup({ abortCleanup, getAbortHandler, removeHandlers }) {
  return () => aggregateCleanup(() => abortCleanup.remove(getAbortHandler()), removeHandlers);
}

export default createRegistrationCleanup;
