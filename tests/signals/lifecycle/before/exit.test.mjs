import { expect, jest, test } from "@jest/globals";
import __moduleMethods from "../../../../src/signals/lifecycle/before/exit.mjs";
const { createBeforeExit, withEventLoopKeepAlive } = __moduleMethods;
import createShutdown from "../../../../src/signals/lifecycle/shutdown.mjs";

const makeLog = (error = jest.fn(), overrides = {}) => ({
  debug: jest.fn(),
  warn: jest.fn(),
  error,
  ...overrides,
});

test("keeps the event loop active until the operation completes", async () => {
  let finishOperation;
  const setTimer = jest.spyOn(globalThis, "setInterval").mockReturnValue(1);
  const clearTimer = jest.spyOn(globalThis, "clearInterval").mockImplementation(() => undefined);
  try {
    const operation = withEventLoopKeepAlive(
      () => new Promise((resolve) => (finishOperation = resolve)),
    );
    expect(setTimer).toHaveBeenCalledWith(expect.any(Function), 2 ** 31 - 1);
    setTimer.mock.calls[0][0]();
    expect(clearTimer).not.toHaveBeenCalled();
    finishOperation();
    await operation;
    expect(clearTimer).toHaveBeenCalledWith(1);
  } finally {
    setTimer.mockRestore();
    clearTimer.mockRestore();
  }
});

test("clears the keep-alive timer when the operation fails", async () => {
  const setTimer = jest.spyOn(globalThis, "setInterval").mockReturnValue(1);
  const clearTimer = jest.spyOn(globalThis, "clearInterval").mockImplementation(() => undefined);
  try {
    await expect(withEventLoopKeepAlive(() => Promise.reject(new Error("failed")))).rejects.toThrow(
      "failed",
    );
    expect(clearTimer).toHaveBeenCalledWith(1);
  } finally {
    setTimer.mockRestore();
    clearTimer.mockRestore();
  }
});

test("skips beforeExit when shutdown is inactive", () => {
  const beginShutdown = jest.fn();
  const onBeforeExit = createBeforeExit({
    isActive: () => false,
    isShuttingDown: () => false,
    getShutdownPromise: jest.fn(),
    beginShutdown,
    logSafely: jest.fn(),
    runHooks: jest.fn(),
    onHooksFinished: jest.fn(),
  });
  expect(onBeforeExit(0)).toBeUndefined();
  expect(beginShutdown).not.toHaveBeenCalled();
});

test("runs hooks once on beforeExit", async () => {
  const hook = jest.fn();
  const lifecycle = createShutdown({
    hooks: [hook],
    log: makeLog(),
    processObj: {},
    exit: false,
    exitCode: 0,
  });
  const first = lifecycle.onBeforeExit(0);
  const second = lifecycle.onBeforeExit(0);
  await first;
  expect(second).toBe(first);
  expect(hook).toHaveBeenCalledTimes(1);
});

test("runs hooks when the beforeExit debug logger fails", async () => {
  const hook = jest.fn();
  const lifecycle = createShutdown({
    hooks: [hook],
    log: makeLog(jest.fn(), {
      debug: () => {
        throw new Error("logger failed");
      },
    }),
    processObj: {},
    exit: false,
    exitCode: 0,
  });
  await lifecycle.onBeforeExit(0);
  expect(hook).toHaveBeenCalledWith("beforeExit");
});

test("runs later beforeExit hooks when the logger fails", async () => {
  const calls = [];
  const lifecycle = createShutdown({
    hooks: [
      () => {
        throw new Error("hook failed");
      },
      () => calls.push("next"),
    ],
    log: makeLog(() => {
      throw new Error("logger failed");
    }),
    processObj: {},
    exit: false,
    exitCode: 0,
  });
  const setTimer = jest.spyOn(globalThis, "setInterval").mockReturnValue(1);
  const clearTimer = jest.spyOn(globalThis, "clearInterval").mockImplementation(() => undefined);
  try {
    await lifecycle.onBeforeExit(0);
    expect(calls).toEqual(["next"]);
    expect(clearTimer).toHaveBeenCalledWith(1);
  } finally {
    setTimer.mockRestore();
    clearTimer.mockRestore();
  }
});

