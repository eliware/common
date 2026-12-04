import { expect, jest, test } from "@jest/globals";
import createShutdownState from "../../../../src/signals/lifecycle/before/shutdown-state.mjs";

test("sets shutdown state and stores the new shutdown promise", async () => {
  const setShuttingDown = jest.fn();
  const setShutdownPromise = jest.fn();
  const beginShutdown = createShutdownState({ setShuttingDown, setShutdownPromise });

  const shutdown = beginShutdown();

  expect(setShuttingDown).toHaveBeenCalledWith(true);
  expect(setShutdownPromise).toHaveBeenCalledWith(shutdown.promise);
  expect(shutdown.promise).toEqual(expect.any(Promise));
  shutdown.resolve();
  await shutdown.promise;
});
