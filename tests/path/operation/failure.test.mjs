import { jest } from "@jest/globals";
import logOperationFailure from "../../../src/path/operation/failure.mjs";

test("logs a path failure and rethrows the original error", () => {
  const logger = { log: jest.fn() };
  const error = Error("failed");

  expect(() =>
    logOperationFailure(logger, "path", "directory", { segmentCount: 1 }, error),
  ).toThrow(error);
  expect(logger.log).toHaveBeenCalledWith({
    level: "error",
    message: "Path operation failed",
    operation: "path",
    inputType: "directory",
    segmentCount: 1,
  });
});
