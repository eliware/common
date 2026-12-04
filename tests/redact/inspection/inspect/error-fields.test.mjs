import inspectErrorFields from "../../../../src/redact/inspection/inspect/error-fields.mjs";

test("selects standard fields with default limits", () => {
  const inspected = inspectErrorFields(new Error("failed"));
  expect(inspected.fields).toContainEqual(["name", "Error"]);
  expect(inspected.fields).toContainEqual(["message", "failed"]);
});

test("selects bounded custom fields with standard Error fields", () => {
  const error = Object.assign(new Error("failed"), { detail: "visible", extra: "hidden" });
  const inspected = inspectErrorFields(error, 1);
  expect(inspected.fields).toEqual([["detail", "visible"]]);
  expect(inspected.truncated).toBe(true);
});

test("preserves readable diagnostics when a standard field getter throws", () => {
  const error = Object.assign(new Error("failure"), { detail: "visible" });
  Object.defineProperty(error, "name", {
    configurable: true,
    get() {
      throw new Error("blocked");
    },
  });
  const inspected = inspectErrorFields(error, 10);
  expect(inspected.fields).toContainEqual(["message", "failure"]);
  expect(inspected.fields).toContainEqual(["detail", "visible"]);
  expect(inspected.truncated).toBe(true);
});
