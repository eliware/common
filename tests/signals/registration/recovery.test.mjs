import { expect, jest, test } from "@jest/globals";
import createRecoveryRegistration from "../../../src/signals/registration/recovery.mjs";

test("removes recovery state after successful handler cleanup", () => {
  const processObj = {};
  const removeHandlers = jest.fn();
  const deleteRegistration = jest.fn();
  const registration = createRecoveryRegistration({
    processObj,
    removeHandlers,
    deleteRegistration,
  });

  registration.recovery.removeHandlers();

  expect(removeHandlers).toHaveBeenCalledTimes(1);
  expect(deleteRegistration).toHaveBeenCalledWith(processObj);
});

test("keeps recovery state when handler cleanup fails", () => {
  const processObj = {};
  const error = new Error("cleanup failed");
  const removeHandlers = jest.fn(() => {
    throw error;
  });
  const deleteRegistration = jest.fn();
  const registration = createRecoveryRegistration({
    processObj,
    removeHandlers,
    deleteRegistration,
  });

  expect(() => registration.recovery.removeHandlers()).toThrow(error);
  expect(deleteRegistration).not.toHaveBeenCalled();
});
