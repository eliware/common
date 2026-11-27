import createLogger from "../../src/log/create-logger.mjs";
import { expect, test } from "@jest/globals";
import winston from "winston";

test("creates an injectable logger", () => {
  expect(createLogger({ transports: [] }).info).toEqual(expect.any(Function));
});

test("rejects malformed redaction configuration", () => {
  expect(() => createLogger({ keys: null, transports: [] })).toThrow("keys");
});

test("rejects an invalid configured level", () => {
  expect(() => createLogger({ level: "not-a-winston-level", transports: [] })).toThrow(
    "Unknown logger level",
  );
});

test("accepts a custom level configured in Winston", () => {
  const originalLevels = winston.config.npm.levels;
  winston.config.npm.levels = { ...originalLevels, fatal: 0 };
  try {
    const logger = createLogger({ level: "fatal", transports: [] });
    expect(logger.fatal).toEqual(expect.any(Function));
  } finally {
    winston.config.npm.levels = originalLevels;
  }
});
