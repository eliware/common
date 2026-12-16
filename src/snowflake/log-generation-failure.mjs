function logGenerationFailure(logger, error) {
  logger?.error("Snowflake ID generation failed", {
    component: "snowflake",
    operation: "generate",
    errorType: error instanceof Error ? error.name : typeof error,
  });
}

export default logGenerationFailure;
