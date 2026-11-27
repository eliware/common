import applyConfiguredTextRules from "../../../../../src/redact/text/apply/configured/rules.mjs";
import normalizePolicy from "../../../../../src/redact/policy/normalize-policy.mjs";

test("applies configured keys and literal secrets with the supplied policy", () => {
  const policy = normalizePolicy({ keys: ["customer_ref"], marker: "[HIDDEN]" });
  expect(applyConfiguredTextRules("customer_ref=private note: secret", ["secret"], policy)).toBe(
    "customer_ref=[HIDDEN] note: [HIDDEN]",
  );
});
