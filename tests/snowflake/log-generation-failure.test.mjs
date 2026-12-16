import { jest } from "@jest/globals";
import logGenerationFailure from "../../src/snowflake/log-generation-failure.mjs";

test("logs a bounded Snowflake generation failure record", () => {
  const logger = { error: jest.fn() };
  logGenerationFailure(logger, new TypeError("private details"));
  expect(logger.error).toHaveBeenCalledWith("Snowflake ID generation failed", {
    component: "snowflake",
    operation: "generate",
    errorType: "TypeError",
  });
  expect(JSON.stringify(logger.error.mock.calls)).not.toContain("private details");
});

test("logs the type of a non-Error failure without replacing it", () => {
  const logger = { error: jest.fn() };
  logGenerationFailure(logger, null);
  expect(logger.error).toHaveBeenCalledWith("Snowflake ID generation failed", {
    component: "snowflake",
    operation: "generate",
    errorType: "object",
  });
});
