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

test("returns no entries when the source iterator throws", () => {
  const entries = {
    [Symbol.iterator]() {
      throw new Error("blocked");
    },
  };

  expect(redactEntries(entries, "array", {})).toEqual([]);
});

test("returns no partial entries when a pair cannot be read", () => {
  const pair = new Proxy(["accept", "json"], {
    get(target, key, receiver) {
      if (key === "1") throw new Error("blocked");
      return Reflect.get(target, key, receiver);
    },
  });
  expect(redactEntries([["authorization", "secret"], pair], "entries", {})).toEqual({});
});

test("returns no partial entries when a pair changes during inspection", () => {
  let reads = 0;
  const pair = new Proxy(["accept", "json"], {
    get(target, key, receiver) {
      if (key === "0" && ++reads > 1) throw new Error("blocked");
      return Reflect.get(target, key, receiver);
    },
  });
  expect(redactEntries([["authorization", "secret"], pair], "array", {})).toEqual([]);
});

test("converts valid entries to a lowercase object", () => {
  expect(redactEntries([["Accept", "json"]], "entries", {})).toEqual({ accept: "json" });
});
