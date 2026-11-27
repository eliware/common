import aggregateCleanup from "./aggregate-cleanup.mjs";

function createRegistrationCleanup({ removeAbortListener, removeHandlers }) {
  return () => aggregateCleanup(removeAbortListener, removeHandlers);
}

export default createRegistrationCleanup;
