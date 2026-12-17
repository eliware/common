import { expect, test, jest } from "@jest/globals";
import createAbortCoordination from "../../../../src/signals/lifecycle/abort/coordination.mjs";

test("coordinates abort events with process handler cleanup", () => {
  const controller = new AbortController();
  const removeHandlers = jest.fn();
  const coordination = createAbortCoordination({
    signal: controller.signal,
    removeHandlers,
  });

  coordination.attach();
  controller.abort();

  expect(removeHandlers).toHaveBeenCalledTimes(1);
  expect(coordination.getRemoved()).toBe(true);
});

test("removes a listener installed after a synchronous abort", () => {
  const listeners = new Set();
  const signal = {
    aborted: false,
    addEventListener: (_event, listener) => {
      listener();
      listeners.add(listener);
    },
    removeEventListener: (_event, listener) => listeners.delete(listener),
  };
  const removeHandlers = jest.fn();
  const coordination = createAbortCoordination({ signal, removeHandlers });

  coordination.attach();

  expect(listeners.size).toBe(0);
  expect(removeHandlers).toHaveBeenCalledTimes(1);
  expect(coordination.getRemoved()).toBe(true);
});

test("cleans up an already aborted signal during attachment", () => {
  const removeHandlers = jest.fn();
  const coordination = createAbortCoordination({ signal: { aborted: true }, removeHandlers });
  coordination.attach();
  expect(removeHandlers).toHaveBeenCalledTimes(1);
  expect(coordination.getRemoved()).toBe(true);
});
