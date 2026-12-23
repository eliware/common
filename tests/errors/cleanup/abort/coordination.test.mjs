import { jest } from "@jest/globals";
import createAbortCoordination from "../../../../src/errors/cleanup/abort/coordination.mjs";

test("records an abort during attachment", () => {
  const abort = jest.fn();
  const coordination = createAbortCoordination(abort);
  coordination.listener();
  expect(coordination.finish()).toBe(true);
  expect(abort).toHaveBeenCalledTimes(1);
});

test("does not mark an abort after attachment as synchronous", () => {
  const abort = jest.fn();
  const coordination = createAbortCoordination(abort);
  expect(coordination.finish()).toBe(false);
  coordination.listener();
  expect(coordination.finish()).toBe(false);
  expect(abort).toHaveBeenCalledTimes(1);
});
