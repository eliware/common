import { jest } from "@jest/globals";
import createHandlerRemoval from "../../src/errors/handler-removal.mjs";

test("removes selected handlers and skips handlers that already detached", () => {
  const handler = jest.fn();
  const processObj = {
    off: jest.fn(),
    listeners: jest.fn().mockReturnValueOnce([handler]).mockReturnValueOnce([]),
  };
  const removeHandlers = createHandlerRemoval({
    processObj,
    remove: "off",
    selected: ["warning", "uncaughtException"],
    handlers: { warning: handler, uncaughtException: jest.fn() },
    detachedEvents: new Set(["uncaughtException"]),
  });
  removeHandlers();
  expect(processObj.off).toHaveBeenCalledTimes(1);
  expect(processObj.off).toHaveBeenCalledWith("warning", handler);
});

test("retries cleanup after removal detaches a listener and then throws", () => {
  const handler = jest.fn();
  let attached = true;
  const processObj = {
    off: jest.fn(() => {
      attached = false;
      throw Error("remove after detach");
    }),
    listeners: jest.fn(() => (attached ? [handler] : [])),
  };
  const removeHandlers = createHandlerRemoval({
    processObj,
    remove: "off",
    selected: ["warning"],
    handlers: { warning: handler },
    detachedEvents: new Set(),
  });
  expect(removeHandlers).toThrow("remove after detach");
  expect(() => removeHandlers()).not.toThrow();
  expect(processObj.off).toHaveBeenCalledTimes(1);
});

test("throws the first error after it attempts every removal", () => {
  const warning = jest.fn();
  const uncaughtException = jest.fn();
  const processObj = {
    off: jest
      .fn()
      .mockImplementationOnce(() => {
        throw Error("first");
      })
      .mockImplementationOnce(() => {
        throw Error("second");
      }),
    listeners: jest.fn((event) => [event === "warning" ? warning : uncaughtException]),
  };
  const removeHandlers = createHandlerRemoval({
    processObj,
    remove: "off",
    selected: ["warning", "uncaughtException"],
    handlers: { warning, uncaughtException },
    detachedEvents: new Set(),
  });
  expect(removeHandlers).toThrow("first");
  expect(processObj.off).toHaveBeenCalledTimes(2);
});
