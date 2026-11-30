import { expect, test, jest } from "@jest/globals";
import createAbortCoordination from "../../../../src/signals/lifecycle/abort/coordination.mjs";

test("coordinates abort events with process handler cleanup", () => {
  const controller = new AbortController();
  const removeHandlers = jest.fn();
  const coordination = createAbortCoordination({
    signal: controller.signal,
    removeHandlers,
  });

  coordination.attach();
  controller.abort();

  expect(removeHandlers).toHaveBeenCalledTimes(1);
  expect(coordination.getRemoved()).toBe(true);
});
