import aggregateCleanup from "./aggregate-cleanup.mjs";

function createRegistrationCleanup({ removeAbortListener, removeHandlers }) {
  let removed = false;
  const cleanup = () => {
    if (removed) return;
    aggregateCleanup(removeAbortListener, removeHandlers);
    removed = true;
  };
  cleanup.getRemoved = () => removed;
  return cleanup;
}

export default createRegistrationCleanup;
