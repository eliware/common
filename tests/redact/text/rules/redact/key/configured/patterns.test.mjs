import createConfiguredKeyPatterns from "../../../../../../../src/redact/text/rules/redact/key/configured/patterns.mjs";

test("escapes configured key names before matching", () => {
  const patterns = createConfiguredKeyPatterns(["customer.ref"]);
  expect("customer.ref=private".match(patterns.assignment)?.[0]).toBe("customer.ref=private");
});

test("matches longer configured keys before their prefixes", () => {
  const patterns = createConfiguredKeyPatterns(["token", "token_id"]);
  expect("token_id=secret".match(patterns.assignment)?.[0]).toBe("token_id=secret");
});
