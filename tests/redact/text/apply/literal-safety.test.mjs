import createTextRedactor from "../../../../src/redact/text/apply/redactions.mjs";

test("hides an entire literal when built-in rules change part of it", () => {
  const redact = createTextRedactor({});
  const secret = "private-prefix token=example";
  expect(redact(secret, [secret], 100)).toBe("[REDACTED]");
});

test("keeps built-in credential values hidden when a literal matches the key", () => {
  const redact = createTextRedactor({});
  expect(redact("token=private", ["token"], 100)).toBe("[REDACTED]");
});

test("keeps the result when both literal paths agree", () => {
  const redact = createTextRedactor({});
  expect(redact("note private", ["private"], 100)).toBe("note [REDACTED]");
});

test("keeps matching results when built-in rules already redact the literal", () => {
  const redact = createTextRedactor({});
  expect(redact("token=private", ["private"], 100)).toBe("token=[REDACTED]");
});

test("keeps the result when no literal matches", () => {
  const redact = createTextRedactor({});
  expect(redact("plain", [], 100)).toBe("plain");
});
