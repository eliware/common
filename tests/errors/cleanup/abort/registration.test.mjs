import { jest } from "@jest/globals";
import createAbortRegistration from "../../../../src/errors/cleanup/abort/registration.mjs";

test("removes the assigned abort listener", () => {
  const signal = { removeEventListener: jest.fn() };
  const registration = createAbortRegistration(signal);
  const listener = jest.fn();
  registration.setListener(listener);

  registration.remove(jest.fn());

  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", listener);
});

test("uses the cleanup callback when no abort listener was assigned", () => {
  const signal = { removeEventListener: jest.fn() };
  const registration = createAbortRegistration(signal);
  const fallback = jest.fn();

  registration.remove(fallback);

  expect(signal.removeEventListener).toHaveBeenCalledWith("abort", fallback);
});
