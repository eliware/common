import serializeObject from "../../../../src/redact/serialization/serialize/object.mjs";

test("serializes values and redacts sensitive keys", () => {
  const policy = { keys: new Set(["token"]), marker: "[REDACTED]" };
  expect(
    serializeObject(
      { token: "secret", count: 2 },
      policy,
      { maxKeys: 5 },
      new WeakSet(),
      0,
      (value) => value,
    ),
  ).toEqual({
    token: "[REDACTED]",
    count: 2,
  });
});

test("adds a truncation marker when the key limit omits entries", () => {
  expect(
    serializeObject(
      { first: 1, second: 2 },
      { keys: new Set(), marker: "[REDACTED]" },
      { maxKeys: 1 },
      new WeakSet(),
      0,
      (value) => value,
    ),
  ).toEqual({
    first: 1,
    __truncated: "[TRUNCATED]",
  });
});
