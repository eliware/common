import prepareBoundaryScanInput from "../../../../src/redact/text/boundary/scan-input.mjs";

test("keeps inputs inside the output boundary unchanged", () => {
  expect(prepareBoundaryScanInput("plain text", 20, 15)).toEqual({
    inputTruncated: false,
    value: "plain text",
    inputContinues: false,
  });
});

test("selects a bounded scan window for long input", () => {
  expect(prepareBoundaryScanInput("prefix eyJabcde.payload.signature", 13, 20)).toEqual({
    inputTruncated: true,
    value: "prefix eyJabcde.payl",
    inputContinues: true,
  });
});
