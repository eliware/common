import detectBoundaryJwt from "../../../../../src/redact/text/boundary/jwt/detect.mjs";

test("detects JWT matches that cross the output boundary", () => {
  expect(detectBoundaryJwt("prefix eyJabcde.payload.signature", 13, 40)).toMatchObject({
    redacted: true,
    inputTruncated: true,
  });
});

test("ignores JWT matches that start beyond the output boundary", () => {
  expect(detectBoundaryJwt("prefix eyJabcde.payload.signature", 7, 40)).toMatchObject({
    redacted: false,
    inputTruncated: true,
  });
});

test("ignores a partial JWT that ends before the output boundary", () => {
  expect(detectBoundaryJwt("prefix eyJabcde trailing text beyond", 20, 22)).toMatchObject({
    redacted: false,
    inputTruncated: true,
  });
});

test("redacts an incomplete JWT that reaches the scan boundary", () => {
  expect(detectBoundaryJwt("prefix eyJabcde.payload", 20, 20)).toMatchObject({
    redacted: true,
    inputTruncated: true,
  });
});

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
