import applyBuiltInTextRedactions from "../../../../src/redact/text/rules/apply.mjs";

test.each([
  ["Authorization: Bearer example-token", "Authorization: [REDACTED]"],
  ["request ?api_key=query-secret", "request ?api_key=[REDACTED]"],
  ["github token ghp_Example123", "github token [REDACTED]"],
  ["jwt=eyJhbGci.eyJzdWg.ZXhhbXBsZQ", "jwt=[REDACTED]"],
])("applies built-in text redaction to %s", (input, expected) => {
  expect(applyBuiltInTextRedactions(input)).toBe(expected);
});

test("redacts key material before applying built-in text rules", () => {
  expect(
    applyBuiltInTextRedactions(
      "-----BEGIN PRIVATE KEY-----\ntoken=secret\n-----END PRIVATE KEY-----",
    ),
  ).toBe("[REDACTED]");
});
