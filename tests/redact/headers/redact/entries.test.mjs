import redactEntries from "../../../../src/redact/headers/redact/entries.mjs";

test("keeps valid redactions beside malformed array pairs", () => {
  expect(
    redactEntries(
      [["authorization", "secret"], ["missing-value"], ["accept", "json"]],
      "array",
      {},
    ),
  ).toEqual([
    ["authorization", "[REDACTED]"],
    ["accept", "json"],
  ]);
});

test("normalizes entry names and keeps the last duplicate", () => {
  expect(
    redactEntries(
      [
        ["Authorization", "first secret"],
        ["authorization", "second secret"],
      ],
      "entries",
      {},
    ),
  ).toEqual({ authorization: "[REDACTED]" });
});

test("returns no entries when the source iterator throws", () => {
  const entries = {
    [Symbol.iterator]() {
      throw new Error("blocked");
    },
  };

  expect(redactEntries(entries, "array", {})).toEqual([]);
});
