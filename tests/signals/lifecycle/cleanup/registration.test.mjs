import { jest } from "@jest/globals";
import clearRegistration from "../../../../src/signals/lifecycle/cleanup/registration.mjs";

test("deletes the process registration", () => {
  const processObj = {};
  const deleteRegistration = jest.fn();

  clearRegistration(processObj, deleteRegistration);

  expect(deleteRegistration).toHaveBeenCalledWith(processObj);
});
