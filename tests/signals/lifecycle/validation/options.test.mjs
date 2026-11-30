import { expect, test } from "@jest/globals";
import validateOptions from "../../../../src/signals/lifecycle/validation/options.mjs";

test("accepts valid process and hook options", () => {
  expect(() =>
    validateOptions({
      processObj: {
        on() {},
        off() {},
        listeners() {
          return [];
        },
      },
      shutdownHook() {},
      signal: undefined,
    }),
  ).not.toThrow();
});

test("requires a process event method", () => {
  expect(() =>
    validateOptions({ processObj: {}, shutdownHook: undefined, signal: undefined }),
  ).toThrow("processObj.on must be a function");
});

test("requires a function shutdown hook", () => {
  expect(() =>
    validateOptions({
      processObj: {
        on() {},
        off() {},
        listeners() {
          return [];
        },
      },
      shutdownHook: true,
      signal: undefined,
    }),
  ).toThrow("shutdownHook must be a function");
});

test("requires a valid abort signal", () => {
  expect(() =>
    validateOptions({
      processObj: {
        on() {},
        off() {},
        listeners() {
          return [];
        },
      },
      signal: {},
    }),
  ).toThrow("signal must provide addEventListener");
});

test("requires abort listener removal support", () => {
  expect(() =>
    validateOptions({
      processObj: { on() {}, off() {}, listeners: () => [] },
      signal: { addEventListener() {} },
    }),
  ).toThrow("signal must provide removeEventListener");
});

test("requires a process removal method", () => {
  expect(() => validateOptions({ processObj: { on() {} } })).toThrow(
    "processObj.off must be a function",
  );
});

test("requires a process listener inspection method", () => {
  expect(() => validateOptions({ processObj: { on() {}, off() {} } })).toThrow(
    "processObj.listeners must be a function",
  );
});
