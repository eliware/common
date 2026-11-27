function removeProcessListener({ processObj, remove, event, handler, markDetached }) {
  const attachedListeners = processObj.listeners(event);
  if (!Array.isArray(attachedListeners))
    throw new TypeError("processObj.listeners must return an array");
  if (!attachedListeners.includes(handler))
    throw new Error(`processObj did not contain listener for ${event}`);

  let result;
  try {
    result = processObj[remove](event, handler);
  } catch (error) {
    try {
      const listeners = processObj.listeners(event);
      if (Array.isArray(listeners) && !listeners.includes(handler)) markDetached?.();
    } catch {}
    throw error;
  }
  if (result === false) {
    try {
      const listeners = processObj.listeners(event);
      if (Array.isArray(listeners) && !listeners.includes(handler)) markDetached?.();
    } catch {}
    throw new Error(`processObj rejected removal for ${event}`);
  }
  const listeners = processObj.listeners(event);
  if (!Array.isArray(listeners)) throw new TypeError("processObj.listeners must return an array");
  if (listeners.includes(handler))
    throw new Error(`processObj did not remove listener for ${event}`);
}

export default removeProcessListener;
