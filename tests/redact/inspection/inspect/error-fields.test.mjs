import inspectErrorFields from "../../../../src/redact/inspection/inspect/error-fields.mjs";

test("reads non-enumerable standard fields and omits an empty stack", () => {
  const error = new Error("failed");
  error.stack = "";

  expect(inspectErrorFields(error).fields).toEqual([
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

  expect(inspectErrorFields(error, 10).fields[0]).toEqual(["name", "CustomError"]);
  expect(reads).toBe(1);
});

test("omits enumerable fields beyond the inspected key limit", () => {
  const error = new Error("failed");
  Object.defineProperty(error, "name", { value: "CustomError", enumerable: true });

  expect(inspectErrorFields(error, 0).fields).toEqual([]);
});

test("selects bounded custom fields with standard Error fields", () => {
  const error = Object.assign(new Error("failed"), { detail: "visible", extra: "hidden" });
  const inspected = inspectErrorFields(error, 1);
  expect(inspected.fields).toEqual([["detail", "visible"]]);
  expect(inspected.truncated).toBe(true);
});

test("marks inspection failures without exposing partial fields", () => {
  const error = new Proxy(new Error("failed"), {
    ownKeys() {
      throw Error("blocked");
    },
  });
  expect(inspectErrorFields(error)).toMatchObject({ fields: [], failed: true, truncated: false });
});

test("marks standard fields that exceed the field limit", () => {
  const inspected = inspectErrorFields(new Error("failed"), 0);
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
  const inspected = inspectErrorFields(error, 1);
  expect(inspected.fields).toContainEqual(["name", "CustomError"]);
  expect(inspected.truncated).toBe(true);
  expect(reads).toBe(0);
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
