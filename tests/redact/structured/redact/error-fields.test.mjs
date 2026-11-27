import { jest } from "@jest/globals";
import redactErrorField from "../../../../src/redact/structured/redact/error-fields.mjs";

test("redacts sensitive fields and delegates other values", () => {
  const policy = { keys: new Set(["token"]), marker: "[HIDDEN]" };
  const redactChild = jest.fn((value) => `safe:${value}`);

  expect(redactErrorField("Token", "secret", policy, redactChild)).toBe("[HIDDEN]");
  expect(redactChild).not.toHaveBeenCalled();
  expect(redactErrorField("detail", "value", policy, redactChild)).toBe("safe:value");
  expect(redactChild).toHaveBeenCalledWith("value");
});
