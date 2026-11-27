import { jest } from "@jest/globals";
import aggregateCleanup from "../../../../src/signals/lifecycle/abort/aggregate-cleanup.mjs";

test("runs both cleanup steps", () => {
  const removeAbortListener = jest.fn();
  const removeHandlers = jest.fn();
  aggregateCleanup(removeAbortListener, removeHandlers);
  expect(removeAbortListener).toHaveBeenCalledTimes(1);
  expect(removeHandlers).toHaveBeenCalledTimes(1);
});

test("preserves the first failure after attempting both cleanup steps", () => {
  const firstError = Error("abort cleanup");
  const removeAbortListener = jest.fn(() => {
    throw firstError;
  });
  const removeHandlers = jest.fn(() => {
    throw Error("handler cleanup");
  });
  expect(() => aggregateCleanup(removeAbortListener, removeHandlers)).toThrow(firstError);
  expect(removeHandlers).toHaveBeenCalledTimes(1);
});
