import log from "../../src/log/default.mjs";
import { log as publicLog } from "../../src/log/index.mjs";

test("shares the default logger with the public entry point", () => {
  expect(publicLog).toBe(log);
});
