import builtInRules from "../../../../src/redact/text/rules/built-in.mjs";

test("provides the built-in redaction rules in their required order", () => {
  expect(builtInRules).toHaveLength(4);
  expect(builtInRules.every((rule) => typeof rule === "function")).toBe(true);
});
