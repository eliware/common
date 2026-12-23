import redactKeyValues from "../../../../../../src/redact/text/rules/redact/key/values.mjs";

test("redacts sensitive named assignments and query values", () => {
  expect(redactKeyValues("token=secret ?api_key=key")).toBe("token=[REDACTED] ?api_key=[REDACTED]");
});

test("preserves nonsensitive values", () => {
  expect(redactKeyValues("mode=safe ?page=2")).toBe("mode=safe ?page=2");
});

test("preserves assignments with longer nonsensitive names", () => {
  expect(redactKeyValues("notoken=public my-token=public token=private")).toBe(
    "notoken=public my-token=public token=[REDACTED]",
  );
});

test("redacts CLI option assignments without matching longer names", () => {
  expect(redactKeyValues("deploy --password=private --token=secret my-token=public")).toBe(
    "deploy --password=[REDACTED] --token=[REDACTED] my-token=public",
  );
});
