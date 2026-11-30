import { expect, test, jest } from "@jest/globals";
import validateRegistrationOptions from "../../../src/errors/registration/validate-options.mjs";

test("returns normalized events and the selected removal method", () => {
  const processObj = {
    on: jest.fn(),
    off: jest.fn(),
    listeners: jest.fn(() => []),
  };
  const log = { debug: jest.fn(), error: jest.fn(), warn: jest.fn() };

  expect(validateRegistrationOptions({ processObj, log, events: ["warning", "warning"] })).toEqual({
    selected: ["warning"],
    remove: "off",
  });
});
