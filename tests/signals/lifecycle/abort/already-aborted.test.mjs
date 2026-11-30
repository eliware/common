import { expect, test } from "@jest/globals";
import isAlreadyAborted from "../../../../src/signals/lifecycle/abort/already-aborted.mjs";

test("detects an aborted signal", () => {
  expect(isAlreadyAborted({ aborted: true })).toBe(true);
});

test("detects a signal that is not aborted", () => {
  expect(isAlreadyAborted({ aborted: false })).toBe(false);
});

test("treats a missing signal as not aborted", () => {
  expect(isAlreadyAborted(undefined)).toBe(false);
});
