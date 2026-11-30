import { expect, test, jest } from "@jest/globals";
import rollbackRegistration from "../../../src/signals/registration/rollback.mjs";

test("reports cleanup failure so registration can retain recovery state", () => {
  const abortRegistration = {
    removeHandlers: jest.fn(() => {
      throw new Error("cleanup failed");
    }),
  };

  expect(() => rollbackRegistration(abortRegistration)).toThrow("cleanup failed");
  expect(abortRegistration.removeHandlers).toHaveBeenCalledTimes(1);
});

test("runs cleanup when it succeeds", () => {
  const abortRegistration = { removeHandlers: jest.fn() };

  rollbackRegistration(abortRegistration);

  expect(abortRegistration.removeHandlers).toHaveBeenCalledTimes(1);
});
