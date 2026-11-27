import prepareBoundaryInput from "../../../../src/redact/text/boundary/input.mjs";

test("normalizes input text and its output limit", () => {
  expect(prepareBoundaryInput(42, 7.9)).toEqual({ input: "42", maxLength: 7 });
  expect(prepareBoundaryInput(null, Number.NaN)).toEqual({ input: "", maxLength: 10000 });
});
