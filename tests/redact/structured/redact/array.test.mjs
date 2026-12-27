import redactArray from "../../../../src/redact/structured/redact/array.mjs";
import normalizePolicy from "../../../../src/redact/policy/normalize-policy.mjs";
import { DEFAULT_LIMITS } from "../../../../src/redact/limits/default-limits.mjs";

const redactChild = (value) => value;

test("does not call overridable array methods", () => {
  const input = ["value"];
  input.slice = () => {
    throw new Error("overridden slice");
  };
  input.map = () => {
    throw new Error("overridden map");
  };

  expect(redactArray(input, normalizePolicy(), DEFAULT_LIMITS, redactChild)).toEqual(["value"]);
});

test("adds the truncation marker without calling an own push property", () => {
  const input = ["retained", "omitted"];
  input.push = "value";

  const output = redactArray(
    input,
    normalizePolicy(),
    { ...DEFAULT_LIMITS, maxArray: 1 },
    redactChild,
  );

  expect(output[0]).toBe("retained");
  expect(output[1]).toBe("[TRUNCATED]");
  expect(output.push).toBe("value");
});

test("returns an empty array when an array item read fails", () => {
  const input = new Proxy(["value"], {
    get(target, key, receiver) {
      if (key === "0") throw new Error("blocked");
      return Reflect.get(target, key, receiver);
    },
  });

  expect(redactArray(input, normalizePolicy(), DEFAULT_LIMITS, redactChild)).toEqual([]);
});
