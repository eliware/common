import serializeArray from "../../../../src/redact/serialization/serialize/array.mjs";

const limits = { maxArray: 1 };
const serializeChild = (value) => value;

test("serializes retained array entries and marks omitted entries", () => {
  expect(serializeArray(["first", "second"], {}, limits, new WeakSet(), 0, serializeChild)).toEqual(
    ["first", "[TRUNCATED]"],
  );
});
