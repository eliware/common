import { jest } from "@jest/globals";
import removeProcessListener from "../../../src/errors/cleanup/listener.mjs";

test("removes the selected process listener", () => {
  const handler = jest.fn();
  const processObj = {
    off: jest.fn(),
    listeners: jest.fn().mockReturnValueOnce([handler]).mockReturnValueOnce([]),
  };

  removeProcessListener({ processObj, remove: "off", event: "warning", handler });

  expect(processObj.off).toHaveBeenCalledWith("warning", handler);
});

test("rejects removals that return false", () => {
  const handler = jest.fn();
  const processObj = { off: jest.fn(() => false), listeners: jest.fn(() => [handler]) };

  expect(() =>
    removeProcessListener({ processObj, remove: "off", event: "warning", handler }),
  ).toThrow("processObj rejected removal for warning");
});

test("rejects removals that leave the listener attached", () => {
  const handler = jest.fn();
  const processObj = { off: jest.fn(), listeners: jest.fn(() => [handler]) };

  expect(() =>
    removeProcessListener({ processObj, remove: "off", event: "warning", handler }),
  ).toThrow("processObj did not remove listener for warning");
});

test("accepts removals after listener inspection confirms detachment", () => {
  const handler = jest.fn();
  const processObj = {
    off: jest.fn(),
    listeners: jest.fn().mockReturnValueOnce([handler]).mockReturnValueOnce([]),
  };

  expect(
    removeProcessListener({ processObj, remove: "off", event: "warning", handler }),
  ).toBeUndefined();
});

test("marks a listener detached when removal throws after detaching it", () => {
  const handler = jest.fn();
  let attached = true;
  const removalError = Error("off failed after removal");
  const processObj = {
    listeners: jest.fn(() => (attached ? [handler] : [])),
    off: jest.fn(() => {
      attached = false;
      throw removalError;
    }),
  };
  const markDetached = jest.fn();
  expect(() =>
    removeProcessListener({ processObj, remove: "off", event: "warning", handler, markDetached }),
  ).toThrow(removalError);
  expect(markDetached).toHaveBeenCalledTimes(1);
});

test("marks a listener detached when removal returns false after detaching it", () => {
  const handler = jest.fn();
  let attached = true;
  const processObj = {
    listeners: jest.fn(() => (attached ? [handler] : [])),
    off: jest.fn(() => {
      attached = false;
      return false;
    }),
  };
  const markDetached = jest.fn();
  expect(() =>
    removeProcessListener({ processObj, remove: "off", event: "warning", handler, markDetached }),
  ).toThrow("processObj rejected removal for warning");
  expect(markDetached).toHaveBeenCalledTimes(1);
});

test("preserves a removal error when detached state has no callback", () => {
  const handler = jest.fn();
  let attached = true;
  const removalError = Error("remove failed");
  const processObj = {
    listeners: jest.fn(() => (attached ? [handler] : [])),
    off: jest.fn(() => {
      attached = false;
      throw removalError;
    }),
  };
  expect(() =>
    removeProcessListener({ processObj, remove: "off", event: "warning", handler }),
  ).toThrow(removalError);
});

test("rejects invalid listener inspection results", () => {
  const processObj = { off: jest.fn(), listeners: jest.fn(() => undefined) };

  expect(() =>
    removeProcessListener({ processObj, remove: "off", event: "warning", handler: jest.fn() }),
  ).toThrow("processObj.listeners must return an array");
});

test("rejects invalid listener inspection after removal", () => {
  const handler = jest.fn();
  const processObj = {
    off: jest.fn(),
    listeners: jest.fn().mockReturnValueOnce([handler]).mockReturnValueOnce(undefined),
  };

  expect(() =>
    removeProcessListener({ processObj, remove: "off", event: "warning", handler }),
  ).toThrow("processObj.listeners must return an array");
});
