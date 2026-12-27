import redactArray from "../../../../../src/redact/structured/redact/array.mjs";
import redactArrayProperties from "../../../../../src/redact/structured/redact/array/properties.mjs";
import normalizePolicy from "../../../../../src/redact/policy/normalize-policy.mjs";
import { DEFAULT_LIMITS } from "../../../../../src/redact/limits/default-limits.mjs";

const redactChild = (value) => value;

test("copies inspected extra properties to the output", () => {
  const input = [];
  input.label = "visible";
  const output = [];
  const result = redactArrayProperties(
    input,
    output,
    normalizePolicy(),
    DEFAULT_LIMITS,
    0,
    redactChild,
  );
  expect(result.truncated).toBe(false);
  expect(output.label).toBe("visible");
});

test("skips non-enumerable and function-valued extra properties", () => {
  const input = [];
  Object.defineProperty(input, "hidden", { value: "hidden", enumerable: false });
  input.callback = () => "ignored";
  Object.defineProperty(input, "computed", {
    enumerable: true,
    get: () => () => "ignored",
  });
  const output = [];

  const result = redactArrayProperties(
    input,
    output,
    normalizePolicy(),
    DEFAULT_LIMITS,
    0,
    redactChild,
  );

  expect(result.truncated).toBe(false);
  expect(output.hidden).toBeUndefined();
  expect(output.callback).toBeUndefined();
  expect(output.computed).toBeUndefined();
});

test("shares maxKeys between retained indices and extra properties", () => {
  const input = ["first", "second", "third"];
  input.label = "extra";
  const output = redactArray(
    input,
    normalizePolicy(),
    { ...DEFAULT_LIMITS, maxKeys: 2 },
    redactChild,
  );

  expect(output[0]).toBe("first");
  expect(output[1]).toBe("second");
  expect(output[2]).toBe("[TRUNCATED]");
  expect(output.label).toBeUndefined();
});

test("keeps retained indices when extra-property enumeration fails", () => {
  const input = new Proxy(["retained"], {
    ownKeys() {
      throw new Error("blocked");
    },
  });

  expect(redactArray(input, normalizePolicy(), DEFAULT_LIMITS, redactChild)).toEqual([
    "retained",
    "[TRUNCATED]",
  ]);
});

test("keeps retained indices when key lookahead fails", () => {
  const input = new Proxy(["retained", "omitted"], {
    ownKeys() {
      throw new Error("blocked");
    },
  });

  const output = redactArray(
    input,
    normalizePolicy(),
    { ...DEFAULT_LIMITS, maxKeys: 1 },
    redactChild,
  );

  expect(output).toHaveLength(2);
  expect(output[0]).toBe("retained");
  expect(output[1]).toBe("[TRUNCATED]");
});

test("marks array properties truncated when their descriptor cannot be read", () => {
  const input = new Proxy([], {
    ownKeys() {
      return ["length", "label"];
    },
    getOwnPropertyDescriptor(target, key) {
      if (key === "length") return Reflect.getOwnPropertyDescriptor(target, key);
      throw new Error("blocked");
    },
  });

  expect(redactArray(input, normalizePolicy(), DEFAULT_LIMITS, redactChild)).toEqual([
    "[TRUNCATED]",
  ]);
});

test("redacts a sensitive property without reading its getter", () => {
  let reads = 0;
  const input = [];
  Object.defineProperty(input, "token", {
    enumerable: true,
    get() {
      reads++;
      throw new Error("should not read a sensitive value");
    },
  });

  expect(redactArray(input, normalizePolicy(), DEFAULT_LIMITS, redactChild).token).toBe(
    "[REDACTED]",
  );
  expect(reads).toBe(0);
});

test("omits a sensitive getter without reading it when maxKeys is exhausted", () => {
  let reads = 0;
  const input = [];
  Object.defineProperty(input, "token", {
    enumerable: true,
    get() {
      reads++;
      throw new Error("should not read an omitted value");
    },
  });

  const output = redactArray(
    input,
    normalizePolicy(),
    { ...DEFAULT_LIMITS, maxKeys: 0 },
    redactChild,
  );

  expect(output.token).toBeUndefined();
  expect(output).toEqual(["[TRUNCATED]"]);
  expect(reads).toBe(0);
});

test("omits sensitive extra properties after retained indices reach maxKeys", () => {
  const input = ["visible"];
  input.token = "secret";

  const output = redactArray(
    input,
    normalizePolicy(),
    { ...DEFAULT_LIMITS, maxKeys: 1 },
    redactChild,
  );

  expect(output[0]).toBe("visible");
  expect(output.token).toBeUndefined();
  expect(output[1]).toBe("[TRUNCATED]");
});
