import { jest } from "@jest/globals";
import validateProcessObject from "../../../src/errors/validation/process-object.mjs";

test("selects off when the process object provides it", () => {
  expect(
    validateProcessObject({ on: jest.fn(), off: jest.fn(), listeners: jest.fn(() => []) }),
  ).toBe("off");
});

test("requires process object event methods", () => {
  expect(() => validateProcessObject({})).toThrow("on method");
  expect(() => validateProcessObject({ on: jest.fn() })).toThrow("off method");
});

test("requires listener inspection", () => {
  expect(() => validateProcessObject({ on: jest.fn(), off: jest.fn() })).toThrow(
    "listeners method",
  );
});
