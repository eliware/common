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
