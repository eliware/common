import { jest } from "@jest/globals";
import createChildLoggerWrapper from "../../../src/log/child/wrapper.mjs";

test("wraps child loggers with the configured level patch", () => {
  const child = { levels: { info: 0 } };
  const parent = {};
  const original = jest.fn(function (options) {
    expect(this).toBe(parent);
    return { ...child, options };
  });
  const patch = jest.fn((logger) => ({ ...logger, patched: true }));
  const wrapped = createChildLoggerWrapper(original, parent, patch);
  expect(wrapped({ requestId: "r1" })).toMatchObject({
    options: { requestId: "r1" },
    patched: true,
  });
  expect(patch).toHaveBeenCalledTimes(1);
});
