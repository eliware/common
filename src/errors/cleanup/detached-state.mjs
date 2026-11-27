function markDetachedAfterRemoval({ processObj, event, handler, markDetached }) {
  try {
    const listeners = processObj.listeners(event);
    if (Array.isArray(listeners) && !listeners.includes(handler)) markDetached?.();
  } catch {}
}

export default markDetachedAfterRemoval;
