import { jest } from "@jest/globals";
import createRegistrationCleanup from "../../../../src/signals/lifecycle/abort/registration-cleanup.mjs";

test("cleans up the abort listener and process handlers", () => {
  const abortHandler = jest.fn();
  const abortCleanup = { remove: jest.fn() };
  const removeHandlers = jest.fn();
  const cleanup = createRegistrationCleanup({
    abortCleanup,
    getAbortHandler: () => abortHandler,
    removeHandlers,
  });
  cleanup();
  expect(abortCleanup.remove).toHaveBeenCalledWith(abortHandler);
  expect(removeHandlers).toHaveBeenCalledTimes(1);
});

test("attempts process cleanup when abort cleanup fails", () => {
  const error = Error("abort cleanup");
  const abortCleanup = {
    remove: jest.fn(() => {
      throw error;
    }),
  };
  const removeHandlers = jest.fn();
  const cleanup = createRegistrationCleanup({
    abortCleanup,
    getAbortHandler: jest.fn(),
    removeHandlers,
  });
  expect(cleanup).toThrow(error);
  expect(removeHandlers).toHaveBeenCalledTimes(1);
});
