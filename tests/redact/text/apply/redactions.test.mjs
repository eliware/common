import createTextRedactor from "../../../../src/redact/text/apply/redactions.mjs";

test("applies configured key and literal redactions after built-in rules", () => {
  const redact = createTextRedactor({ keys: ["customer_ref"] });

  expect(redact("customer_ref=private; note=private", ["private"], 100)).toBe(
    "customer_ref=[REDACTED]; note=[REDACTED]",
  );
});

test("hides an entire literal when built-in rules change part of it", () => {
  const redact = createTextRedactor({});
  const secret = "private-prefix token=example";
  expect(redact(secret, [secret], 100)).toBe("[REDACTED]");
});

test("keeps built-in credential values hidden when a literal matches the key", () => {
  const redact = createTextRedactor({});
  expect(redact("token=private", ["token"], 100)).toBe("[REDACTED]");
});
