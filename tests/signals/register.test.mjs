import registerSignalsNamed from "../../src/signals/register.mjs";
import { jest, test, expect, beforeEach, describe } from "@jest/globals";
import createAbortListenerRollbackFixture from "../../test-fixtures/abort-listener-rollback.mjs";

const registerSignalsDefault = registerSignalsNamed;

const makeProcess = () => ({
  on: jest.fn(),
  off: jest.fn(),
  listeners: jest.fn(() => []),
  exit: jest.fn(),
});
const makeLog = () => ({ debug: jest.fn(), info: jest.fn(), warn: jest.fn(), error: jest.fn() });
const handler = (processObj, event) => processObj.on.mock.calls.find(([name]) => name === event)[1];

describe("registerSignals", () => {
  let mockProcess;
  let mocklog;

  beforeEach(() => {
    mockProcess = makeProcess();
    mocklog = makeLog();
  });

  test("uses defaults when options are omitted", () => {
    const registration = registerSignalsNamed({ processObj: mockProcess, log: mocklog });
    expect(registration.getShuttingDown()).toBe(false);
    registration.removeHandlers();
  });

  test("uses default process and logger", () => {
    const registration = registerSignalsNamed();
    expect(registration.getShuttingDown()).toBe(false);
    registration.removeHandlers();
  });

  test("supports named and default exports", () => {
    expect(registerSignalsNamed).toBe(registerSignalsDefault);
    registerSignalsNamed({ processObj: mockProcess, log: mocklog });
    expect(mockProcess.on).toHaveBeenCalledWith("SIGTERM", expect.any(Function));
    expect(mockProcess.on).toHaveBeenCalledWith("SIGINT", expect.any(Function));
    expect(mockProcess.on).toHaveBeenCalledWith("SIGHUP", expect.any(Function));
  });

  test("accepts custom signals and only registers handlers once per process", () => {
    registerSignalsNamed({ processObj: mockProcess, log: mocklog, signals: ["USR1"] });
    registerSignalsNamed({ processObj: mockProcess, log: mocklog, signals: ["USR1"] });
    expect(mockProcess.on).toHaveBeenCalledWith("USR1", expect.any(Function));
    expect(mockProcess.on).not.toHaveBeenCalledWith("USR2", expect.any(Function));
    expect(mocklog.debug).toHaveBeenCalledWith("Registered Handlers", { signals: "USR1" });
  });

  test("rejects conflicting repeated lifecycle options", () => {
    registerSignalsNamed({ processObj: mockProcess, log: mocklog, signals: ["USR1"] });
    expect(() =>
      registerSignalsNamed({ processObj: mockProcess, log: makeLog(), signals: ["USR1"] }),
    ).toThrow(TypeError);
    expect(() =>
      registerSignalsNamed({ processObj: mockProcess, log: mocklog, signals: ["USR2"] }),
    ).toThrow(TypeError);
    expect(() =>
      registerSignalsNamed({
        processObj: mockProcess,
        log: mocklog,
        signals: ["USR1"],
        exitCode: 1,
      }),
    ).toThrow(TypeError);
    expect(() =>
      registerSignalsNamed({
        processObj: mockProcess,
        log: mocklog,
        signals: ["USR1"],
        exit: false,
      }),
    ).toThrow(TypeError);
    expect(() =>
      registerSignalsNamed({
        processObj: mockProcess,
        log: mocklog,
        signals: ["USR1"],
        signal: new AbortController().signal,
      }),
    ).toThrow(TypeError);
  });

  test("rejects omitted options that differ from the active configuration", () => {
    const registration = registerSignalsNamed({
      processObj: mockProcess,
      log: mocklog,
      signals: ["USR1"],
      signal: new AbortController().signal,
    });

    expect(() => registerSignalsNamed({ processObj: mockProcess, log: mocklog })).toThrow(
      "Repeated registration must use the same lifecycle options",
    );
    registration.removeHandlers();
  });

  test("retains abort listener recovery when setup rollback removal fails", () => {
    const { options, processListeners, abortListeners } =
      createAbortListenerRollbackFixture(makeLog());
    let setupError;
    try {
      registerSignalsNamed(options);
    } catch (error) {
      setupError = error;
    }

    expect(setupError).toHaveProperty("message", "abort setup failed");
    expect(setupError).toHaveProperty("registration.removeHandlers");
    expect([...processListeners.values()].flat()).toHaveLength(0);
    expect(abortListeners.size).toBe(1);

    const registration = registerSignalsNamed(options);
    expect(registration.removed).toBe(false);
    expect([...processListeners.values()].flat()).toHaveLength(2);
    expect(abortListeners.size).toBe(1);

    registration.removeHandlers();
    expect(registration.removed).toBe(true);
    expect([...processListeners.values()].flat()).toHaveLength(0);
    expect(abortListeners.size).toBe(0);
  });

  test("rolls back process handlers when registration logging fails", () => {
    mocklog.debug.mockImplementation(() => {
      throw new Error("registration log failed");
    });
    expect(() =>
      registerSignalsNamed({ processObj: mockProcess, log: mocklog, signals: ["SIGTERM"] }),
    ).toThrow("registration log failed");
    expect(mockProcess.off).toHaveBeenCalledTimes(2);
    registerSignalsNamed({ processObj: mockProcess, signals: ["SIGTERM"] });
    expect(mockProcess.on).toHaveBeenCalledTimes(4);
  });

  test("retries cleanup before registering after a cleanup failure", () => {
    const attached = new Map();
    mockProcess.on.mockImplementation((event, listener) => {
      const handlers = attached.get(event) ?? [];
      handlers.push(listener);
      attached.set(event, handlers);
    });
    mockProcess.listeners.mockImplementation((event) => attached.get(event) ?? []);
    mockProcess.off
      .mockImplementationOnce(() => {
        throw new Error("listener removal failed");
      })
      .mockImplementation((event, listener) => {
        attached.set(
          event,
          (attached.get(event) ?? []).filter((handler) => handler !== listener),
        );
      });
    const options = { processObj: mockProcess, log: mocklog, signals: ["SIGTERM"] };
    const first = registerSignalsNamed(options);

    expect(() => first.removeHandlers()).toThrow("listener removal failed");
    const second = registerSignalsNamed(options);

    expect(second).not.toBe(first);
    expect(mockProcess.on).toHaveBeenCalledTimes(4);
  });

  test("retains a retryable recovery handle when setup rollback fails", () => {
    const attached = new Map();
    mockProcess.on
      .mockImplementationOnce((event, listener) => attached.set(event, [listener]))
      .mockImplementationOnce(() => {
        throw new Error("listener setup failed");
      })
      .mockImplementation((event, listener) => attached.set(event, [listener]));
    mockProcess.listeners.mockImplementation((event) => attached.get(event) ?? []);
    mockProcess.off
      .mockImplementationOnce(() => {
        throw new Error("listener removal failed");
      })
      .mockImplementation((event, listener) => {
        attached.set(
          event,
          (attached.get(event) ?? []).filter((handler) => handler !== listener),
        );
      });
    const options = { processObj: mockProcess, log: mocklog, signals: ["SIGTERM"] };

    expect(() => registerSignalsNamed(options)).toThrow("listener setup failed");
    const registration = registerSignalsNamed(options);

    expect(registration.removeHandlers).toEqual(expect.any(Function));
    expect(mockProcess.on).toHaveBeenCalledTimes(4);
    registration.removeHandlers();
  });

  test("preserves setup errors when rollback succeeds", () => {
    mockProcess.on.mockImplementationOnce(() => {
      throw new Error("listener setup failed");
    });

    expect(() =>
      registerSignalsNamed({ processObj: mockProcess, log: mocklog, signals: ["SIGTERM"] }),
    ).toThrow("listener setup failed");
  });

  test("registers each valid signal once", () => {
    registerSignalsNamed({ processObj: mockProcess, signals: ["SIGTERM", "SIGTERM"] });
    expect(mockProcess.on.mock.calls.map(([name]) => name)).toEqual(["SIGTERM", "beforeExit"]);
  });

  test("runs hooks and reports repeated labeled shutdown", async () => {
    const hook = jest.fn(async (signal) => signal);
    const { shutdown, getShuttingDown } = registerSignalsNamed({
      processObj: mockProcess,
      log: mocklog,
      signals: [],
      shutdownHook: hook,
    });
    expect(getShuttingDown()).toBe(false);
    await shutdown("SIGTERM");
    await shutdown("SIGTERM");
    expect(getShuttingDown()).toBe(true);
    expect(hook).toHaveBeenCalledWith("SIGTERM");
    expect(mocklog.debug).toHaveBeenCalledWith("Received SIGTERM. Shutting down gracefully...");
    expect(mocklog.warn).toHaveBeenCalledWith("Received SIGTERM during shutdown.");
    expect(mockProcess.exit).not.toHaveBeenCalled();
  });

  test("signal handler invokes shutdown", async () => {
    registerSignalsNamed({ processObj: mockProcess, log: mocklog, signals: ["SIGINT"] });
    await handler(mockProcess, "SIGINT")();
    expect(mockProcess.exit).toHaveBeenCalledWith(0);
  });

  test("runs every registered hook in order", async () => {
    const calls = [];
    const first = jest.fn(async () => calls.push("first"));
    const second = jest.fn(async () => calls.push("second"));
    const { shutdown } = registerSignalsNamed({
      processObj: mockProcess,
      log: mocklog,
      signals: [],
      shutdownHook: first,
    });
    registerSignalsNamed({
      processObj: mockProcess,
      log: mocklog,
      signals: [],
      shutdownHook: second,
    });
    await shutdown("SIGHUP");
    expect(calls).toEqual(["first", "second"]);
  });

  test("logs hook errors and still exits", async () => {
    const error = new Error("failure");
    const hook = jest.fn(async () => {
      throw error;
    });
    registerSignalsNamed({
      processObj: mockProcess,
      log: mocklog,
      signals: ["SIGTERM"],
      shutdownHook: hook,
    });
    await handler(mockProcess, "SIGTERM")();
    expect(mocklog.error).toHaveBeenCalledWith("A shutdown cleanup function failed.");
    expect(mockProcess.exit).toHaveBeenCalledWith(0);
  });

  test("runs hooks on beforeExit only once", async () => {
    const hook = jest.fn(async (signal) => signal);
    registerSignalsNamed({
      processObj: mockProcess,
      log: mocklog,
      signals: [],
      shutdownHook: hook,
    });
    await handler(mockProcess, "beforeExit")(3);
    expect(hook).toHaveBeenCalledWith("beforeExit");
    expect(hook).toHaveBeenCalledTimes(1);
    expect(mocklog.debug).toHaveBeenCalledWith(
      "Process exiting (code 3). Running shutdown hooks...",
    );
  });

  test("beforeExit handler logs hook errors", async () => {
    const error = new Error("exit failure");
    registerSignalsNamed({
      processObj: mockProcess,
      log: mocklog,
      signals: [],
      shutdownHook: async () => {
        throw error;
      },
    });
    await handler(mockProcess, "beforeExit")(1);
    expect(mocklog.error).toHaveBeenCalledWith("A shutdown cleanup function failed.");
  });
});
