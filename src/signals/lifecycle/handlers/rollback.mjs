import removeListeners from "../cleanup/listeners.mjs";

function rollbackHandlers(processObj, listeners, beforeExitListener) {
  const removed = new Set();
  const handlers = [
    ...listeners,
    ...(beforeExitListener ? [["beforeExit", beforeExitListener]] : []),
  ];
  const removeHandlers = () => {
    removeListeners(processObj, handlers, removed);
  };
  return { removeHandlers };
}

export default rollbackHandlers;
