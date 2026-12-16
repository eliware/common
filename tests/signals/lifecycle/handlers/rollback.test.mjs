import { jest } from "@jest/globals";
import rollbackHandlers from "../../../../src/signals/lifecycle/handlers/rollback.mjs";

test("attempts to remove every installed listener", () => {
  const processObj = { off: jest.fn(), listeners: jest.fn(() => []) };
  const signalHandler = jest.fn();
  const beforeExitHandler = jest.fn();
  rollbackHandlers(
    processObj,
    new Map([["SIGTERM", signalHandler]]),
    beforeExitHandler,
  ).removeHandlers();
  expect(processObj.off).toHaveBeenNthCalledWith(1, "SIGTERM", signalHandler);
  expect(processObj.off).toHaveBeenNthCalledWith(2, "beforeExit", beforeExitHandler);
});

test("continues rollback after a listener removal fails", () => {
  const processObj = {
    off: jest.fn().mockImplementationOnce(() => {
      throw Error("failed");
    }),
    listeners: jest.fn(() => []),
  };
  const handlers = new Map([
    ["SIGTERM", jest.fn()],
    ["SIGINT", jest.fn()],
  ]);
  expect(() => rollbackHandlers(processObj, handlers, undefined).removeHandlers()).toThrow(
    "failed",
  );
  expect(processObj.off).toHaveBeenCalledTimes(2);
});

test("preserves the first falsy rollback failure", () => {
  const processObj = {
    off: jest
      .fn()
      .mockImplementationOnce(() => {
        throw null;
      })
      .mockImplementationOnce(() => {
        throw new Error("second failure");
      }),
    listeners: () => [],
  };
  const handlers = new Map([
    ["SIGTERM", jest.fn()],
    ["SIGINT", jest.fn()],
  ]);
  let caught = false;
  try {
    rollbackHandlers(processObj, handlers).removeHandlers();
  } catch (error) {
    caught = true;
    expect(error).toBeNull();
  }
  expect(caught).toBe(true);
  expect(processObj.off).toHaveBeenCalledTimes(2);
});
