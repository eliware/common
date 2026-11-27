import __methods from "./registration.mjs";
const { deleteRegistration } = __methods;

const createCleanup = ({ processObj, listeners, onBeforeExit, deactivate }) => {
  let removed = false;

  const removeHandlers = () => {
    if (removed) return;
    deactivate();
    for (const [name, listener] of listeners) processObj.off(name, listener);
    processObj.off("beforeExit", onBeforeExit);
    deleteRegistration(processObj);
    removed = true;
  };

  return { removeHandlers, getRemoved: () => removed };
};

export default createCleanup;
