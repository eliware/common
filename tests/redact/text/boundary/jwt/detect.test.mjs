import detectBoundaryJwt from "../../../../../src/redact/text/boundary/jwt/detect.mjs";

test("leaves inputs alone when they fit within the output boundary", () => {
  expect(detectBoundaryJwt("plain text", 20, 20)).toMatchObject({
    output: "plain text",
    redacted: false,
    inputTruncated: false,
  });
});

test("reports truncation for a long input without a boundary JWT", () => {
  const result = detectBoundaryJwt("plain text beyond the output limit", 13, 40);
  expect(result.redacted).toBe(false);
  expect(result.inputTruncated).toBe(true);
  expect(result.output).toBe("plain text beyond the output limit");
});
