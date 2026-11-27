import serializeArray from "../../../../src/redact/serialization/serialize/array.mjs";

const limits = { maxArray: 1 };
const serializeChild = (value) => value;

test("serializes retained array entries and marks omitted entries", () => {
  expect(serializeArray(["first", "second"], {}, limits, new WeakSet(), 0, serializeChild)).toEqual(
    ["first", "[TRUNCATED]"],
  );
});

test("preserves holes in serialized arrays", () => {
  const input = [];
  input.length = 1;
  const output = serializeArray(input, {}, { maxArray: 2 }, new WeakSet(), 0, serializeChild);
  expect(Object.hasOwn(output, 0)).toBe(false);
});
