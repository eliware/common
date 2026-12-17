import removeProcessListener from "../../../process-events/removal.mjs";

function removeListeners(processObj, handlers, removedHandlers) {
  let removalError;
  let hasRemovalError = false;
  for (const [event, handler] of handlers) {
    if (removedHandlers.has(handler)) continue;
    try {
      removeProcessListener({
        processObj,
        remove: "off",
        event,
        handler,
        markDetached: () => removedHandlers.add(handler),
        allowMissing: true,
      });
      removedHandlers.add(handler);
    } catch (error) {
      if (!hasRemovalError) {
        removalError = error;
        hasRemovalError = true;
      }
    }
  }
  if (hasRemovalError) throw removalError;
}

export default removeListeners;
