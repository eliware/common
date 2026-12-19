import { jest } from "@jest/globals";
import registerHandlers from "../../../src/errors/registration.mjs";
import createProcessEventSource from "../../../test-fixtures/process-event-source.mjs";

const log = () => ({ debug: jest.fn(), error: jest.fn(), warn: jest.fn() });

test("uses process and logger defaults when options omit them", () => {
  const registration = registerHandlers();
  expect(registration.removeHandlers).toEqual(expect.any(Function));
  registration.removeHandlers();
});

test("registers default handlers", () => {
  const processObj = createProcessEventSource();
  const logger = log();
  const registration = registerHandlers({ processObj, log: logger });
  expect(processObj.on.mock.calls.map(([event]) => event)).toEqual([
    "uncaughtException",
    "unhandledRejection",
    "warning",
  ]);
  for (const [, handler] of processObj.on.mock.calls) handler(new Error("test"));
  expect(logger.error).toHaveBeenCalledTimes(2);
  expect(logger.warn).toHaveBeenCalledTimes(1);
  registration.removeHandlers();
});

test("removes listeners when abort fires as the signal listener is added", () => {
  const processObj = createProcessEventSource();
  const signal = {
    aborted: false,
    addEventListener: jest.fn((event, listener) => listener()),
    removeEventListener: jest.fn(),
  };
  const registration = registerHandlers({ processObj, log: log(), events: ["warning"], signal });
  expect(registration.ready).toBe(true);
  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledWith("warning", expect.any(Function));
});

test("removes every process listener when abort fires during signal attachment", () => {
  const processObj = createProcessEventSource();
  const signal = {
    aborted: false,
    addEventListener: jest.fn((_event, listener) => listener()),
    removeEventListener: jest.fn(),
  };
  const registration = registerHandlers({
    processObj,
    log: log(),
    events: ["warning", "uncaughtException"],
    signal,
  });

  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledWith("warning", expect.any(Function));
  expect(processObj.off).toHaveBeenCalledWith("uncaughtException", expect.any(Function));
});

test("removes a synchronously fired abort listener after attachment completes", () => {
  const processObj = createProcessEventSource();
  const listeners = new Set();
  const signal = {
    aborted: false,
    addEventListener: jest.fn((_event, listener) => {
      listener();
      listeners.add(listener);
    }),
    removeEventListener: jest.fn((_event, listener) => {
      listeners.delete(listener);
    }),
  };
  registerHandlers({ processObj, log: log(), events: ["warning"], signal });

  expect(listeners.size).toBe(0);
});

test("retains recovery when abort setup throws and listener removal fails", () => {
  const processObj = createProcessEventSource();
  const signal = {
    aborted: false,
    addEventListener: jest.fn((_event, listener) => {
      try {
        listener();
      } catch {}
      throw Error("signal setup failed");
    }),
    removeEventListener: jest.fn(() => {
      throw Error("signal cleanup failed");
    }),
  };
  let error;

  try {
    registerHandlers({ processObj, log: log(), events: ["warning"], signal });
  } catch (caught) {
    error = caught;
  }

  expect(error).toHaveProperty("message", "signal setup failed");
  expect(error).toHaveProperty("abortCleanupError.message", "signal cleanup failed");
  expect(error).toHaveProperty("registration.removeHandlers");
  expect(error.registration.removed).toBe(false);
});

test("retains setup cleanup failures as secondary diagnostics", () => {
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(() => {
      throw Error("signal cleanup");
    }),
  };
  const logger = {
    ...log(),
    debug: jest.fn(() => {
      throw Error("debug");
    }),
  };
  let error;
  try {
    registerHandlers({
      processObj: createProcessEventSource(),
      log: logger,
      signal,
    });
  } catch (caught) {
    error = caught;
  }
  expect(error).toHaveProperty("message", "debug");
  expect(error).toHaveProperty("cleanupError.message", "signal cleanup");
});

