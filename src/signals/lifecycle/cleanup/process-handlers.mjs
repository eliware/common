import clearRegistration from "./registration.mjs";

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
      processObj.off(name, listener);
      if (processObj.listeners(name).includes(listener)) {
        throw new Error(`processObj.off did not remove the ${name} listener`);
      }
    } catch (error) {
      removalError ??= error;
    }
  }
  if (removalError) throw removalError;
  clearRegistration(processObj, deleteRegistration);
}

export default removeProcessHandlers;
