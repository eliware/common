import { jest } from "@jest/globals";
import markDetachedAfterRemoval from "../../../src/errors/cleanup/detached-state.mjs";
import reconcileListenerRemoval from "../../../src/errors/cleanup/reconcile-listener-removal.mjs";

test("marks a handler detached when the source no longer lists it", () => {
  const handler = jest.fn();
  const markDetached = jest.fn();
  const processObj = { listeners: jest.fn(() => []) };

  markDetachedAfterRemoval({ processObj, event: "warning", handler, markDetached });

  expect(markDetached).toHaveBeenCalledTimes(1);
});

test("does not mark a handler detached when the source still lists it", () => {
  const handler = jest.fn();
  const markDetached = jest.fn();
  const processObj = { listeners: jest.fn(() => [handler]) };

  markDetachedAfterRemoval({ processObj, event: "warning", handler, markDetached });

  expect(markDetached).not.toHaveBeenCalled();
});

test("ignores failed or invalid listener inspection", () => {
  const markDetached = jest.fn();

  expect(() =>
    markDetachedAfterRemoval({
      processObj: { listeners: jest.fn(() => undefined) },
      event: "warning",
      handler: jest.fn(),
      markDetached,
    }),
  ).not.toThrow();
  expect(() =>
    markDetachedAfterRemoval({
      processObj: {
        listeners: jest.fn(() => {
          throw Error("inspection failed");
        }),
      },
      event: "warning",
      handler: jest.fn(),
      markDetached,
    }),
  ).not.toThrow();
  expect(markDetached).not.toHaveBeenCalled();
});
test("allows detached state reconciliation without a callback", () => {
  expect(() =>
    markDetachedAfterRemoval({
      processObj: { listeners: jest.fn(() => []) },
      event: "warning",
      handler: jest.fn(),
    }),
  ).not.toThrow();
});

test("preserves removal failures after the source detaches the handler", () => {
  const handler = jest.fn();
  const markDetached = jest.fn();
  const error = Error("off failed after removal");
  const processObj = { listeners: jest.fn(() => []) };

  expect(() =>
    reconcileListenerRemoval({
      processObj,
      event: "warning",
      handler,
      markDetached,
      removal: { failed: true, error },
    }),
  ).toThrow(error);
  expect(markDetached).toHaveBeenCalledTimes(1);
});
