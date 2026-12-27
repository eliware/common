import { expect, test, jest } from "@jest/globals";
import registerSignals from "../../../src/signals/index.mjs";

test("cleans up process listeners idempotently", () => {
  const processObj = {
    on: jest.fn(),
    off: jest.fn(),
    listeners: jest.fn(() => []),
    exit: jest.fn(),
  };
  const registration = registerSignals({ processObj, log: makeLog(), signals: ["SIGTERM"] });
  registration.removeHandlers();
  registration.removeHandlers();
  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledTimes(2);
});

test("does not report removal when the abort listener remains attached", () => {
  const processObj = makeProcess();
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn().mockImplementationOnce(() => {
      throw new Error("abort removal failed");
    }),
  };
  const registration = registerSignals({ processObj, log: makeLog(), signals: [], signal });

  expect(() => registration.removeHandlers()).toThrow("abort removal failed");
  expect(registration.removed).toBe(false);

  registration.removeHandlers();

  expect(registration.removed).toBe(true);
});

test("keeps cleanup retryable when process listener removal throws", () => {
  const processObj = {
    on: jest.fn(),
    off: jest.fn().mockImplementationOnce(() => {
      throw new Error("listener removal failed");
    }),
    listeners: jest.fn(() => []),
    exit: jest.fn(),
  };
  const registration = registerSignals({ processObj, log: makeLog(), signals: ["SIGTERM"] });

  expect(() => registration.removeHandlers()).toThrow("listener removal failed");
  expect(registration.removed).toBe(false);

  registration.removeHandlers();
  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledTimes(2);
});

test("continues removing listeners after one removal fails", () => {
  const processObj = makeProcess();
  processObj.off.mockImplementationOnce(() => {
    throw new Error("listener removal failed");
  });
  const registration = registerSignals({
    processObj,
    log: makeLog(),
    signals: ["SIGTERM", "SIGINT"],
  });

  expect(() => registration.removeHandlers()).toThrow("listener removal failed");
  expect(processObj.off).toHaveBeenCalledTimes(3);
  expect(registration.removed).toBe(false);

  registration.removeHandlers();
  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledTimes(3);
});

test("keeps the first cleanup error when multiple removals fail", () => {
  const processObj = makeProcess();
  processObj.off
    .mockImplementationOnce(() => {
      throw new Error("first removal failed");
    })
    .mockImplementationOnce(() => undefined)
    .mockImplementationOnce(() => {
      throw new Error("last removal failed");
    });
  const registration = registerSignals({
    processObj,
    log: makeLog(),
    signals: ["SIGTERM", "SIGINT"],
  });

  expect(() => registration.removeHandlers()).toThrow("first removal failed");
  expect(processObj.off).toHaveBeenCalledTimes(3);
  registration.removeHandlers();
  expect(registration.removed).toBe(true);
});

const makeProcess = () => ({
  on: jest.fn(),
  off: jest.fn(),
  listeners: jest.fn(() => []),
  exit: jest.fn(),
});
const makeLog = () => ({ debug: jest.fn(), warn: jest.fn(), error: jest.fn() });

test("keeps remaining handlers inactive when cleanup fails", () => {
  const processObj = makeProcess();
  processObj.off.mockImplementationOnce(() => {
    throw Error("listener removal failed");
  });
  const registration = registerSignals({
    processObj,
    log: makeLog(),
    signals: ["SIGTERM"],
  });
  const signalHandler = processObj.on.mock.calls.find(([event]) => event === "SIGTERM")[1];

  expect(() => registration.removeHandlers()).toThrow("listener removal failed");
  signalHandler();

  expect(processObj.exit).not.toHaveBeenCalled();
  expect(registration.removed).toBe(false);
});

test("retries failed cleanup before creating a new registration", () => {
  const listeners = new Map();
  const processObj = {
    on: jest.fn((event, handler) => {
      const values = listeners.get(event) ?? [];
      values.push(handler);
      listeners.set(event, values);
    }),
    off: jest
      .fn()
      .mockImplementationOnce(() => {
        throw Error("listener removal failed");
      })
      .mockImplementation((event, handler) => {
        listeners.set(
          event,
          (listeners.get(event) ?? []).filter((value) => value !== handler),
        );
      }),
    listeners: jest.fn((event) => listeners.get(event) ?? []),
  };
  const options = { processObj, log: makeLog(), signals: ["SIGTERM"] };
  const first = registerSignals(options);

  expect(() => first.removeHandlers()).toThrow("listener removal failed");
  const second = registerSignals(options);

  expect(second).not.toBe(first);
  expect(processObj.on).toHaveBeenCalledTimes(4);
});

test("supports cleanup and shutdown without process exit", async () => {
  const processObj = makeProcess();
  const log = makeLog();
  const registration = registerSignals({ processObj, log, signals: ["USR1"], exit: false });
  await registration.shutdown();
  expect(processObj.exit).not.toHaveBeenCalled();
  registration.removeHandlers();
  registration.removeHandlers();
  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalled();
});

test("removes registrations only for the current API", () => {
  const processObj = makeProcess();
  const first = registerSignals({ processObj, log: makeLog(), signals: [] });
  first.removeHandlers();
  const second = registerSignals({ processObj, log: makeLog(), signals: [] });
  expect(() => first.removeHandlers()).not.toThrow();
  expect(second.removed).toBe(false);
});

test("does not run hooks through a removed API", async () => {
  const processObj = makeProcess();
  const hook = jest.fn();
  const registration = registerSignals({
    processObj,
    log: makeLog(),
    signals: [],
    shutdownHook: hook,
  });
  registration.removeHandlers();
  await registration.shutdown();
  expect(hook).not.toHaveBeenCalled();
});

test("allows re-registration after cleanup", () => {
  const processObj = { on: jest.fn(), off: jest.fn(), listeners: jest.fn(() => []) };
  const first = registerSignals({ processObj, log: makeLog(), signals: [] });
  expect(() => first.removeHandlers()).not.toThrow();
  const second = registerSignals({ processObj, log: makeLog(), signals: [] });
  expect(second).not.toBe(first);
});

test("supports process objects without exit", async () => {
  const processObj = { on: jest.fn(), off: jest.fn(), listeners: jest.fn(() => []) };
  const registration = registerSignals({ processObj, log: makeLog(), signals: [] });
  await registration.shutdown("SIGTERM");
  registration.removeHandlers();
  expect(registration.removed).toBe(true);
});

test("removes an abort listener when attachment throws after adding it", () => {
  const processObj = makeProcess();
  const listeners = new Set();
  const signal = {
    aborted: false,
    addEventListener(_event, listener) {
      listeners.add(listener);
      throw new Error("attachment failed");
    },
    removeEventListener(_event, listener) {
      listeners.delete(listener);
    },
  };

  expect(() =>
    registerSignals({ processObj, log: makeLog(), signals: ["SIGTERM"], signal }),
  ).toThrow("attachment failed");
  expect(listeners.size).toBe(0);
  expect(processObj.off).toHaveBeenCalled();
});

test("rolls back an abort listener when attachment aborts synchronously and throws", () => {
  const processObj = makeProcess();
  const listeners = new Set();
  const signal = {
    aborted: false,
    addEventListener(_event, listener) {
      listeners.add(listener);
      listener();
      throw new Error("attachment failed");
    },
    removeEventListener(_event, listener) {
      listeners.delete(listener);
    },
  };

  expect(() =>
    registerSignals({ processObj, log: makeLog(), signals: ["SIGTERM"], signal }),
  ).toThrow("attachment failed");
  expect(listeners.size).toBe(0);
  expect(processObj.off).toHaveBeenCalled();
});
