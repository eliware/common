import selectArrayEntries from "../../../../../src/redact/serialization/serialize/array/selection.mjs";

test("bounds the retained array length", () => {
  expect(selectArrayEntries(["first", "second"], 1)).toEqual({
    retained: 1,
    indices: [0],
    truncated: true,
  });
});

test("selects only own array indices and preserves holes", () => {
  const input = [];
  input.length = 3;
  input[2] = "last";

  expect(selectArrayEntries(input, 3)).toEqual({
    retained: 3,
    indices: [2],
    truncated: false,
  });
});
