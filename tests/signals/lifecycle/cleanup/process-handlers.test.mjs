import { jest } from "@jest/globals";
import removeProcessHandlers from "../../../../src/signals/lifecycle/cleanup/process-handlers.mjs";

test("removes signal and before-exit listeners and clears registration", () => {
  const signalHandler = jest.fn();
  const beforeExitHandler = jest.fn();
  const processObj = { off: jest.fn(), listeners: jest.fn(() => []) };
  const deactivate = jest.fn();
  const deleteRegistration = jest.fn();
  removeProcessHandlers({
    processObj,
    listeners: new Map([["SIGTERM", signalHandler]]),
    onBeforeExit: beforeExitHandler,
    deactivate,
    deleteRegistration,
  });
  expect(deactivate).toHaveBeenCalledTimes(1);
  expect(processObj.off).toHaveBeenNthCalledWith(1, "SIGTERM", signalHandler);
  expect(processObj.off).toHaveBeenNthCalledWith(2, "beforeExit", beforeExitHandler);
  expect(deleteRegistration).toHaveBeenCalledWith(processObj);
});

test("keeps cleanup pending when off leaves a listener attached", () => {
  const signalHandler = jest.fn();
  const beforeExitHandler = jest.fn();
  const processObj = {
    off: jest.fn(),
    listeners: jest.fn((name) => (name === "SIGTERM" ? [signalHandler] : [])),
  };
  const deleteRegistration = jest.fn();

  expect(() =>
    removeProcessHandlers({
      processObj,
      listeners: new Map([["SIGTERM", signalHandler]]),
      onBeforeExit: beforeExitHandler,
      deactivate: jest.fn(),
      deleteRegistration,
    }),
  ).toThrow("processObj.off did not remove the SIGTERM listener");
  expect(deleteRegistration).not.toHaveBeenCalled();
});
