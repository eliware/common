import { AsyncLocalStorage } from "node:async_hooks";

const createHookRunner = ({ hooks, onError }) => {
  const hookContext = new AsyncLocalStorage();

  const run = async (receivedSignal) => {
    for (const hook of hooks) {
      try {
        await hookContext.run(true, () => hook(receivedSignal));
      } catch {
        onError();
      }
    }
  };

  return { run, isRunning: () => Boolean(hookContext.getStore()) };
};

export default createHookRunner;
