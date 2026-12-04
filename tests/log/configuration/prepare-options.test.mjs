import { expect, test } from "@jest/globals";
import prepareLoggerOptions from "../../../src/log/configuration/prepare-options.mjs";

test("normalizes and validates logger options", () => {
  expect(
    prepareLoggerOptions({
      level: "info",
      transports: [],
      format: "json",
      timestamp: true,
      keys: ["token"],
    }),
  ).toEqual({
    level: "info",
    transports: [],
    format: "json",
    timestamp: true,
    redact: { keys: ["token"] },
  });
});
