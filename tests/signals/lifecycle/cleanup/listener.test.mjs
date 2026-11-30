import { expect, test, jest } from "@jest/globals";
import removeSignalListener from "../../../../src/signals/lifecycle/cleanup/listener.mjs";

test("keeps cleanup pending when off leaves a listener attached", () => {
  const handler = jest.fn();
  const processObj = { off: jest.fn(), listeners: jest.fn(() => [handler]) };

  expect(() => removeSignalListener({ processObj, event: "SIGTERM", handler })).toThrow(
    "processObj did not remove listener for SIGTERM",
  );
  expect(processObj.off).toHaveBeenCalledWith("SIGTERM", handler);
});

test("attempts removal when a listener was removed before cleanup retries", () => {
  const handler = jest.fn();
  const processObj = { off: jest.fn(), listeners: jest.fn(() => []) };

  expect(() => removeSignalListener({ processObj, event: "SIGTERM", handler })).not.toThrow();
  expect(processObj.off).toHaveBeenCalledWith("SIGTERM", handler);
});
