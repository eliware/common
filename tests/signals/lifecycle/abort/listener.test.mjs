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

test("does nothing when no signal is set", () => {
  const onAbort = jest.fn();
  const listener = createAbortListener({ onAbort });
  expect(() => listener.attach()).not.toThrow();
  expect(onAbort).not.toHaveBeenCalled();
});
