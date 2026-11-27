import applyConfiguredTextRedactions from "../../../../../src/redact/text/apply/configured/text-redactions.mjs";
import normalizePolicy from "../../../../../src/redact/policy/normalize-policy.mjs";
import applyConfiguredTextRules from "../../../../../src/redact/text/apply/configured/rules.mjs";

test("applies configured keys and secrets before limiting output", () => {
  const options = {
    keys: ["customer_ref"],
    secrets: ["secret"],
    maxOutputLength: 100,
  };

  expect(
    applyConfiguredTextRules(
      "customer_ref=private note: secret",
      options.secrets,
      normalizePolicy(options),
    ),
  ).toBe("customer_ref=[REDACTED] note: [REDACTED]");
});

test("limits text after applying configured redactions", () => {
  const options = { secrets: ["secret"], maxOutputLength: 12 };

  expect(applyConfiguredTextRedactions("note: secret", options)).toBe("n[TRUNCATED]");
});
