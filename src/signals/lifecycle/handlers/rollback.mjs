import removeProcessListener from "../../../process-events/removal.mjs";

function rollbackHandlers(processObj, listeners, beforeExitListener) {
  const removed = new Set();
  const handlers = [
    ...listeners,
    ...(beforeExitListener ? [["beforeExit", beforeExitListener]] : []),
  ];
  const removeHandlers = () => {
    let removalError;
    let hasRemovalError = false;
    for (const [event, handler] of handlers) {
      if (removed.has(handler)) continue;
      try {
        removeProcessListener({
          processObj,
          remove: "off",
          event,
          handler,
          markDetached: () => removed.add(handler),
          allowMissing: true,
        });
        removed.add(handler);
      } catch (error) {
        if (!hasRemovalError) {
          removalError = error;
          hasRemovalError = true;
        }
      }
    }
    if (hasRemovalError) throw removalError;
  };
  return { removeHandlers };
}

export default rollbackHandlers;
