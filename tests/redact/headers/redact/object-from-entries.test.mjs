import redactedEntriesToObject from "../../../../src/redact/headers/redact/object-from-entries.mjs";

test("normalizes entry names and keeps the last duplicate", () => {
  expect(
    redactedEntriesToObject([
      ["X-Label", "first"],
      ["x-label", "last"],
    ]),
  ).toEqual({ "x-label": "last" });
});

test("keeps duplicate names redacted when any value is redacted", () => {
  expect(
    redactedEntriesToObject([
      ["Authorization", "[REDACTED]"],
      ["authorization", "public"],
    ]),
  ).toEqual({ authorization: "[REDACTED]" });
});
