import { expect, test } from "@jest/globals";
import registrations from "../../../src/signals/lifecycle/registration.mjs";
import registerSignals from "../../../src/signals/index.mjs";

test("stores registrations by process-like object", () => {
  const processObj = {};
  const registration = {};
  registrations.set(processObj, registration);
  expect(registrations.get(processObj)).toBe(registration);
  expect(registrations.delete(processObj)).toBe(true);
  expect(registrations.get(processObj)).toBeUndefined();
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
