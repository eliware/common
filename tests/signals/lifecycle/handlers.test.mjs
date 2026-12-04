import { expect, test, jest } from "@jest/globals";
import installHandlers from "../../../src/signals/lifecycle/handlers.mjs";
import registerSignals from "../../../src/signals/index.mjs";

test("installs signal and beforeExit handlers", () => {
  const processObj = { on: jest.fn(), off: jest.fn(), listeners: jest.fn(() => []) };
  const shutdown = jest.fn();
  const onBeforeExit = jest.fn();
  const result = installHandlers({ processObj, signals: ["SIGTERM"], shutdown, onBeforeExit });
  expect(result.listeners.size).toBe(1);
  expect(processObj.on).toHaveBeenCalledTimes(2);
});

test("rolls back when a signal listener is rejected", () => {
  const processObj = {
    on: jest.fn(() => false),
    off: jest.fn(),
    listeners: jest.fn(() => []),
  };

  expect(() =>
    installHandlers({
      processObj,
      signals: ["SIGTERM"],
      shutdown: jest.fn(),
      onBeforeExit: jest.fn(),
    }),
  ).toThrow("processObj rejected listener for SIGTERM");
  expect(processObj.off).toHaveBeenCalledWith("SIGTERM", expect.any(Function));
});

test("rolls back when a beforeExit listener is rejected", () => {
  const processObj = {
    on: jest
      .fn()
      .mockImplementationOnce(() => {})
      .mockImplementationOnce(() => false),
    off: jest.fn(),
    listeners: jest.fn(() => []),
  };

  expect(() =>
    installHandlers({
      processObj,
      signals: ["SIGTERM"],
      shutdown: jest.fn(),
      onBeforeExit: jest.fn(),
    }),
  ).toThrow("processObj rejected listener for beforeExit");
  expect(processObj.off).toHaveBeenCalledWith("SIGTERM", expect.any(Function));
  expect(processObj.off).toHaveBeenCalledWith("beforeExit", expect.any(Function));
});

test("does not run stale handlers after cleanup without off", () => {
  const installed = new Map();
  const processObj = {
    on: jest.fn((event, listener) => {
      const listeners = installed.get(event) ?? [];
      listeners.push(listener);
      installed.set(event, listeners);
    }),
    off: jest.fn(),
    listeners: jest.fn(() => []),
  };
  const log = { debug: jest.fn(), warn: jest.fn(), error: jest.fn() };
  const oldHook = jest.fn();
  const newHook = jest.fn();
  const first = registerSignals({
    processObj,
    log,
    signals: ["SIGTERM"],
    exit: false,
    shutdownHook: oldHook,
  });
  first.removeHandlers();
  registerSignals({
    processObj,
    log,
    signals: ["SIGTERM"],
    exit: false,
    shutdownHook: newHook,
  });

  for (const listener of installed.get("SIGTERM")) listener();
  for (const listener of installed.get("beforeExit")) listener(0);

  expect(oldHook).not.toHaveBeenCalled();
  expect(newHook).toHaveBeenCalledTimes(1);
});

test("removes attempted and installed listeners when setup fails", () => {
  const processObj = {
    on: jest
      .fn()
      .mockImplementationOnce(() => {})
      .mockImplementationOnce(() => {
        throw new Error("listener setup failed");
      }),
    off: jest.fn(),
    listeners: jest.fn(() => []),
  };

  expect(() =>
    installHandlers({
      processObj,
      signals: ["SIGTERM"],
      shutdown: jest.fn(),
      onBeforeExit: jest.fn(),
    }),
  ).toThrow("listener setup failed");
  expect(processObj.off).toHaveBeenCalledWith("SIGTERM", expect.any(Function));
  expect(processObj.off).toHaveBeenCalledWith("beforeExit", expect.any(Function));
});

test("removes attempted listeners when the first setup call fails", () => {
  const processObj = {
    on: jest.fn(() => {
      throw new Error("listener setup failed");
    }),
    off: jest.fn(),
    listeners: jest.fn(() => []),
  };

  expect(() =>
    installHandlers({
      processObj,
      signals: ["SIGTERM"],
      shutdown: jest.fn(),
      onBeforeExit: jest.fn(),
    }),
  ).toThrow("listener setup failed");
  expect(processObj.off).toHaveBeenCalledTimes(1);
  expect(processObj.off).not.toHaveBeenCalledWith("beforeExit", expect.any(Function));
});

test("exposes retryable recovery when setup rollback fails", () => {
  const listeners = new Map();
  const processObj = {
    on: jest.fn((event, listener) => {
      if (event === "SIGTERM") listeners.set(event, listener);
      else throw new Error("listener setup failed");
    }),
    off: jest.fn((event) => {
      if (event === "SIGTERM") throw new Error("listener removal failed");
      listeners.delete(event);
    }),
    listeners: jest.fn((event) => (listeners.has(event) ? [listeners.get(event)] : [])),
  };
  let error;
  try {
    installHandlers({
      processObj,
      signals: ["SIGTERM"],
      shutdown: jest.fn(),
      onBeforeExit: jest.fn(),
    });
  } catch (caught) {
    error = caught;
  }

  expect(error).toHaveProperty("registration.removeHandlers");
  expect(() => error.registration.removeHandlers()).toThrow("listener removal failed");
  processObj.off.mockImplementation((event) => listeners.delete(event));
  error.registration.removeHandlers();
  expect(listeners.size).toBe(0);
});
