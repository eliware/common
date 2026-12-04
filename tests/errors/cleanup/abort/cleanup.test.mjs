import { jest } from "@jest/globals";
import cleanupAbortListener from "../../../../src/errors/cleanup/abort/cleanup.mjs";

test("preserves abort listener removal failures", () => {
  const error = new Error("removal failed");
  const signal = {
    removeEventListener: jest.fn(() => {
      throw error;
    }),
  };

  expect(() => cleanupAbortListener({ signal, abortListener: jest.fn() })).toThrow(error);
});
