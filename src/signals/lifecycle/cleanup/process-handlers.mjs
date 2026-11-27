function removeProcessHandlers({
  processObj,
  listeners,
  onBeforeExit,
  deactivate,
  deleteRegistration,
}) {
  deactivate();
  for (const [name, listener] of listeners) processObj.off(name, listener);
  processObj.off("beforeExit", onBeforeExit);
  deleteRegistration(processObj);
}

export default removeProcessHandlers;
