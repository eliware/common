import dispatchRedaction from "../../../../src/redact/structured/redact/dispatch.mjs";

const policy = { keys: new Set(["secret"]), marker: "[REDACTED]" };
const limits = { maxKeys: 10, maxArray: 10 };
const redactChild = (value) => value;

test("dispatches errors, arrays, and objects", () => {
  const error = dispatchRedaction(
    new Error("failure"),
    { isError: true },
    policy,
    limits,
    redactChild,
  );
  expect(error).toMatchObject({ message: "failure" });
  expect(dispatchRedaction([1, 2], { isArray: true }, policy, limits, redactChild)).toEqual([1, 2]);
  expect(dispatchRedaction({ secret: "value" }, {}, policy, limits, redactChild)).toEqual({
    secret: "[REDACTED]",
  });
});
