import createBoundaryRedaction from "../../../../src/redact/text/boundary/redaction.mjs";

test("keeps the input and output unchanged when it fits the limit", () => {
  const boundary = createBoundaryRedaction("note", 10, 10);

  expect(boundary.input).toBe("note");
  expect(boundary.finish("note", { maxOutputLength: 10 })).toBe("note");
});

test("adds a truncation marker when the input exceeds the limit", () => {
  const boundary = createBoundaryRedaction("abcdefghij", 5, 5);

  expect(boundary.input).toBe("abcde");
  expect(boundary.finish("abcde", { maxOutputLength: 20 })).toBe("abcde[TRUNCATED]");
});

test("replaces a boundary JWT with the bounded redaction marker", () => {
  const boundary = createBoundaryRedaction("prefix eyJabcde.payload.signature", 13, 40);

  expect(boundary.finish(boundary.input, { maxOutputLength: 40 })).toBe("[REDACTED][TRUNCATED]");
});
