import { jest } from "@jest/globals";
import createCleanup from "../../src/errors/cleanup.mjs";
import registerHandlers from "../../src/errors/registration.mjs";
import createProcessEventSource from "../../test-fixtures/process-event-source.mjs";

test("removes handlers, detaches the abort listener, and clears the registry", () => {
  const handler = jest.fn();
  const processObj = createProcessEventSource();
  processObj.attach("warning", handler);
  const registration = { removed: false };
  const registrations = new WeakMap([[processObj, registration]]);
  const signal = { removeEventListener: jest.fn() };
  const cleanup = createCleanup({
    processObj,
    remove: "off",
    selected: ["warning"],
    handlers: { warning: handler },
    signal,
    registrations,
    registration,
    detachedEvents: new Set(),
  });
  registration.removeHandlers = cleanup.removeHandlers;
  cleanup.removeHandlers();
  expect(processObj.off).toHaveBeenCalledWith("warning", handler);
  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", cleanup.removeHandlers);
  expect(registrations.has(processObj)).toBe(false);
});

test("removes abort listeners and attempts every removal", () => {
  const controller = new AbortController();
  const processObj = createProcessEventSource();
  const remove = jest.spyOn(controller.signal, "removeEventListener");
  const registration = registerHandlers({
    processObj,
    log: { debug: jest.fn(), error: jest.fn(), warn: jest.fn() },
    signal: controller.signal,
  });
  registration.removeHandlers();
  expect(remove).toHaveBeenCalledWith("abort", expect.any(Function));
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
