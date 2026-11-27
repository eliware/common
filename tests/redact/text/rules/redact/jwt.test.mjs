import redactJwt from "../../../../../src/redact/text/rules/redact/jwt.mjs";

test("converts nullish input to empty text", () => {
  expect(redactJwt()).toBe("");
  expect(redactJwt(null)).toBe("");
});
