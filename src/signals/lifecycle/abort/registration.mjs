import createAbortCleanup from "./cleanup.mjs";
import createAbortListener from "./listener.mjs";
import aggregateCleanup from "./aggregate-cleanup.mjs";

const createAbortRegistration = ({ signal, removeHandlers }) => {
  const abortCleanup = createAbortCleanup({ signal });
  let abortListener;
  const cleanup = () =>
    aggregateCleanup(() => abortCleanup.remove(abortListener.getHandler()), removeHandlers);
  abortListener = createAbortListener({ signal, onAbort: cleanup });

  return { attach: abortListener.attach, removeHandlers: cleanup };
};

export default createAbortRegistration;
