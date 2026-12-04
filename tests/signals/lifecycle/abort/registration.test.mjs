import { expect, test, jest } from "@jest/globals";
import createAbortRegistration from "../../../../src/signals/lifecycle/abort/registration.mjs";
import registerSignals from "../../../../src/signals/index.mjs";

test("attaches abort cleanup and removes process handlers", () => {
  const listener = jest.fn();
  const signal = {
    aborted: false,
    addEventListener: jest.fn((_type, callback) => listener.mockImplementation(callback)),
    removeEventListener: jest.fn(),
  };
  const removeHandlers = jest.fn();
  const registration = createAbortRegistration({ signal, removeHandlers });
  registration.attach();
  registration.removeHandlers();
  expect(signal.addEventListener).toHaveBeenCalledWith("abort", expect.any(Function), {
    once: true,
  });
  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", expect.any(Function));
  expect(removeHandlers).toHaveBeenCalledTimes(1);
});

test("removes process handlers when abort listener removal fails", () => {
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(() => {
      throw new Error("abort cleanup failed");
    }),
  };
  const removeHandlers = jest.fn();
  const registration = createAbortRegistration({ signal, removeHandlers });
  registration.attach();

  expect(() => registration.removeHandlers()).toThrow("abort cleanup failed");
  expect(removeHandlers).toHaveBeenCalledTimes(1);
});

test("reports removal only after abort and process cleanup succeed", () => {
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn().mockImplementationOnce(() => {
      throw new Error("abort cleanup failed");
    }),
  };
  const removeHandlers = jest.fn();
  const registration = createAbortRegistration({ signal, removeHandlers });
  registration.attach();

  expect(() => registration.removeHandlers()).toThrow("abort cleanup failed");
  expect(registration.getRemoved()).toBe(false);

  registration.removeHandlers();

  expect(registration.getRemoved()).toBe(true);
  expect(removeHandlers).toHaveBeenCalledTimes(2);
});

test("keeps removal retryable when the signal rejects listener removal", () => {
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn().mockImplementationOnce(() => false),
  };
  const removeHandlers = jest.fn();
  const registration = createAbortRegistration({ signal, removeHandlers });
  registration.attach();

  expect(() => registration.removeHandlers()).toThrow("signal rejected abort listener removal");
  expect(registration.getRemoved()).toBe(false);

  registration.removeHandlers();

  expect(registration.getRemoved()).toBe(true);
  expect(removeHandlers).toHaveBeenCalledTimes(2);
});

test("reports process cleanup errors after abort listener cleanup", () => {
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  };
  const removeHandlers = jest.fn(() => {
    throw new Error("process cleanup failed");
  });
  const registration = createAbortRegistration({ signal, removeHandlers });
  registration.attach();

  expect(() => registration.removeHandlers()).toThrow("process cleanup failed");
  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", expect.any(Function));
});

test("preserves abort cleanup errors when process cleanup also fails", () => {
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(() => {
      throw new Error("abort cleanup failed");
    }),
  };
  const removeHandlers = jest.fn(() => {
    throw new Error("process cleanup failed");
  });
  const registration = createAbortRegistration({ signal, removeHandlers });
  registration.attach();

  expect(() => registration.removeHandlers()).toThrow("abort cleanup failed");
  expect(removeHandlers).toHaveBeenCalledTimes(1);
});

test("removes public registrations when the signal aborts", () => {
  const processObj = {
    on: jest.fn(),
    off: jest.fn(),
    listeners: jest.fn(() => []),
    exit: jest.fn(),
  };
  const controller = new AbortController();
  const registration = registerSignals({
    processObj,
    signals: ["SIGTERM"],
    signal: controller.signal,
  });
  controller.abort();
  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledTimes(2);
});

test("removes public registrations for an already aborted signal", () => {
  const processObj = {
    on: jest.fn(),
    off: jest.fn(),
    listeners: jest.fn(() => []),
    exit: jest.fn(),
  };
  const controller = new AbortController();
  controller.abort();
  const registration = registerSignals({
    processObj,
    signals: ["SIGTERM"],
    signal: controller.signal,
  });
  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledTimes(2);
});

test("allows re-registration after an already aborted signal", () => {
  const processObj = {
    on: jest.fn(),
    off: jest.fn(),
    listeners: jest.fn(() => []),
    exit: jest.fn(),
  };
  const controller = new AbortController();
  controller.abort();
  const removedRegistration = registerSignals({
    processObj,
    signals: ["SIGTERM"],
    signal: controller.signal,
  });
  const activeRegistration = registerSignals({ processObj, signals: ["SIGTERM"] });
  expect(removedRegistration.removed).toBe(true);
  expect(activeRegistration.removed).toBe(false);
  expect(processObj.on).toHaveBeenCalledTimes(4);
});
