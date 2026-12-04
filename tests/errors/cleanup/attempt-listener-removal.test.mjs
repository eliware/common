import { jest } from "@jest/globals";
import attemptListenerRemoval from "../../../src/errors/cleanup/attempt-listener-removal.mjs";

test("reports a successful listener removal", () => {
  const handler = jest.fn();
  const processObj = { off: jest.fn() };

  expect(attemptListenerRemoval({ processObj, remove: "off", event: "warning", handler })).toEqual({
    failed: false,
    error: undefined,
  });
  expect(processObj.off).toHaveBeenCalledWith("warning", handler);
});

test("returns rejected and thrown removal errors", () => {
  const handler = jest.fn();
  const processObj = { off: jest.fn(() => false) };
  const rejected = attemptListenerRemoval({ processObj, remove: "off", event: "warning", handler });
  expect(rejected).toEqual({
    failed: true,
    error: new Error("processObj rejected removal for warning"),
  });

  const thrownError = new Error("removal failed");
  processObj.off.mockImplementation(() => {
    throw thrownError;
  });
  expect(attemptListenerRemoval({ processObj, remove: "off", event: "warning", handler })).toEqual({
    failed: true,
    error: thrownError,
  });
});

test("records a thrown undefined value as a failed removal", () => {
  const processObj = {
    off() {
      throw undefined;
    },
  };

  expect(
    attemptListenerRemoval({ processObj, remove: "off", event: "warning", handler: jest.fn() }),
  ).toEqual({ failed: true, error: undefined });
});
