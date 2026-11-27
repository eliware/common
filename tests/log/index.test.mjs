import log, { createLogger, log as namedLog } from "../../src/log/index.mjs";
import { expect, test } from "@jest/globals";

test("exposes the logging API from its package entry point", () => {
  expect(log).toBe(namedLog);
  expect(log.info).toEqual(expect.any(Function));
  expect(createLogger).toEqual(expect.any(Function));
});
