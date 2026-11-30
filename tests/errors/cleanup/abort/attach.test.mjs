import { jest } from "@jest/globals";
import attachAbortListener from "../../../../src/errors/cleanup/abort/attach.mjs";

test("attaches the abort listener and runs it for an aborted signal", () => {
  const signal = { addEventListener: jest.fn(), aborted: true };
  const abortListener = jest.fn();

  attachAbortListener({ signal, abortListener });

  expect(signal.addEventListener).toHaveBeenCalledWith("abort", expect.any(Function), {
    once: true,
  });
  expect(abortListener).toHaveBeenCalledTimes(1);
});

test("skips attachment when the signal or listener is absent", () => {
  const abortListener = jest.fn();
  const signal = { addEventListener: jest.fn(), aborted: false };

  expect(() => attachAbortListener({ signal: undefined, abortListener })).not.toThrow();
  expect(() => attachAbortListener({ signal, abortListener: undefined })).not.toThrow();
  expect(signal.addEventListener).not.toHaveBeenCalled();
});

test("rejects signals without an addEventListener method", () => {
  expect(() => attachAbortListener({ signal: {}, abortListener: jest.fn() })).toThrow(
    "signal must provide addEventListener",
  );
});
