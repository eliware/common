import { jest } from "@jest/globals";
import markDetachedAfterRemoval from "../../../src/errors/cleanup/detached-state.mjs";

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
