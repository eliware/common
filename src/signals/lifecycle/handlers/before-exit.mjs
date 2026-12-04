function installBeforeExitListener({ processObj, onBeforeExit, isActive, onListenerCreated }) {
  const listener = (code) => {
    if (!isActive()) return;
    return onBeforeExit(code);
  };
  onListenerCreated(listener);
  if (processObj.on("beforeExit", listener) === false)
    throw new Error("processObj rejected listener for beforeExit");
  return listener;
}

export default installBeforeExitListener;
