import logOperationFailure from "./failure.mjs";

function createOperationLogger(logger) {
  return (operation, inputType, context, action) => {
    let result;
    try {
      result = action();
    } catch (error) {
      logOperationFailure(logger, operation, inputType, context, error);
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
