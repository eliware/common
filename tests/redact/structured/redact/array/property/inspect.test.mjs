import inspectArrayProperties from "../../../../../../src/redact/structured/redact/array/property/inspect.mjs";
import normalizePolicy from "../../../../../../src/redact/policy/normalize-policy.mjs";
import { DEFAULT_LIMITS } from "../../../../../../src/redact/limits/default-limits.mjs";

test("inspects enumerable extra properties without reading data values through a proxy", () => {
  const input = new Proxy([], {
    get(target, key, receiver) {
      if (key === "label") return "uninspected";
      return Reflect.get(target, key, receiver);
    },
  });
  input.label = "inspected";

  expect(inspectArrayProperties(input, normalizePolicy(), DEFAULT_LIMITS, 0)).toEqual({
    properties: [{ key: "label", propertyValue: "inspected", sensitive: false }],
    truncated: false,
  });
});

test("does not read sensitive property values", () => {
  const input = [];
  Object.defineProperty(input, "token", {
    enumerable: true,
    get() {
      throw new Error("sensitive value was read");
    },
  });

  expect(
    inspectArrayProperties(input, normalizePolicy({ keys: ["token"] }), DEFAULT_LIMITS, 0),
  ).toEqual({
    properties: [{ key: "token", propertyValue: undefined, sensitive: true }],
    truncated: false,
  });
});

test("marks results truncated when key inspection fails", () => {
  const input = new Proxy([], {
    ownKeys() {
      throw new Error("blocked");
    },
  });

  expect(inspectArrayProperties(input, normalizePolicy(), DEFAULT_LIMITS, 0)).toEqual({
    properties: [],
    truncated: true,
  });
});

test("marks results truncated when the key limit omits a property", () => {
  const input = [];
  input.first = "one";
  input.second = "two";

  const inspection = inspectArrayProperties(
    input,
    normalizePolicy(),
    { ...DEFAULT_LIMITS, maxKeys: 1 },
    0,
  );

  expect(inspection.properties).toHaveLength(1);
  expect(inspection.truncated).toBe(true);
});

test("does not count omitted functions against the key limit", () => {
  const input = [];
  input.skip = () => {};
  input.keep = "visible";
  expect(
    inspectArrayProperties(input, normalizePolicy(), { ...DEFAULT_LIMITS, maxKeys: 1 }, 0),
  ).toEqual({
    properties: [{ key: "keep", propertyValue: "visible", sensitive: false }],
    truncated: false,
  });
});
