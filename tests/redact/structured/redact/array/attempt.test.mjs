import attemptArrayOperation from "../../../../../src/redact/structured/redact/array/attempt.mjs";

test("returns successful array operation results", () => {
  expect(
    attemptArrayOperation(
      () => ["value"],
      () => [],
    ),
  ).toEqual({
    value: ["value"],
    failed: false,
  });
});

test("returns a fallback after an array operation fails", () => {
  expect(
    attemptArrayOperation(
      () => {
        throw Error("blocked");
      },
      () => [],
    ),
  ).toEqual({
    value: [],
    failed: true,
  });
});
