import validateGeneratorLogger from "../../src/snowflake/logger-validation.mjs";

test("accepts an omitted logger and validates all required logger methods", () => {
  expect(() => validateGeneratorLogger()).not.toThrow();
  expect(() =>
    validateGeneratorLogger({ error() {}, warn() {}, info() {}, debug() {} }),
  ).not.toThrow();
});

test("rejects a logger that lacks a required method", () => {
  expect(() => validateGeneratorLogger({})).toThrow(
    "logger must provide error, warn, info, and debug methods",
  );
});
