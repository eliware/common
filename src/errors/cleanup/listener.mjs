import attemptListenerRemoval from "./attempt-listener-removal.mjs";
import reconcileListenerRemoval from "./reconcile-listener-removal.mjs";

function removeProcessListener({
  processObj,
  remove,
  event,
  handler,
  markDetached,
  allowMissing = false,
}) {
  const attachedListeners = processObj.listeners(event);
  if (!Array.isArray(attachedListeners))
    throw new TypeError("processObj.listeners must return an array");
  if (!attachedListeners.includes(handler) && !allowMissing)
    throw new Error(`processObj did not contain listener for ${event}`);

  const removal = attemptListenerRemoval({ processObj, remove, event, handler });
  reconcileListenerRemoval({ processObj, event, handler, markDetached, removal });
}

export default removeProcessListener;
