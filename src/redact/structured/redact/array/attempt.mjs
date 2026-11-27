function attemptArrayOperation(operation, onFailure) {
  try {
    return { value: operation(), failed: false };
  } catch (error) {
    return { value: onFailure(error), failed: true };
  }
}

export default attemptArrayOperation;
