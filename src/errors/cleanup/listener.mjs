import markDetachedAfterRemoval from "./detached-state.mjs";
import attemptListenerRemoval from "./attempt-listener-removal.mjs";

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
  if (removal.failed) {
    markDetachedAfterRemoval({ processObj, event, handler, markDetached });
    throw removal.error;
  }
  const listeners = processObj.listeners(event);
  if (!Array.isArray(listeners)) throw new TypeError("processObj.listeners must return an array");
  if (listeners.includes(handler))
    throw new Error(`processObj did not remove listener for ${event}`);
}

export default removeProcessListener;
