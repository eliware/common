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

test("rejects invalid listener inspection results", () => {
  const processObj = { off: jest.fn(), listeners: jest.fn(() => undefined) };

  expect(() =>
    removeProcessListener({ processObj, remove: "off", event: "warning", handler: jest.fn() }),
  ).toThrow("processObj.listeners must return an array");
});

test("rejects removal when the handler is not attached", () => {
  const processObj = { off: jest.fn(), listeners: jest.fn(() => []) };

  expect(() =>
    removeProcessListener({ processObj, remove: "off", event: "warning", handler: jest.fn() }),
  ).toThrow("processObj did not contain listener for warning");
  expect(processObj.off).not.toHaveBeenCalled();
});

test("allows an already absent listener when configured", () => {
  const handler = jest.fn();
  const processObj = { off: jest.fn(), listeners: jest.fn(() => []) };

  expect(() =>
    removeProcessListener({
      processObj,
      remove: "off",
      event: "warning",
      handler,
      allowMissing: true,
    }),
  ).not.toThrow();
  expect(processObj.off).toHaveBeenCalledWith("warning", handler);
});

test("preserves removal failures after the source detaches the handler", () => {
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
