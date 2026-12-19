import serializeValue from "../../../../src/redact/serialization/serialize/dispatch.mjs";

const policy = { keys: new Set(["secret"]), marker: "[REDACTED]" };
const limits = { maxKeys: 10, maxArray: 10 };
const serialize = (value) => value;

test("dispatches buffers, errors, arrays, and objects", () => {
  expect(serializeValue(Buffer.from("abc"), policy, limits)).toBe("[Buffer length=3]");
  expect(
    serializeValue(new Error("failure"), policy, limits, new WeakSet(), 0, serialize),
  ).toMatchObject({
    message: "failure",
  });
  expect(serializeValue([1, 2], policy, limits, new WeakSet(), 0, serialize)).toEqual([1, 2]);
  expect(serializeValue({ secret: "value" }, policy, limits, new WeakSet(), 0, serialize)).toEqual({
    secret: "[REDACTED]",
  });
});
