import createConfiguredKeyRules from "../../../../../../../src/redact/text/rules/redact/key/configured/rules.mjs";

test("creates rules for configured keys", () => {
  const rules = createConfiguredKeyRules(["session"], "[HIDDEN]");
  expect(rules).toHaveLength(2);
  expect(rules[0][1]("", "?session=")).toBe("?session=[HIDDEN]");
  expect(rules[1][1]("", "session=")).toBe("session=[HIDDEN]");
});

test("returns no rules for empty keys", () => {
  expect(createConfiguredKeyRules([], "[HIDDEN]")).toBeNull();
});
