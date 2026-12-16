import clearRegistration from "./registration.mjs";
import removeProcessListener from "../../../process-events/removal.mjs";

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
  let hasRemovalError = false;
  const handlers = [...listeners, ["beforeExit", onBeforeExit]];
  for (const [name, listener] of handlers) {
    if (removedHandlers.has(listener)) continue;
    try {
      removeProcessListener({
        processObj,
        remove: "off",
        event: name,
        handler: listener,
        markDetached: () => removedHandlers.add(listener),
        allowMissing: true,
      });
      removedHandlers.add(listener);
    } catch (error) {
      if (!hasRemovalError) {
        removalError = error;
        hasRemovalError = true;
      }
    }
  }
  if (hasRemovalError) throw removalError;
  clearRegistration(processObj, deleteRegistration);
}

export default removeProcessHandlers;
