import valueDiagnostic from "../../../src/errors/logging/value-diagnostic.mjs";

test("returns only the value type", () => {
  expect(valueDiagnostic("secret value")).toEqual({ type: "string" });
});
