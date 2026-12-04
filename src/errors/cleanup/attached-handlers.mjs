import removeProcessListener from "../../process-events/removal.mjs";

function removeAttachedHandlers({
  processObj,
  remove,
  events,
  handlers,
  shouldSkip,
  markRemoved,
  acceptMissing = () => false,
  markAttempted = () => {},
}) {
  let removalError;
  let hasRemovalError = false;
  for (const event of events) {
    if (shouldSkip(event)) {
      markRemoved(event);
      continue;
    }
    try {
      removeProcessListener({
        processObj,
        remove,
        event,
        handler: handlers[event],
        markDetached: () => markRemoved(event),
        acceptMissing: acceptMissing(event),
        markAttempted: () => markAttempted(event),
      });
      markRemoved(event);
    } catch (error) {
      if (!hasRemovalError) {
        removalError = error;
        hasRemovalError = true;
      }
    }
  }
  return { removalError, hasRemovalError };
}

export default removeAttachedHandlers;
