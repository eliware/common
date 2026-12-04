import formatTruncatedOutput from "../../../src/redact/text/truncation-marker.mjs";

test("reserves output space for the truncation marker", () => {
  expect(formatTruncatedOutput("x".repeat(30), 15)).toBe("xxxx[TRUNCATED]");
});

test("uses an ellipsis or an empty string for small limits", () => {
  expect(formatTruncatedOutput("long text", 5)).toBe("…");
  expect(formatTruncatedOutput("long text", 0)).toBe("");
});
