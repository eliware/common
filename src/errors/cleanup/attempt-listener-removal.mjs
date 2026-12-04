function attemptListenerRemoval({ processObj, remove, event, handler }) {
  try {
    if (processObj[remove](event, handler) === false)
      return { failed: true, error: new Error(`processObj rejected removal for ${event}`) };
    return { failed: false, error: undefined };
  } catch (error) {
    return { failed: true, error };
  }
}

export default attemptListenerRemoval;
