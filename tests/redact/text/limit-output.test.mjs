import limitOutput from "../../../src/redact/text/limit-output.mjs";

test("uses the default output limit for non-finite values", () => {
  expect(limitOutput("x".repeat(10001), Number.NaN)).toHaveLength(10000);
});

test("keeps output within a finite fractional limit", () => {
  expect(limitOutput("x".repeat(30), 15.9)).toHaveLength(15);
});