test("returns the active shutdown promise when beforeExit overlaps", () => {
  const promise = Promise.resolve();
  const beginShutdown = jest.fn();
  const getShutdownPromise = jest.fn(() => promise);
  const onBeforeExit = createBeforeExit({
    isActive: () => true,
    isShuttingDown: () => true,
    getShutdownPromise,
    beginShutdown,
    logSafely: jest.fn(),
    runHooks: jest.fn(),
    onHooksFinished: jest.fn(),
  });
  expect(onBeforeExit(0)).toBe(promise);
  expect(getShutdownPromise).toHaveBeenCalledTimes(1);
  expect(beginShutdown).not.toHaveBeenCalled();
});

test("runs beforeExit hooks and finishes shutdown", async () => {
  let finishHooks;
  let resolveShutdown;
  let rejectShutdown;
  const shutdownPromise = new Promise((resolve, reject) => {
    resolveShutdown = resolve;
    rejectShutdown = reject;
  });
  const runHooks = jest.fn(() => new Promise((resolve) => (finishHooks = resolve)));
  const beginShutdown = jest.fn(() => ({
    promise: shutdownPromise,
    resolve: resolveShutdown,
    reject: rejectShutdown,
  }));
  const logSafely = jest.fn();
  const onHooksFinished = jest.fn();
  const setTimer = jest.spyOn(globalThis, "setInterval").mockReturnValue(1);
  const clearTimer = jest.spyOn(globalThis, "clearInterval").mockImplementation(() => undefined);
  const onBeforeExit = createBeforeExit({
    isActive: () => true,
    isShuttingDown: () => false,
    getShutdownPromise: jest.fn(),
    beginShutdown,
    logSafely,
    runHooks,
    onHooksFinished,
  });
  try {
    const pending = onBeforeExit(3);
    expect(pending).toBe(shutdownPromise);
    expect(logSafely).toHaveBeenCalledWith(
      "debug",
      "Process exiting (code 3). Running shutdown hooks...",
    );
    expect(runHooks).toHaveBeenCalledWith("beforeExit");
    expect(setTimer).toHaveBeenCalledWith(expect.any(Function), 2 ** 31 - 1);
    finishHooks();
    await pending;
    expect(onHooksFinished).toHaveBeenCalledTimes(1);
    expect(clearTimer).toHaveBeenCalledWith(1);
  } finally {
    setTimer.mockRestore();
    clearTimer.mockRestore();
  }
});

test("rejects shutdown when beforeExit hooks fail unexpectedly", async () => {
  let rejectShutdown;
  const shutdownPromise = new Promise((_resolve, reject) => {
    rejectShutdown = reject;
  });
  const error = new Error("hook runner failed");
  const setTimer = jest.spyOn(globalThis, "setInterval").mockReturnValue(1);
  const clearTimer = jest.spyOn(globalThis, "clearInterval").mockImplementation(() => undefined);
  const onHooksFinished = jest.fn();
  const onBeforeExit = createBeforeExit({
    isActive: () => true,
    isShuttingDown: () => false,
    getShutdownPromise: jest.fn(),
    beginShutdown: () => ({ promise: shutdownPromise, resolve: jest.fn(), reject: rejectShutdown }),
    logSafely: jest.fn(),
    runHooks: () => Promise.reject(error),
    onHooksFinished,
  });
  try {
    await expect(onBeforeExit(0)).rejects.toBe(error);
    expect(onHooksFinished).not.toHaveBeenCalled();
    expect(clearTimer).toHaveBeenCalledWith(1);
  } finally {
    setTimer.mockRestore();
    clearTimer.mockRestore();
  }
});

test("clears the keep-alive timer after a synchronous hook runner failure", async () => {
  const error = new Error("synchronous hook runner failure");
  const setTimer = jest.spyOn(globalThis, "setInterval").mockReturnValue(1);
  const clearTimer = jest.spyOn(globalThis, "clearInterval").mockImplementation(() => undefined);
  const shutdown = { promise: Promise.reject(error), resolve: jest.fn(), reject: jest.fn() };
  const onBeforeExit = createBeforeExit({
    isActive: () => true,
    isShuttingDown: () => false,
    getShutdownPromise: jest.fn(),
    beginShutdown: () => shutdown,
    logSafely: jest.fn(),
    runHooks: () => {
      throw error;
    },
    onHooksFinished: jest.fn(),
  });
  try {
    await expect(onBeforeExit(0)).rejects.toBe(error);
    expect(clearTimer).toHaveBeenCalledWith(1);
  } finally {
    setTimer.mockRestore();
    clearTimer.mockRestore();
  }
});
