import inspectErrorFields from "../../../../../src/redact/inspection/inspect/error/fields.mjs";

test("assembles standard and custom error fields", () => {
  const error = Object.assign(new Error("failed"), { detail: "visible" });
  const result = inspectErrorFields(error);

  expect(result.failed).toBe(false);
  expect(result.fields).toContainEqual(["message", "failed"]);
  expect(result.fields).toContainEqual(["detail", "visible"]);
});

test("reports truncation when the key limit omits an error field", () => {
  const error = Object.assign(new Error("failed"), { detail: "visible" });
  const result = inspectErrorFields(error, 1);

  expect(result.truncated).toBe(true);
});
