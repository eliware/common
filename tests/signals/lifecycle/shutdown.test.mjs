import { expect, test, jest } from "@jest/globals";
import createShutdown from "../../../src/signals/lifecycle/shutdown.mjs";
import registerSignals from "../../../src/signals/index.mjs";
const makeLog = (error = jest.fn(), overrides = {}) => ({
  debug: jest.fn(),
  warn: jest.fn(),
  error,
  ...overrides,
});
const makeLifecycle = (hooks, options = {}) =>
  createShutdown({ hooks, log: makeLog(), processObj: {}, exit: false, exitCode: 0, ...options });
const makeProcess = () =>
  Object.fromEntries(["on", "off", "listeners", "exit"].map((name) => [name, jest.fn(() => [])]));
const makeContext = () => ({ processObj: makeProcess(), log: makeLog() });
const failLog = () => {
  throw Error("logger failed");
};
const makeRegistration = (signals, shutdownHook, options = {}) => {
  const context = makeContext();
  return {
    ...context,
    registration: registerSignals({ ...context, signals, shutdownHook, ...options }),
  };
};
test("runs shutdown hooks when the debug logger fails", async () => {
  const hook = jest.fn();
  const lifecycle = makeLifecycle([hook], {
    log: makeLog(jest.fn(), { debug: failLog }),
  });
  await lifecycle.shutdown();
  expect(hook).toHaveBeenCalledWith("manual");
});
test("logs no cleanup error details and continues with later hooks", async () => {
  const privateValue = "private-token-value";
  const error = new Error(`cleanup failed: ${privateValue}`);
  error.privateField = privateValue;
  const log = makeLog();
  const laterHook = jest.fn();
  const lifecycle = makeLifecycle(
    [
      () => {
        throw error;
      },
      laterHook,
    ],
    { log },
  );

  await lifecycle.shutdown();

  expect(log.error).toHaveBeenCalledWith("A shutdown cleanup function failed.");
  expect(JSON.stringify(log.error.mock.calls)).not.toContain(privateValue);
  expect(JSON.stringify(log.error.mock.calls)).not.toContain(error.message);
  expect(JSON.stringify(log.error.mock.calls)).not.toContain(error.stack);
  expect(laterHook).toHaveBeenCalledWith("manual");
});
test("does not exit after manual shutdown", async () => {
  const hook = jest.fn();
  const { processObj, registration } = makeRegistration([], hook);
  await registration.shutdown();
  expect(hook).toHaveBeenCalledWith("manual");
  expect(processObj.exit).not.toHaveBeenCalled();
});
test("does not start shutdown after deactivation", async () => {
  const hook = jest.fn();
  const lifecycle = makeLifecycle([hook]);
  lifecycle.deactivate();
  await lifecycle.shutdown();
  expect(hook).not.toHaveBeenCalled();
});
test("keeps the first shutdown promise when beforeExit overlaps", async () => {
  let finishHook;
  const hook = jest.fn(() => new Promise((resolve) => (finishHook = resolve)));
  const { processObj, registration } = makeRegistration([], hook);
  const shutdown = registration.shutdown();
  const beforeExit = processObj.on.mock.calls.find(([event]) => event === "beforeExit")[1];
  const beforeExitShutdown = beforeExit(0);
  expect(beforeExitShutdown).toBe(shutdown);
  expect(hook).toHaveBeenCalledTimes(1);
  finishHook();
  await Promise.all([shutdown, beforeExitShutdown]);
});
test("exits after hooks when a signal arrives during beforeExit", async () => {
  let finishHook;
  const hook = jest.fn(() => new Promise((resolve) => (finishHook = resolve)));
  const { processObj } = makeRegistration(["SIGTERM"], hook);
  const beforeExit = processObj.on.mock.calls.find(([event]) => event === "beforeExit")[1];
  const onSignal = processObj.on.mock.calls.find(([event]) => event === "SIGTERM")[1];
  const pending = beforeExit(0);
  onSignal();
  expect(processObj.exit).not.toHaveBeenCalled();
  finishHook();
  await pending;
  expect(processObj.exit).toHaveBeenCalledWith(0);
});
test("exits after manual shutdown hooks when a signal arrives during cleanup", async () => {
  let finishHook;
  const hook = jest.fn(() => new Promise((resolve) => (finishHook = resolve)));
  const { processObj, registration } = makeRegistration(["SIGTERM"], hook);
  const onSignal = processObj.on.mock.calls.find(([event]) => event === "SIGTERM")[1];
  const pending = registration.shutdown();
  onSignal();
  expect(processObj.exit).not.toHaveBeenCalled();
  finishHook();
  await pending;
  expect(processObj.exit).toHaveBeenCalledWith(0);
});
test("exits when a signal arrives after beforeExit hooks finish", async () => {
  const { processObj } = makeRegistration(["SIGTERM"]);
  const beforeExit = processObj.on.mock.calls.find(([event]) => event === "beforeExit")[1];
  const onSignal = processObj.on.mock.calls.find(([event]) => event === "SIGTERM")[1];
  await beforeExit(0);
  onSignal();
  expect(processObj.exit).toHaveBeenCalledWith(0);
});
test("prevents concurrent public shutdown and uses its first label", async () => {
  const { processObj, log } = makeContext();
  const first = jest.fn(async () => {
    throw new Error("first");
  });
  const second = jest.fn(async () => undefined);
  const registration = registerSignals({
    processObj,
    log,
    signals: [],
    shutdownHook: first,
    exitCode: 7,
  });
  registerSignals({ processObj, log, signals: [], shutdownHook: second, exitCode: 7 });
  const one = registration.shutdown("SIGTERM");
  const two = registration.shutdown("SIGINT");
  await Promise.all([one, two]);
  expect(second).toHaveBeenCalledWith("SIGTERM");
  expect(processObj.exit).not.toHaveBeenCalled();
  expect(log.warn).toHaveBeenCalledWith("Received SIGINT during shutdown.");
});
test("does not rerun public hooks after beforeExit", async () => {
  const hook = jest.fn();
  const { processObj, registration } = makeRegistration([], hook);
  const beforeExit = processObj.on.mock.calls.find(([event]) => event === "beforeExit")[1];
  await beforeExit(0);
  await registration.shutdown("manual");
  await beforeExit(0);
  expect(hook).toHaveBeenCalledTimes(1);
});
