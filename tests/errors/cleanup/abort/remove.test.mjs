import { jest } from "@jest/globals";
import removeAbortListener from "../../../../src/errors/cleanup/abort/remove.mjs";

test("removes the abort listener", () => {
  const signal = { removeEventListener: jest.fn() };
  const abortListener = jest.fn();

  removeAbortListener({ signal, abortListener });

  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", abortListener);
});

test("skips removal when the signal or listener is absent", () => {
  const abortListener = jest.fn();
  const signal = { removeEventListener: jest.fn() };

  expect(() => removeAbortListener({ signal: undefined, abortListener })).not.toThrow();
  expect(() => removeAbortListener({ signal, abortListener: undefined })).not.toThrow();
  expect(signal.removeEventListener).not.toHaveBeenCalled();
});

test("rejects signals without a removeEventListener method", () => {
  expect(() => removeAbortListener({ signal: {}, abortListener: jest.fn() })).toThrow(
    "signal must provide removeEventListener",
  );
});

test("rejects a failed abort listener removal", () => {
  const signal = { removeEventListener: jest.fn(() => false) };
  expect(() => removeAbortListener({ signal, abortListener: jest.fn() })).toThrow(
    "signal rejected abort listener removal",
  );
});
