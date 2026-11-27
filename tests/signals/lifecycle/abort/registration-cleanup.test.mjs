import { jest } from "@jest/globals";
import createRegistrationCleanup from "../../../../src/signals/lifecycle/abort/registration-cleanup.mjs";

test("cleans up the abort listener and process handlers", () => {
  const removeAbortListener = jest.fn();
  const removeHandlers = jest.fn();
  const cleanup = createRegistrationCleanup({
    removeAbortListener,
    removeHandlers,
  });
  cleanup();
  expect(removeAbortListener).toHaveBeenCalledTimes(1);
  expect(removeHandlers).toHaveBeenCalledTimes(1);
  expect(cleanup.getRemoved()).toBe(true);
});

test("attempts process cleanup when abort cleanup fails", () => {
  const error = Error("abort cleanup");
  const removeAbortListener = jest.fn(() => {
    throw error;
  });
  const removeHandlers = jest.fn();
  const cleanup = createRegistrationCleanup({
    removeAbortListener,
    removeHandlers,
  });
  expect(cleanup).toThrow(error);
  expect(removeHandlers).toHaveBeenCalledTimes(1);
  expect(cleanup.getRemoved()).toBe(false);
});
