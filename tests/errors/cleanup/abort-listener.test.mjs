import { jest } from "@jest/globals";
import createAbortListenerLifecycle from "../../../src/errors/cleanup/abort-listener.mjs";

test("registers and removes the abort listener", () => {
  const signal = { addEventListener: jest.fn(), removeEventListener: jest.fn(), aborted: false };
  const abortListener = jest.fn();
  const lifecycle = createAbortListenerLifecycle({ signal, abortListener });
  lifecycle.attach();
  lifecycle.remove();
  expect(signal.addEventListener).toHaveBeenCalledWith("abort", abortListener, { once: true });
  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", abortListener);
});

test("skips removal when the signal or listener is absent", () => {
  expect(() =>
    createAbortListenerLifecycle({ signal: undefined, abortListener: jest.fn() }).attach(),
  ).not.toThrow();
  const missingSignal = createAbortListenerLifecycle({
    signal: undefined,
    abortListener: jest.fn(),
  });
  missingSignal.remove();
  const signal = { addEventListener: jest.fn(), removeEventListener: jest.fn() };
  const lifecycle = createAbortListenerLifecycle({ signal, abortListener: undefined });
  lifecycle.attach();
  lifecycle.remove();
  expect(signal.addEventListener).not.toHaveBeenCalled();
  expect(signal.removeEventListener).not.toHaveBeenCalled();
});

test("rejects signals without an addEventListener method", () => {
  const lifecycle = createAbortListenerLifecycle({ signal: {}, abortListener: jest.fn() });

  expect(() => lifecycle.attach()).toThrow("signal must provide addEventListener");
});

test("rejects removal when a signal lacks removeEventListener", () => {
  const lifecycle = createAbortListenerLifecycle({
    signal: { addEventListener: jest.fn() },
    abortListener: jest.fn(),
  });

  expect(() => lifecycle.remove()).toThrow("signal must provide removeEventListener");
});

test("runs the abort listener when the signal is already aborted", () => {
  const abortListener = jest.fn();
  const signal = { addEventListener: jest.fn(), aborted: true };
  const lifecycle = createAbortListenerLifecycle({ signal, abortListener });

  lifecycle.attach();

  expect(signal.addEventListener).toHaveBeenCalledTimes(1);
  expect(abortListener).toHaveBeenCalledTimes(1);
});
