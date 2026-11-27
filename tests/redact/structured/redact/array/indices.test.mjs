import redactArrayIndices from "../../../../../src/redact/structured/redact/array/indices.mjs";
import normalizePolicy from "../../../../../src/redact/policy/normalize-policy.mjs";
import { DEFAULT_LIMITS } from "../../../../../src/redact/limits/default-limits.mjs";

const redactChild = (value) => value;

test("redacts indices named by the sensitive-key policy", () => {
  expect(
    redactArrayIndices(["secret"], normalizePolicy({ keys: ["0"] }), DEFAULT_LIMITS, redactChild)
      .items,
  ).toEqual(["[REDACTED]"]);
});

test("preserves sparse holes without reading inherited values", () => {
  const prototype = Object.create(Array.prototype, {
    0: { value: "inherited-secret", enumerable: true },
  });
  const input = [];
  input.length = 1;
  Object.setPrototypeOf(input, prototype);
  const result = redactArrayIndices(input, normalizePolicy(), DEFAULT_LIMITS, redactChild);
  expect(Object.hasOwn(result.items, 0)).toBe(false);
  expect(0 in result.items).toBe(false);
});

test("limits retained indices by maxArray and maxKeys", () => {
  const bounded = redactArrayIndices(
    ["first", "second"],
    normalizePolicy(),
    { ...DEFAULT_LIMITS, maxArray: 1 },
    redactChild,
  );
  expect(bounded.items).toEqual(["first"]);
  expect(bounded.truncated).toBe(true);
  expect(
    redactArrayIndices(
      ["first", "second"],
      normalizePolicy(),
      { ...DEFAULT_LIMITS, maxKeys: 1 },
      redactChild,
    ).items,
  ).toEqual(["first"]);
});

test("does not inspect indices beyond maxKeys", () => {
  let checked = 0;
  const input = new Proxy(["first", "omitted", "secret"], {
    getOwnPropertyDescriptor(target, key) {
      if (key === "1" || key === "2") checked++;
      return Reflect.getOwnPropertyDescriptor(target, key);
    },
  });
  const result = redactArrayIndices(
    input,
    normalizePolicy({ keys: ["2"] }),
    { ...DEFAULT_LIMITS, maxKeys: 1 },
    redactChild,
  );
  expect(result.items).toEqual(["first"]);
  expect(result.truncated).toBe(true);
  expect(checked).toBe(0);
});

test("bounds sensitive index markers by maxKeys", () => {
  const input = Array.from({ length: 100 }, (_, index) => `value-${index}`);
  const result = redactArrayIndices(
    input,
    normalizePolicy({ keys: input.map((_, index) => String(index)) }),
    { ...DEFAULT_LIMITS, maxKeys: 2 },
    redactChild,
  );
  expect(result.items).toEqual(["[REDACTED]", "[REDACTED]"]);
  expect(result.truncated).toBe(true);
});
