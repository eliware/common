import markDetachedAfterRemoval from "./detached-state.mjs";

function reconcileListenerRemoval({ processObj, event, handler, markDetached, removal }) {
  if (removal.failed) {
    markDetachedAfterRemoval({ processObj, event, handler, markDetached });
    throw removal.error;
  }
  const listeners = processObj.listeners(event);
  if (!Array.isArray(listeners)) throw new TypeError("processObj.listeners must return an array");
  if (listeners.includes(handler))
    throw new Error(`processObj did not remove listener for ${event}`);
}

export default reconcileListenerRemoval;
