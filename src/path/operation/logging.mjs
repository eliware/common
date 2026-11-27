function createOperationLogger(logger) {
  return (operation, inputType, context, action) => {
    let result;
    try {
      result = action();
    } catch (error) {
      logger.log({
        level: "error",
        message: "Path operation failed",
        operation,
        inputType,
        ...context,
      });
      throw error;
    }

    logger.log({
      level: "debug",
      message: "Path operation completed",
      operation,
      inputType,
      ...context,
      resultType: typeof result,
    });
    return result;
  };
}

export default createOperationLogger;
