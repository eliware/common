import inspectErrorProperties from "../../../../../src/redact/inspection/inspect/properties-from-error.mjs";
import selectStandardErrorFields from "../../../../../src/redact/inspection/inspect/standard/fields.mjs";

function select(error, maxKeys = Infinity, shouldSkipValue = () => false) {
  const inspected = inspectErrorProperties(error, maxKeys, shouldSkipValue);
  return selectStandardErrorFields(error, inspected, maxKeys, shouldSkipValue);
}

test("selects non-enumerable standard fields and omits an empty stack", () => {
  const error = new Error("failed");
  error.stack = "";

  expect(select(error).fields).toEqual([
    ["name", "Error"],
    ["message", "failed"],
  ]);
});

test("uses inspected values for enumerable fields without reading them again", () => {
  const error = new Error("failed");
  error.stack = "stack";
  let reads = 0;
  Object.defineProperty(error, "name", {
    enumerable: true,
    get() {
      reads++;
      return "CustomError";
    },
  });

  expect(select(error, 10).fields[0]).toEqual(["name", "CustomError"]);
  expect(reads).toBe(1);
});

test("omits enumerable fields beyond the inspected key limit", () => {
  const error = new Error("failed");
  Object.defineProperty(error, "name", { value: "CustomError", enumerable: true });

  expect(select(error, 0).fields).toEqual([]);
});

test("marks standard fields that exceed the field limit", () => {
  const inspected = select(new Error("failed"), 0);
  expect(inspected.fields).toEqual([]);
  expect(inspected.truncated).toBe(true);
});

test("does not read an enumerable standard field beyond the inspected limit", () => {
  const error = new Error("failed");
  let reads = 0;
  delete error.message;
  Object.defineProperty(error, "name", { value: "CustomError", enumerable: true });
  Object.defineProperty(error, "message", {
    enumerable: true,
    get() {
      reads++;
      throw new Error("blocked");
    },
  });
  const inspected = select(error, 1);
  expect(inspected.fields).toContainEqual(["name", "CustomError"]);
  expect(inspected.truncated).toBe(true);
  expect(reads).toBe(0);
});
