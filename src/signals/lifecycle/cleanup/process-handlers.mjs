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
  for (const [name, listener] of listeners) {
    try {
      processObj.off(name, listener);
    } catch (error) {
      removalError ??= error;
    }
  }
  try {
    processObj.off("beforeExit", onBeforeExit);
  } catch (error) {
    removalError ??= error;
  }
  if (removalError) throw removalError;
  clearRegistration(processObj, deleteRegistration);
}

export default removeProcessHandlers;
