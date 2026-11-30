import { expect, test, jest } from "@jest/globals";
import registerHandlers from "../../src/errors/registration.mjs";

test("exports a handler registration function", () => {
  expect(registerHandlers).toEqual(expect.any(Function));
});

test("validates options before it installs handlers", () => {
  const processObj = {
    on: jest.fn(),
    off: jest.fn(),
    listeners: jest.fn(() => []),
  };

  expect(() =>
    registerHandlers({
      processObj,
      events: ["warning"],
      log: { debug() {}, error() {}, warn() {} },
      signal: { addEventListener() {} },
    }),
  ).toThrow("signal must provide removeEventListener");
  expect(processObj.on).not.toHaveBeenCalled();
});
