function rollbackHandlers(processObj, listeners, beforeExitListener) {
  for (const [name, listener] of listeners) {
    try {
      processObj.off(name, listener);
    } catch {}
  }
  if (beforeExitListener) {
    try {
      processObj.off("beforeExit", beforeExitListener);
    } catch {}
  }
}

export default rollbackHandlers;
