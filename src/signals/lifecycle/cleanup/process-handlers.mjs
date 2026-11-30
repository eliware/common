import clearRegistration from "./registration.mjs";
import removeSignalListener from "./listener.mjs";

function removeProcessHandlers({
  processObj,
  listeners,
  onBeforeExit,
  deactivate,
  deleteRegistration,
}) {
  deactivate();
  let removalError;
  const handlers = [...listeners, ["beforeExit", onBeforeExit]];
  for (const [name, listener] of handlers) {
    try {
      removeSignalListener({ processObj, event: name, handler: listener });
    } catch (error) {
      removalError ??= error;
    }
  }
  if (removalError) throw removalError;
  clearRegistration(processObj, deleteRegistration);
}

export default removeProcessHandlers;
