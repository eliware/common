import redactJwt from "../../../../../src/redact/text/rules/redact/jwt.mjs";

test("converts nullish input to empty text", () => {
  expect(redactJwt()).toBe("");
  expect(redactJwt(null)).toBe("");
});

test("redacts JWT shaped values", () => {
  expect(redactJwt("jwt=eyJhbGci.eyJzdWIg.ZXhhbXBsZQ")).toBe("jwt=[REDACTED]");
});

test("redacts JWT shaped values with an empty signature", () => {
  expect(redactJwt("eyJhbGci.eyJzdWIg.")).toBe("[REDACTED]");
});

test("preserves strings without a JWT shaped value", () => {
  expect(redactJwt("ordinary diagnostic text")).toBe("ordinary diagnostic text");
});
