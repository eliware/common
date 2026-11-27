import { jest } from "@jest/globals";
import createChildLoggerWrapper from "../../src/log/child-logger.mjs";
import patchLoggerLevels from "../../src/log/logger-levels.mjs";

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

test("wraps primitive metadata on child loggers", () => {
  const child = {
    levels: { info: 0 },
    info(message, meta) {
      this.received = { message, meta };
      return this;
    },
  };
  const logger = { levels: { info: 0 }, child: () => child, info() {} };
  const wrappedChild = patchLoggerLevels(logger).child({ requestId: "r1" });
  expect(wrappedChild.info("message", 42).received).toEqual({
    message: "message",
    meta: { value: 42 },
  });
});

test("preserves child context for detached level methods", () => {
  const child = {
    levels: { info: 0 },
    info(message, meta) {
      return { owner: this, message, meta };
    },
  };
  const logger = { levels: { info: 0 }, child: () => child, info() {} };
  const detached = patchLoggerLevels(logger).child({}).info;
  expect(detached("message", 42).owner).toBe(child);
});
