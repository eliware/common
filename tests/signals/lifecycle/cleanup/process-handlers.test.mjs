import { jest } from "@jest/globals";
import removeProcessHandlers from "../../../../src/signals/lifecycle/cleanup/process-handlers.mjs";

test("removes signal and before-exit listeners and clears registration", () => {
  const signalHandler = jest.fn();
  const beforeExitHandler = jest.fn();
  const processObj = {
    off: jest.fn(),
    listeners: jest
      .fn()
      .mockReturnValueOnce([signalHandler])
      .mockReturnValueOnce([])
      .mockReturnValueOnce([beforeExitHandler])
      .mockReturnValueOnce([]),
  };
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

test("preserves falsy removal failures and allows cleanup to retry", () => {
  const processObj = {
    off: jest
      .fn()
      .mockImplementationOnce(() => {
        throw undefined;
      })
      .mockImplementationOnce(() => {
        throw new Error("second failure");
      }),
    listeners: () => [],
  };
  const deleteRegistration = jest.fn();
  const options = {
    processObj,
    listeners: new Map([["SIGTERM", jest.fn()]]),
    onBeforeExit: jest.fn(),
    deactivate: jest.fn(),
    deleteRegistration,
    removedHandlers: new Set(),
  };
  let caught = false;
  try {
    removeProcessHandlers(options);
  } catch (error) {
    caught = true;
    expect(error).toBeUndefined();
  }
  expect(caught).toBe(true);
  expect(deleteRegistration).not.toHaveBeenCalled();
  removeProcessHandlers(options);
  expect(deleteRegistration).toHaveBeenCalledWith(processObj);
});
