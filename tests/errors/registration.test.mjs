import { jest } from "@jest/globals";
import registerHandlers from "../../src/errors/registration.mjs";
import createProcessEventSource from "../../test-fixtures/process-event-source.mjs";

const log = () => ({ debug: jest.fn(), error: jest.fn(), warn: jest.fn() });

test("uses process and logger defaults when options omit them", () => {
  const registration = registerHandlers();
  expect(registration.removeHandlers).toEqual(expect.any(Function));
  registration.removeHandlers();
});

test("rejects invalid registration events and process objects", () => {
  const logInstance = log();
  expect(() => registerHandlers({ processObj: {}, log: logInstance })).toThrow("on method");
  expect(() => registerHandlers({ processObj: { on: jest.fn() }, log: logInstance })).toThrow(
    "off method",
  );
  const processObj = createProcessEventSource();
  expect(() => registerHandlers({ processObj, log: logInstance, events: [] })).toThrow(
    "at least one",
  );
  expect(() => registerHandlers({ processObj, log: logInstance, events: "warning" })).toThrow(
    "events must be an array",
  );
  expect(() => registerHandlers({ processObj, log: logInstance, events: ["invalid"] })).toThrow(
    "at least one",
  );
  expect(() =>
    registerHandlers({ processObj, log: logInstance, events: ["warning", "invalid"] }),
  ).toThrow("Unsupported process event");
});

test("rejects malformed loggers during registration", () => {
  const processObj = createProcessEventSource();
  expect(() => registerHandlers({ processObj, log: {} })).toThrow(
    "logger must provide the error method",
  );
  expect(() => registerHandlers({ processObj, log: { error: jest.fn() } })).toThrow(
    "logger must provide the warn method",
  );
  expect(() =>
    registerHandlers({ processObj, log: { error: jest.fn(), warn: jest.fn() } }),
  ).toThrow("logger must provide the debug method");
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
