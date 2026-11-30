import normalizeLoggerOptions from "../../../src/log/configuration/normalize-options.mjs";
import { expect, test } from "@jest/globals";

test("normalizes logger options and passes redaction policy through", () => {
  const transports = [];
  const result = normalizeLoggerOptions({
    level: "info",
    transports,
    format: "text",
    timestamp: false,
    keys: ["Token", "authorization"],
  });
  expect(result).toMatchObject({ level: "info", transports, format: "text", timestamp: false });
  expect(result.redact).toEqual({ keys: ["Token", "authorization"] });
});

test("handles omitted redaction keys", () => {
  expect(
    normalizeLoggerOptions({ level: "info", transports: [], format: "text", timestamp: false })
      .redact,
  ).toEqual({});
});

test("normalizes nested redaction keys", () => {
  expect(
    normalizeLoggerOptions({
      level: "info",
      transports: [],
      format: "text",
      timestamp: false,
      redact: { keys: ["sessionId"] },
    }).redact,
  ).toEqual({ keys: ["sessionId"] });
});
