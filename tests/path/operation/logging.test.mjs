import createOperationLogger from "../../../src/path/operation/logging.mjs";

test("logs successful path operations with their result type", () => {
  const logger = { log: jest.fn() };
  const execute = createOperationLogger(logger);
  expect(execute("path", "directory", { segmentCount: 1 }, () => "result")).toBe("result");
  expect(logger.log).toHaveBeenCalledWith({
    level: "debug",
    message: "Path operation completed",
    operation: "path",
    inputType: "directory",
    segmentCount: 1,
    resultType: "string",
  });
});

test("logs and rethrows path operation failures", () => {
  const logger = { log: jest.fn() };
  const execute = createOperationLogger(logger);
  const error = Error("failed");
  expect(() =>
    execute("path", "directory", {}, () => {
      throw error;
    }),
  ).toThrow(error);
  expect(logger.log).toHaveBeenCalledWith({
    level: "error",
    message: "Path operation failed",
    operation: "path",
    inputType: "directory",
  });
});
import { jest } from "@jest/globals";
