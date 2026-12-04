import attemptListenerRemoval from "./attempt-listener-removal.mjs";
import reconcileListenerRemoval from "./reconcile-listener-removal.mjs";

function removeProcessListener({
  processObj,
  remove,
  event,
  handler,
  markDetached,
  markAttempted,
  acceptMissing = false,
  allowMissing = false,
}) {
  const attachedListeners = processObj.listeners(event);
  if (!Array.isArray(attachedListeners))
    throw new TypeError("processObj.listeners must return an array");
  if (!attachedListeners.includes(handler)) {
    if (acceptMissing) {
      markDetached?.();
      return;
    }
    if (!allowMissing) throw new Error(`processObj did not contain listener for ${event}`);
  }

  markAttempted?.();
  const removal = attemptListenerRemoval({ processObj, remove, event, handler });
  reconcileListenerRemoval({ processObj, event, handler, markDetached, removal });
}

export default removeProcessListener;
