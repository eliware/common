import validateLoggerOptions from "../../../src/log/configuration/validate-options.mjs";
import { expect, test } from "@jest/globals";

const validOptions = { level: "info", transports: [], format: "text", timestamp: false, keys: [] };

test("rejects invalid format and transports", () => {
  expect(() => validateLoggerOptions({ ...validOptions, format: "xml" })).toThrow("format");
  expect(() => validateLoggerOptions({ ...validOptions, transports: "invalid" })).toThrow(
    "transports",
  );
});

test("rejects an unknown level and a non-boolean timestamp", () => {
  expect(() => validateLoggerOptions({ ...validOptions, level: "invalid" })).toThrow("level");
  expect(() => validateLoggerOptions({ ...validOptions, timestamp: "true" })).toThrow(
    "timestamp must be a boolean",
  );
});

test("rejects invalid redaction keys", () => {
  expect(() => validateLoggerOptions({ ...validOptions, keys: ["token", 7] })).toThrow(
    "keys must contain only strings",
  );
  expect(() => validateLoggerOptions({ ...validOptions, keys: null })).toThrow("keys");
});
