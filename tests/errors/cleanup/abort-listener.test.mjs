import { jest } from "@jest/globals";
import removeAbortListener from "../../../src/errors/cleanup/abort-listener.mjs";

test("removes the abort listener when the signal supports removal", () => {
  const signal = { removeEventListener: jest.fn() };
  const abortListener = jest.fn();
  removeAbortListener({ signal, abortListener });
  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", abortListener);
});

test("skips removal when the signal or listener is absent", () => {
  expect(() => removeAbortListener({ signal: undefined, abortListener: jest.fn() })).not.toThrow();
  const signal = { removeEventListener: jest.fn() };
  removeAbortListener({ signal, abortListener: undefined });
  expect(signal.removeEventListener).not.toHaveBeenCalled();
});
