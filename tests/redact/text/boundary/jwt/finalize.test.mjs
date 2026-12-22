import finalizeBoundaryJwt from "../../../../../src/redact/text/boundary/jwt/finalize.mjs";

test("skips output without a new boundary JWT", () => {
  const options = { maxOutputLength: 100 };
  expect(finalizeBoundaryJwt("plain", { redacted: false }, 50, options)).toBeUndefined();
  expect(finalizeBoundaryJwt("plain[TRUNCATED]", { redacted: false }, 50, options)).toBeUndefined();
  expect(finalizeBoundaryJwt("plain", { redacted: true }, 50, options)).toBeUndefined();
});

test("redacts a JWT at the transformed output boundary", () => {
  const output = "prefix eyJabcde.payload.signature[TRUNCATED]";
  const result = finalizeBoundaryJwt(output, { redacted: false }, 20, { maxOutputLength: 40 });
  expect(result).toContain("[REDACTED]");
  expect(result).not.toContain("eyJabcde");
});
