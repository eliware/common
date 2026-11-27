import { jest } from "@jest/globals";
import finalizeCleanup from "../../../src/errors/cleanup/finalize.mjs";

function makeOptions(overrides = {}) {
  return {
    signal: undefined,
    registrations: { delete: jest.fn() },
    processObj: {},
    ...overrides,
  };
}

test("removes the registration", () => {
  const options = makeOptions();
  finalizeCleanup(options);
  expect(options.registrations.delete).toHaveBeenCalledWith(options.processObj);
});
