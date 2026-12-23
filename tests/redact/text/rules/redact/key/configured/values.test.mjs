import redactConfiguredKeyValues from "../../../../../../../src/redact/text/rules/redact/key/configured/values.mjs";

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

test("returns text unchanged when no configured keys are supplied", () => {
  expect(redactConfiguredKeyValues(undefined, [""])).toBe("");
});

test("preserves replacement syntax in configured markers", () => {
  expect(redactConfiguredKeyValues("token=secret ?token=query", ["token"], "$&")).toBe(
    "token=$& ?token=$&",
  );
});

test("matches complete configured key names", () => {
  expect(redactConfiguredKeyValues("notoken=public ?notoken=public token=private", ["token"])).toBe(
    "notoken=public ?notoken=public token=[REDACTED]",
  );
});

test("redacts configured CLI options without matching longer names", () => {
  expect(
    redactConfiguredKeyValues("deploy --customer_ref=private my-customer_ref=public", [
      "customer_ref",
    ]),
  ).toBe("deploy --customer_ref=[REDACTED] my-customer_ref=public");
});
