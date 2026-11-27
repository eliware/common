import { expect, test, jest } from "@jest/globals";
import createAbortListener from "../../../../src/signals/lifecycle/abort/listener.mjs";

test("attaches the abort handler once", () => {
  const signal = { aborted: false, addEventListener: jest.fn() };
  const onAbort = jest.fn();
  const listener = createAbortListener({ signal, onAbort });
  listener.attach();
  expect(signal.addEventListener).toHaveBeenCalledWith("abort", onAbort, { once: true });
  expect(listener.getHandler()).toBe(onAbort);
});

test("runs the handler when the signal is already aborted", () => {
  const onAbort = jest.fn();
  const listener = createAbortListener({ signal: { aborted: true }, onAbort });
  listener.attach();
  expect(onAbort).toHaveBeenCalledTimes(1);
  expect(listener.getHandler()).toBeUndefined();
});

test("does nothing when no signal is set", () => {
  const onAbort = jest.fn();
  const listener = createAbortListener({ onAbort });
  expect(() => listener.attach()).not.toThrow();
  expect(onAbort).not.toHaveBeenCalled();
});
