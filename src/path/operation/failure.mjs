function logOperationFailure(logger, operation, inputType, context, error) {
  logger.log({
    level: "error",
    message: "Path operation failed",
    operation,
    inputType,
    ...context,
  });
  throw error;
}

export default logOperationFailure;
