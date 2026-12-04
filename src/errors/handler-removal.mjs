import removeAttachedHandlers from "./cleanup/attached-handlers.mjs";

function createHandlerRemoval({ processObj, remove, selected, handlers, detachedEvents }) {
  const removedEvents = new Set();
  const attemptedEvents = new Set();
  return () => {
    const { removalError, hasRemovalError } = removeAttachedHandlers({
      processObj,
      remove,
      events: selected,
      handlers,
      shouldSkip: (event) => removedEvents.has(event) || detachedEvents.has(event),
      markRemoved: (event) => removedEvents.add(event),
      acceptMissing: (event) => attemptedEvents.has(event),
      markAttempted: (event) => attemptedEvents.add(event),
    });
    if (hasRemovalError) throw removalError;
  };
}

export default createHandlerRemoval;
