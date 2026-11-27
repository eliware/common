import normalizeOutputLimit from "../../../../src/redact/limits/normalize/output-limit.mjs";

test("normalizes finite limits to nonnegative integers", () => {
  expect(normalizeOutputLimit(12.9)).toBe(12);
  expect(normalizeOutputLimit(-4)).toBe(0);
});

test("uses the default limit for missing and non-finite values", () => {
  expect(normalizeOutputLimit(undefined)).toBe(10000);
  expect(normalizeOutputLimit(Number.NaN)).toBe(10000);
  expect(normalizeOutputLimit(Infinity)).toBe(10000);
});
