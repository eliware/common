import { jest } from "@jest/globals";
import createBeforeExitRegistration from "../../../../src/signals/lifecycle/before/exit-registration.mjs";

test("assembles the before-exit handler from lifecycle callbacks", () => {
  const promise = Promise.resolve();
  const getShutdownPromise = jest.fn(() => promise);
  let savedPromise;
  const handler = createBeforeExitRegistration({
    isActive: () => true,
    isShuttingDown: () => true,
    getShutdownPromise,
    setShuttingDown: jest.fn(),
    setShutdownPromise: (value) => {
      savedPromise = value;
    },
    logSafely: jest.fn(),
    runHooks: jest.fn(),
    onHooksFinished: jest.fn(),
  });
  expect(handler(0)).toBe(promise);
  expect(getShutdownPromise).toHaveBeenCalledTimes(1);
  expect(savedPromise).toBeUndefined();
});
