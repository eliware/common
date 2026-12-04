import createTextRedactor from "../../../../src/redact/text/apply/redactions.mjs";

test("applies configured key and literal redactions after built-in rules", () => {
  const redact = createTextRedactor({ keys: ["customer_ref"] });

  expect(redact("customer_ref=private; note=private", ["private"], 100)).toBe(
    "customer_ref=[REDACTED]; note=[REDACTED]",
  );
});
