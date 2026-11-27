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

test("rolls back process handlers when abort listener setup fails", () => {
  const processObj = { on: jest.fn(), off: jest.fn(), exit: jest.fn() };
  const signal = {
    aborted: false,
    addEventListener: jest.fn(() => {
      throw new Error("abort setup failed");
    }),
    removeEventListener: jest.fn(),
  };

  expect(() => registerSignals({ processObj, signals: ["SIGTERM"], signal })).toThrow(
    "abort setup failed",
  );
  expect(processObj.off).toHaveBeenCalledTimes(2);
  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", expect.any(Function));

  registerSignals({ processObj, signals: ["SIGTERM"] });
  expect(processObj.on).toHaveBeenCalledTimes(4);
});

test("rolls back process handlers when registration logging fails", () => {
  const processObj = { on: jest.fn(), off: jest.fn(), exit: jest.fn() };
  const log = {
    debug: jest.fn(() => {
      throw new Error("registration log failed");
    }),
    warn: jest.fn(),
    error: jest.fn(),
  };

  expect(() => registerSignals({ processObj, log, signals: ["SIGTERM"] })).toThrow(
    "registration log failed",
  );
  expect(processObj.off).toHaveBeenCalledTimes(2);

  registerSignals({ processObj, signals: ["SIGTERM"] });
  expect(processObj.on).toHaveBeenCalledTimes(4);
});

test("removes public registrations when the signal aborts", () => {
  const processObj = { on: jest.fn(), off: jest.fn(), exit: jest.fn() };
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
  const processObj = { on: jest.fn(), off: jest.fn(), exit: jest.fn() };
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
  const processObj = { on: jest.fn(), off: jest.fn(), exit: jest.fn() };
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
