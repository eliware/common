import { jest } from "@jest/globals";
import createSafeLogger from "../../../src/signals/lifecycle/logging.mjs";

test("forwards logger calls", () => {
  const logger = { debug: jest.fn() };
  createSafeLogger(logger)("debug", "message", { value: 1 });
  expect(logger.debug).toHaveBeenCalledWith("message", { value: 1 });
});

test("swallows logger failures", () => {
  const logger = {
    error: jest.fn(() => {
      throw Error("failed");
    }),
  };
  expect(() => createSafeLogger(logger)("error", "message")).not.toThrow();
});
