import finishBoundaryRedaction from "../../../../src/redact/text/boundary/finish.mjs";

test("adds the truncation marker to unfinished output", () => {
  expect(
    finishBoundaryRedaction("prefix", { redacted: false }, true, 20, { maxOutputLength: 30 }),
  ).toBe("prefix[TRUNCATED]");
});

test("replaces a boundary token with the redacted truncation marker", () => {
  expect(
    finishBoundaryRedaction(
      "prefix\u0000marker\u0000",
      { redacted: true, marker: "\u0000marker\u0000" },
      true,
      30,
      { maxOutputLength: 40 },
    ),
  ).toBe("prefix[REDACTED][TRUNCATED]");
});

test("keeps a redaction marker within a short output limit", () => {
  expect(
    finishBoundaryRedaction(
      "prefix\u0000marker\u0000",
      { redacted: true, marker: "\u0000marker\u0000" },
      true,
      20,
      { maxOutputLength: 20 },
    ),
  ).toBe("prefix[REDACTED]…");
});
