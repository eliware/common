import { jest } from "@jest/globals";
import registerHandlers from "../../src/errors/registration.mjs";
import createProcessEventSource from "../../test-fixtures/process-event-source.mjs";

test("attempts every process listener removal", () => {
  const failing = createProcessEventSource();
  failing.off.mockImplementationOnce(() => {
    throw Error("remove");
  });
  const failed = registerHandlers({
    processObj: failing,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
  });
  expect(() => failed.removeHandlers()).toThrow("remove");
  expect(failing.off).toHaveBeenCalledTimes(3);
  failed.removeHandlers();
  expect(failing.off).toHaveBeenCalledTimes(4);
});

test("retries after listener removal succeeds but reconciliation throws", () => {
  const processObj = createProcessEventSource();
  const registration = registerHandlers({
    processObj,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    events: ["warning"],
  });
  const [handler] = processObj.listeners("warning");
  processObj.listeners
    .mockImplementationOnce(() => [handler])
    .mockImplementationOnce(() => {
      throw new Error("reconciliation failed");
    })
    .mockImplementationOnce(() => []);

  expect(() => registration.removeHandlers()).toThrow("reconciliation failed");
  expect(registration.removed).toBe(false);
  expect(registration.removeHandlers).not.toThrow();
  expect(registration.removed).toBe(true);
});

test("keeps cleanup retryable when a process removal throws undefined", () => {
  const processObj = createProcessEventSource();
  processObj.off.mockImplementationOnce(() => {
    throw undefined;
  });
  const registration = registerHandlers({
    processObj,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    events: ["warning"],
  });
  let didThrow = false;
  try {
    registration.removeHandlers();
  } catch (error) {
    didThrow = true;
    expect(error).toBeUndefined();
  }
  expect(didThrow).toBe(true);
  expect(registration.removed).toBe(false);
  registration.removeHandlers();
  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledTimes(2);
});

test("keeps cleanup retryable when a process removal returns false", () => {
  const processObj = createProcessEventSource();
  processObj.off.mockReturnValueOnce(false);
  const registration = registerHandlers({
    processObj,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    events: ["warning"],
  });
  expect(() => registration.removeHandlers()).toThrow("processObj rejected removal for warning");
  expect(registration.removed).toBe(false);
  registration.removeHandlers();
  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledTimes(2);
});

test("retries cleanup when listener inspection fails after removal", () => {
  const processObj = createProcessEventSource();
  const inspectListeners = processObj.listeners;
  processObj.listeners = jest
    .fn()
    .mockImplementationOnce(inspectListeners)
    .mockImplementationOnce(() => {
      throw Error("inspection failed");
    })
    .mockImplementation(inspectListeners);
  const registration = registerHandlers({
    processObj,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    events: ["warning"],
  });

  expect(() => registration.removeHandlers()).toThrow("inspection failed");
  expect(registration.removed).toBe(false);

  registration.removeHandlers();

  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledTimes(1);
});

test("reports abort-listener removal failures after handler cleanup", () => {
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(() => {
      throw Error("abort remove");
    }),
  };
  const processObj = createProcessEventSource();
  const registration = registerHandlers({
    processObj,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    signal,
    events: ["warning"],
  });
  expect(() => registration.removeHandlers()).toThrow("abort remove");
  expect(registration.removed).toBe(false);
});

test("retries abort-listener removal after handler cleanup succeeds", () => {
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest
      .fn()
      .mockImplementationOnce(() => {
        throw Error("abort remove");
      })
      .mockImplementation(() => {}),
  };
  const processObj = createProcessEventSource();
  const registration = registerHandlers({
    processObj,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    signal,
    events: ["warning"],
  });
  expect(() => registration.removeHandlers()).toThrow("abort remove");
  expect(registration.removed).toBe(false);
  expect(processObj.off).toHaveBeenCalledTimes(1);

  registration.removeHandlers();
  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledTimes(1);
  expect(signal.removeEventListener).toHaveBeenCalledTimes(2);
});

test("keeps cleanup registered until a persistent abort removal failure clears", () => {
  const signal = {
    aborted: false,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(() => {
      throw Error("abort remove");
    }),
  };
  const processObj = createProcessEventSource();
  const options = {
    processObj,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    signal,
    events: ["warning"],
  };
  const registration = registerHandlers(options);

  expect(() => registration.removeHandlers()).toThrow("abort remove");
  expect(() => registration.removeHandlers()).toThrow("abort remove");
  expect(registerHandlers(options)).toBe(registration);
  expect(processObj.off).toHaveBeenCalledTimes(1);
  expect(registration.removed).toBe(false);

  signal.removeEventListener.mockImplementation(() => {});
  registration.removeHandlers();

  expect(registration.removed).toBe(true);
  expect(processObj.off).toHaveBeenCalledTimes(1);
});

test("ignores repeated cleanup calls", () => {
  const processObj = createProcessEventSource();
  const registration = registerHandlers({
    processObj,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    events: ["warning"],
  });
  registration.removeHandlers();
  registration.removeHandlers();
  expect(processObj.off).toHaveBeenCalledTimes(1);
});
