import createShutdownHookRunner from "../../../../src/signals/lifecycle/hooks/runner.mjs";

test("runs hooks in order and continues after failures", async () => {
  const calls = [];
  const failureCount = { value: 0 };
  const runner = createShutdownHookRunner({
    hooks: [
      async () => {
        calls.push("one");
        throw Error("hook failed");
      },
      async () => calls.push("two"),
    ],
    logSafely: () => failureCount.value++,
  });
  await runner.run("SIGTERM");
  expect(calls).toEqual(["one", "two"]);
  expect(failureCount.value).toBe(1);
  expect(runner.isRunning()).toBe(false);
});
