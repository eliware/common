import createArrayResult from "../../../../../src/redact/structured/redact/array/result.mjs";

test("adds a truncation marker to the built array", () => {
  expect(createArrayResult(() => ({ items: ["kept"], truncated: true }))).toEqual([
    "kept",
    "[TRUNCATED]",
  ]);
});

test("returns an empty array when result building fails", () => {
  expect(
    createArrayResult(() => {
      throw Error("blocked");
    }),
  ).toEqual([]);
});
