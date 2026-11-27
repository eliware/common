import createJsonRecord from "../../../src/log/formats/json-record.mjs";
import { expect, test } from "@jest/globals";

test("collects metadata from the splat values and info fields", () => {
  const record = createJsonRecord(
    {
      level: "info",
      message: "hello",
      token: "hidden",
      [Symbol.for("splat")]: [{ visible: true }],
    },
    { keys: ["token"] },
  );
  expect(record).toEqual({ level: "info", message: "hello", visible: true, token: "[REDACTED]" });
});

test("stores reserved metadata fields under metadata", () => {
  const record = createJsonRecord(
    {
      level: "info",
      message: "hello",
      [Symbol.for("splat")]: [{ level: "custom", message: "text" }],
    },
    { keys: [] },
  );
  expect(record).toEqual({
    level: "info",
    message: "hello",
    metadata: { level: "custom", message: "text" },
  });
});
