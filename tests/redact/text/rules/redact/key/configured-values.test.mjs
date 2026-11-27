import redactConfiguredKeyValues from "../../../../../../src/redact/text/rules/redact/key/configured-values.mjs";

test("redacts configured key values", () => {
  expect(redactConfiguredKeyValues("customer_ref=private", ["customer_ref"])).toBe(
    "customer_ref=[REDACTED]",
  );
});

test("redacts configured assignments and query values", () => {
  expect(
    redactConfiguredKeyValues(
      'customer_ref=private ?customer_ref="query value"',
      new Set(["customer_ref"]),
    ),
  ).toBe("customer_ref=[REDACTED] ?customer_ref=[REDACTED]");
});

test("escapes configured key names before matching", () => {
  expect(redactConfiguredKeyValues("customer.ref=private", ["customer.ref"])).toBe(
    "customer.ref=[REDACTED]",
  );
});

test("matches longer configured keys before their prefixes", () => {
  expect(redactConfiguredKeyValues("token_id=secret", ["token", "token_id"])).toBe(
    "token_id=[REDACTED]",
  );
});

test("returns text unchanged when no configured keys are supplied", () => {
  expect(redactConfiguredKeyValues(undefined, [""])).toBe("");
});

test("preserves replacement syntax in configured markers", () => {
  expect(redactConfiguredKeyValues("token=secret ?token=query", ["token"], "$&")).toBe(
    "token=$& ?token=$&",
  );
});
