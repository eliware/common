import { jest } from "@jest/globals";
import validateSignal from "../../../src/errors/validation/signal.mjs";

test("validates both abort signal methods", () => {
  expect(validateSignal(undefined)).toBeUndefined();
  expect(
    validateSignal({ addEventListener: jest.fn(), removeEventListener: jest.fn() }),
  ).toBeUndefined();
  expect(() => validateSignal({})).toThrow("signal must provide addEventListener");
  expect(() => validateSignal({ addEventListener: jest.fn() })).toThrow(
    "signal must provide removeEventListener",
  );
});
