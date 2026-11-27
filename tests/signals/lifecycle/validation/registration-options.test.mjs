import validateRegistrationOptions from "../../../../src/signals/lifecycle/validation/registration-options.mjs";

const logger = { debug() {}, error() {}, warn() {} };
const processObj = {
  on() {},
  off() {},
  listeners() {
    return [];
  },
};

test("rejects invalid registration inputs before setup", () => {
  expect(() => validateRegistrationOptions(null)).toThrow("options must be an object");
  expect(() => validateRegistrationOptions({ processObj, exit: "false", log: logger })).toThrow(
    "exit must be a boolean",
  );
  expect(() =>
    validateRegistrationOptions({ processObj, signals: "SIGTERM", log: logger }),
  ).toThrow("signals must be an array of signal names");
});

test("returns validated defaults and selected signals", () => {
  const options = { processObj, log: logger };
  expect(validateRegistrationOptions(options)).toMatchObject({
    options,
    processObj,
    log: logger,
    signals: ["SIGTERM", "SIGINT", "SIGHUP"],
    exitCode: 0,
    exit: true,
  });
});

test("uses runtime defaults when options are omitted", () => {
  const result = validateRegistrationOptions();
  expect(result.processObj).toBe(process);
  expect(result.signals).toEqual(["SIGTERM", "SIGINT", "SIGHUP"]);
  expect(result.exitCode).toBe(0);
  expect(result.exit).toBe(true);
});
