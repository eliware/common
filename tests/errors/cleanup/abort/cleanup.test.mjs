import { jest } from "@jest/globals";
import cleanupAbortListener from "../../../../src/errors/cleanup/abort/cleanup.mjs";

test("removes a registered abort listener", () => {
  const signal = { removeEventListener: jest.fn() };
  const abortListener = jest.fn();

  cleanupAbortListener({ signal, abortListener });

  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", abortListener);
});

test("skips cleanup when no signal or listener exists", () => {
  expect(() => cleanupAbortListener({ signal: undefined, abortListener: jest.fn() })).not.toThrow();
  expect(() => cleanupAbortListener({ signal: {}, abortListener: undefined })).not.toThrow();
});
