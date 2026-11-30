import { expect, test, jest } from "@jest/globals";
import rollbackRegistration from "../../../src/signals/registration/rollback.mjs";

test("attempts cleanup and suppresses its failure", () => {
  const abortRegistration = {
    removeHandlers: jest.fn(() => {
      throw new Error("cleanup failed");
    }),
  };

  expect(() => rollbackRegistration(abortRegistration)).not.toThrow();
  expect(abortRegistration.removeHandlers).toHaveBeenCalledTimes(1);
});

test("runs cleanup when it succeeds", () => {
  const abortRegistration = { removeHandlers: jest.fn() };

  rollbackRegistration(abortRegistration);

  expect(abortRegistration.removeHandlers).toHaveBeenCalledTimes(1);
});
