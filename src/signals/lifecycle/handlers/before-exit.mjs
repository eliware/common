function installBeforeExitListener({ processObj, onBeforeExit, isActive, onListenerCreated }) {
  const listener = (code) => {
    if (!isActive()) return;
    return onBeforeExit(code);
  };
  onListenerCreated(listener);
  processObj.on("beforeExit", listener);
  return listener;
}

export default installBeforeExitListener;
