function validateGeneratorLogger(logger) {
  if (
    logger !== undefined &&
    (!logger ||
      ["error", "warn", "info", "debug"].some((level) => typeof logger[level] !== "function"))
  )
    throw new TypeError("logger must provide error, warn, info, and debug methods");
}

export default validateGeneratorLogger;
