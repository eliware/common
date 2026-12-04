import { expect, jest, test } from "@jest/globals";
import installBeforeExitListener from "../../../../src/signals/lifecycle/handlers/before-exit.mjs";

test("installs an active beforeExit listener", () => {
  const processObj = { on: jest.fn() };
  const onBeforeExit = jest.fn();
  const onListenerCreated = jest.fn();
  const listener = installBeforeExitListener({
    processObj,
    onBeforeExit,
    isActive: () => true,
    onListenerCreated,
  });

  expect(processObj.on).toHaveBeenCalledWith("beforeExit", listener);
  expect(onListenerCreated).toHaveBeenCalledWith(listener);
  listener(4);
  expect(onBeforeExit).toHaveBeenCalledWith(4);
});

test("keeps inactive beforeExit listeners from running", () => {
  const onBeforeExit = jest.fn();
  const listener = installBeforeExitListener({
    processObj: { on: jest.fn() },
    onBeforeExit,
    isActive: () => false,
    onListenerCreated: jest.fn(),
  });

  listener(4);

  expect(onBeforeExit).not.toHaveBeenCalled();
});
