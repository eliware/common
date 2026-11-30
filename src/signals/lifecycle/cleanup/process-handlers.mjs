import clearRegistration from "./registration.mjs";
import removeSignalListener from "./listener.mjs";

function removeProcessHandlers({
  processObj,
  listeners,
  onBeforeExit,
  deactivate,
  deleteRegistration,
  removedHandlers = new Set(),
}) {
  deactivate();
  let removalError;
  const handlers = [...listeners, ["beforeExit", onBeforeExit]];
  for (const [name, listener] of handlers) {
    if (removedHandlers.has(listener)) continue;
    try {
      removeSignalListener({
        processObj,
        event: name,
        handler: listener,
        markDetached: () => removedHandlers.add(listener),
      });
      removedHandlers.add(listener);
    } catch (error) {
      removalError ??= error;
    }
  }
  if (removalError) throw removalError;
  clearRegistration(processObj, deleteRegistration);
}

export default removeProcessHandlers;
