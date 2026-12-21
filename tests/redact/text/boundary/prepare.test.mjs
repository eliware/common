import prepareBoundaryRedaction from "../../../../src/redact/text/boundary/prepare.mjs";

test("prepares the input, normalized secrets, and processing lookahead", () => {
  const prepared = prepareBoundaryRedaction(42, { maxOutputLength: 8, secrets: ["a", 123] });
  expect(prepared.secrets).toEqual(["a", "123"]);
  expect(prepared.processingLimit).toBe(16);
  expect(prepared.boundary.input).toBe("42");
});

test("uses the default maximum string length when the option is invalid", () => {
  const prepared = prepareBoundaryRedaction("value", { maxOutputLength: Infinity });
  expect(prepared.processingLimit).toBe(10008);
  expect(prepared.boundary.input).toBe("value");
});
