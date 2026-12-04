import { expect, test, jest } from "@jest/globals";
import createAbortCleanup from "../../../../src/signals/lifecycle/abort/cleanup.mjs";

test("removes the registered abort listener", () => {
  const handler = jest.fn();
  const signal = { removeEventListener: jest.fn() };
  const cleanup = createAbortCleanup({ signal });
  cleanup.remove(handler);
  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", handler);
});

test("does nothing without a signal or handler", () => {
  const cleanupWithoutSignal = createAbortCleanup({});
  const signal = { removeEventListener: jest.fn() };
  const cleanupWithoutHandler = createAbortCleanup({ signal });
  expect(() => cleanupWithoutSignal.remove()).not.toThrow();
  expect(() => cleanupWithoutHandler.remove()).not.toThrow();
  expect(signal.removeEventListener).not.toHaveBeenCalled();
});

test("supports signals without a listener removal method", () => {
  const cleanup = createAbortCleanup({ signal: {} });
  expect(() => cleanup.remove(jest.fn())).not.toThrow();
});

test("reports rejected abort listener removal", () => {
  const signal = { removeEventListener: jest.fn(() => false) };
  const cleanup = createAbortCleanup({ signal });

  expect(() => cleanup.remove(jest.fn())).toThrow("signal rejected abort listener removal");
});
