import inspectStandardErrorField from "../../../../../src/redact/inspection/inspect/standard/field.mjs";

test("reads a standard error field", () => {
  expect(inspectStandardErrorField(new Error("failed"), "message")).toEqual({
    value: "failed",
    failed: false,
  });
});

test("reports a standard error field getter failure", () => {
  const error = new Error("failed");
  Object.defineProperty(error, "name", {
    get() {
      throw new Error("blocked");
    },
  });

  expect(inspectStandardErrorField(error, "name")).toEqual({ value: undefined, failed: true });
});
