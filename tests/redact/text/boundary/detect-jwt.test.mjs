import detectBoundaryJwt from "../../../../src/redact/text/boundary/detect-jwt.mjs";

test("leaves inputs alone when they fit within the output boundary", () => {
  expect(detectBoundaryJwt("plain text", 20, 20)).toMatchObject({
    output: "plain text",
    redacted: false,
    inputTruncated: false,
  });
});

test("redacts a token that crosses the output boundary", () => {
  const result = detectBoundaryJwt("prefix eyJabcde.payload.signature", 13, 40);
  expect(result.redacted).toBe(true);
  expect(result.inputTruncated).toBe(true);
  expect(result.output).toContain(result.marker);
});
