import applyConfiguredTextRedactions from "../../../../../src/redact/text/apply/configured/text-redactions.mjs";

test("limits text after applying configured redactions", () => {
  const options = { secrets: ["secret"], maxOutputLength: 12 };

  expect(applyConfiguredTextRedactions("note: secret", options)).toBe("n[TRUNCATED]");
});
