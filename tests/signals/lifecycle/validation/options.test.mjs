import { expect, test } from "@jest/globals";
import validateOptions from "../../../../src/signals/lifecycle/validation/options.mjs";

test("accepts valid process and hook options", () => {
  expect(() =>
    validateOptions({ processObj: { on() {}, off() {} }, shutdownHook() {}, signal: undefined }),
  ).not.toThrow();
});

test("requires a process event method", () => {
  expect(() =>
    validateOptions({ processObj: {}, shutdownHook: undefined, signal: undefined }),
  ).toThrow("processObj.on must be a function");
});

test("requires a function shutdown hook", () => {
  expect(() =>
    validateOptions({ processObj: { on() {}, off() {} }, shutdownHook: true, signal: undefined }),
  ).toThrow("shutdownHook must be a function");
});

test("requires a valid abort signal", () => {
  expect(() => validateOptions({ processObj: { on() {}, off() {} }, signal: {} })).toThrow(
    "signal must provide addEventListener",
  );
});

test("requires a process removal method", () => {
  expect(() => validateOptions({ processObj: { on() {} } })).toThrow(
    "processObj.off must be a function",
  );
});
