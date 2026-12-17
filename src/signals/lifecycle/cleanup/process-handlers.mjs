import clearRegistration from "./registration.mjs";
import removeListeners from "./listeners.mjs";

function removeProcessHandlers({
  processObj,
  listeners,
  onBeforeExit,
  deactivate,
  deleteRegistration,
  removedHandlers = new Set(),
}) {
  deactivate();
  const handlers = [...listeners, ["beforeExit", onBeforeExit]];
  removeListeners(processObj, handlers, removedHandlers);
  clearRegistration(processObj, deleteRegistration);
}

export default removeProcessHandlers;
