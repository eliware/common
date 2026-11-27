import { jest } from "@jest/globals";
import validateLogger from "../../../src/errors/validation/logger.mjs";

test("validates the required logger methods", () => {
  const logger = { error: jest.fn(), warn: jest.fn(), debug: jest.fn() };

  expect(validateLogger(logger)).toBeUndefined();
  expect(() => validateLogger({})).toThrow("logger must provide the error method");
  expect(() => validateLogger({ error: jest.fn() })).toThrow("logger must provide the warn method");
  expect(() => validateLogger({ error: jest.fn(), warn: jest.fn() })).toThrow(
    "logger must provide the debug method",
  );
});
