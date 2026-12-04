import { expect, jest, test } from "@jest/globals";
import recoverHandlerSetup from "../../../../src/signals/lifecycle/handlers/recover-setup-failure.mjs";

function createProcessObj() {
  const attached = new Map();
  return {
    attached,
    off: jest.fn((event) => attached.delete(event)),
    listeners: jest.fn((event) => (attached.has(event) ? [attached.get(event)] : [])),
  };
}

test("preserves the setup error after successful rollback", () => {
  const error = new Error("setup failed");
  const processObj = createProcessObj();
  const handler = jest.fn();
  processObj.attached.set("SIGTERM", handler);

  expect(() =>
    recoverHandlerSetup({
      error,
      processObj,
      listeners: new Map([["SIGTERM", handler]]),
      beforeExitListener: undefined,
    }),
  ).toThrow(error);
  expect(processObj.attached.size).toBe(0);
});

test("attaches retryable recovery when rollback fails", () => {
  const error = new Error("setup failed");
  const processObj = createProcessObj();
  const handler = jest.fn();
  processObj.attached.set("SIGTERM", handler);
  processObj.off.mockImplementation(() => {
    throw new Error("remove failed");
  });

  expect(() =>
    recoverHandlerSetup({
      error,
      processObj,
      listeners: new Map([["SIGTERM", handler]]),
      beforeExitListener: undefined,
    }),
  ).toThrow(error);
  expect(error).toHaveProperty("cleanupError.message", "remove failed");
  expect(error.registration).toEqual(
    expect.objectContaining({ removeHandlers: expect.any(Function) }),
  );
});
