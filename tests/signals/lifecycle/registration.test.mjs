import { expect, test } from "@jest/globals";
import __moduleMethods from "../../../src/signals/lifecycle/registration.mjs";
const { getRegistration, setRegistration, deleteRegistration } = __moduleMethods;
import registerSignals from "../../../src/signals/index.mjs";

test("stores registrations by process-like object", () => {
  const processObj = {};
  const registration = {};
  setRegistration(processObj, registration);
  expect(getRegistration(processObj)).toBe(registration);
  expect(deleteRegistration(processObj)).toBe(true);
  expect(getRegistration(processObj)).toBeUndefined();
});

test("rejects a shutdown hook after shutdown starts", async () => {
  const processObj = {
    on() {},
    off() {},
    listeners() {
      return [];
    },
    exit() {},
  };
  const log = { debug() {}, warn() {}, error() {} };
  const registration = registerSignals({ processObj, log, signals: [] });
  await registration.shutdown();
  expect(() => registerSignals({ processObj, log, signals: [], shutdownHook() {} })).toThrow(
    "Cannot add a cleanup function after shutdown starts",
  );
});
