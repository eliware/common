function aggregateCleanup(removeAbortListener, removeHandlers) {
  let cleanupError;
  let hasCleanupError = false;
  try {
    removeAbortListener();
  } catch (error) {
    cleanupError = error;
    hasCleanupError = true;
  }
  try {
    removeHandlers();
  } catch (error) {
    if (!hasCleanupError) {
      cleanupError = error;
      hasCleanupError = true;
    }
  }
  if (hasCleanupError) throw cleanupError;
}

export default aggregateCleanup;
