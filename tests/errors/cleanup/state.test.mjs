import { expect, test, jest } from "@jest/globals";
import runCleanupState from "../../../src/errors/cleanup/state.mjs";

test("marks cleanup complete after the operation succeeds", () => {
  const registration = { removed: false };
  const remove = jest.fn();

  runCleanupState(registration, remove);

  expect(registration.removed).toBe(true);
  expect(remove).toHaveBeenCalledTimes(1);
});

test("restores the active state when cleanup fails", () => {
  const registration = { removed: false };
  const failure = new Error("cleanup failed");

  expect(() =>
    runCleanupState(registration, () => {
      throw failure;
    }),
  ).toThrow(failure);
  expect(registration.removed).toBe(false);
});

test("skips cleanup after the registration is removed", () => {
  const registration = { removed: true };
  const remove = jest.fn();

  runCleanupState(registration, remove);

  expect(remove).not.toHaveBeenCalled();
});