test("is idempotent and supports once listeners", () => {
  const processObj = createProcessEventSource();
  processObj.once = jest.fn((event, handler) => processObj.attach(event, handler));
  const first = registerHandlers({
    processObj,
    log: log(),
    events: ["warning", "warning"],
    once: true,
  });
  const later = registerHandlers({ processObj, log: log(), events: ["warning"], once: false });
  expect(later).toBe(first);
  const signal = { addEventListener: jest.fn(), removeEventListener: jest.fn() };
  expect(registerHandlers({ processObj, log: log(), signal })).toBe(first);
  expect(signal.addEventListener).not.toHaveBeenCalled();
  expect(processObj.once).toHaveBeenCalledTimes(1);
  expect(processObj.on).not.toHaveBeenCalled();
  processObj.once.mock.calls[0][1]();
  expect(registerHandlers({ processObj, log: log(), events: ["warning"] })).not.toBe(first);
});

test("rejects reentrant registration while setup is incomplete", () => {
  const processObj = createProcessEventSource();
  processObj.on.mockImplementationOnce(() => registerHandlers({ processObj, log: log() }));
  expect(() => registerHandlers({ processObj, log: log(), events: ["warning"] })).toThrow(
    "registration setup is incomplete",
  );
});

test("rolls back partial registration and logger failure", () => {
  const processObj = createProcessEventSource();
  processObj.on
    .mockImplementationOnce((event, handler) => processObj.attach(event, handler))
    .mockImplementationOnce((event, handler) => {
      processObj.attach(event, handler);
      throw Error("add");
    });
  expect(() => registerHandlers({ processObj, log: log() })).toThrow("add");
  const logger = {
    ...log(),
    debug: jest.fn(() => {
      throw Error("log");
    }),
  };
  expect(() =>
    registerHandlers({
      processObj: createProcessEventSource(),
      log: logger,
      events: ["warning"],
    }),
  ).toThrow("log");
});

test("preserves failed rollback state and avoids orphan handlers", () => {
  const processObj = createProcessEventSource();
  processObj.on
    .mockImplementationOnce((event, handler) => processObj.attach(event, handler))
    .mockImplementationOnce((event, handler) => {
      processObj.attach(event, handler);
      throw Error("add");
    });
  processObj.off.mockImplementation(() => {
    throw Error("remove");
  });
  expect(() => registerHandlers({ processObj, log: log() })).toThrow("add");
  expect(processObj.off).toHaveBeenCalledTimes(2);
  const retry = registerHandlers({ processObj, log: log(), events: ["warning"] });
  expect(retry.removeHandlers).toEqual(expect.any(Function));
  expect(processObj.on).toHaveBeenCalledTimes(2);
});

test("exposes a recovery handle when rollback fails", () => {
  const processObj = createProcessEventSource();
  processObj.on
    .mockImplementationOnce((event, handler) => processObj.attach(event, handler))
    .mockImplementationOnce((event, handler) => {
      processObj.attach(event, handler);
      throw Error("add");
    });
  processObj.off.mockImplementationOnce(() => {
    throw Error("remove");
  });
  let error;
  try {
    registerHandlers({ processObj, log: log() });
  } catch (caught) {
    error = caught;
  }
  expect(error.registration).toEqual(
    expect.objectContaining({ removeHandlers: expect.any(Function) }),
  );
  error.registration.removeHandlers();
  expect(error.registration.removed).toBe(true);
});

test("rejects invalid signal setup before attaching process handlers", () => {
  const processObj = createProcessEventSource();
  expect(() => registerHandlers({ processObj, log: log(), signal: {} })).toThrow(
    "signal must provide addEventListener",
  );
  expect(() =>
    registerHandlers({
      processObj,
      log: log(),
      signal: { addEventListener: jest.fn() },
    }),
  ).toThrow("signal must provide removeEventListener");
  expect(processObj.on).not.toHaveBeenCalled();
  expect(processObj.off).not.toHaveBeenCalled();
});

test("preserves logger failures when rollback also fails", () => {
  const processObj = createProcessEventSource();
  processObj.off.mockImplementation(() => {
    throw Error("remove");
  });
  const logger = {
    ...log(),
    debug: jest.fn(() => {
      throw Error("logger");
    }),
  };
  expect(() => registerHandlers({ processObj, log: logger, events: ["warning"] })).toThrow(
    "logger",
  );
});
