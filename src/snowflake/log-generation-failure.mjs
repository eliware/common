function logGenerationFailure(logger, error) {
  logger?.error("Snowflake ID generation failed", {
    component: "snowflake",
    operation: "generate",
    errorType: error.name,
  });
}

export default logGenerationFailure;
