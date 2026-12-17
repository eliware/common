import { jest } from "@jest/globals";
import removeListeners from "../../../../src/signals/lifecycle/cleanup/listeners.mjs";

test("retains the first failure and retries only unfinished removals", () => {
  const skipped = jest.fn();
  const first = jest.fn();
  const second = jest.fn();
  const third = jest.fn();
  const handlers = [
    ["SIGINT", skipped],
    ["SIGTERM", first],
    ["SIGHUP", second],
    ["beforeExit", third],
  ];
  const removed = new Set([skipped]);
  const attached = new Map(handlers);
  const processObj = {
    listeners: (event) => (attached.has(event) ? [attached.get(event)] : []),
    off: jest
      .fn()
      .mockImplementation((event) => attached.delete(event))
      .mockImplementationOnce(() => {
        throw undefined;
      })
      .mockImplementationOnce(() => {
        throw new Error("second failure");
      }),
  };
  let caught = false;
  try {
    removeListeners(processObj, handlers, removed);
  } catch (error) {
    caught = true;
    expect(error).toBeUndefined();
  }
  expect(caught).toBe(true);
  expect(removed).toEqual(new Set([skipped, third]));
  removeListeners(processObj, handlers, removed);
  expect(removed).toEqual(new Set([skipped, first, second, third]));
  expect(processObj.off).toHaveBeenCalledTimes(5);
});
