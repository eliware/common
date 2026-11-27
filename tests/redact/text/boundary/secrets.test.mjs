import prepareBoundarySecrets from "../../../../src/redact/text/boundary/secrets.mjs";

test("normalizes secrets and reports the longest lookahead", () => {
  expect(prepareBoundarySecrets(["a", 123])).toEqual({ secrets: ["a", "123"], lookahead: 3 });
});

test("accepts one secret string and empty secret lists", () => {
  expect(prepareBoundarySecrets("secret")).toEqual({ secrets: ["secret"], lookahead: 6 });
  expect(prepareBoundarySecrets(undefined)).toEqual({ secrets: [], lookahead: 0 });
});

test("limits the number and combined size of configured secrets", () => {
  expect(() => prepareBoundarySecrets(Array(101).fill(""))).toThrow(
    "secrets must contain no more than 100 values",
  );
  expect(() => prepareBoundarySecrets(["x".repeat(10_001)])).toThrow(
    "secrets must contain no more than 10000 total characters",
  );
});
