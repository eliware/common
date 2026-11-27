import createAbortCleanup from "./cleanup.mjs";
import createAbortListener from "./listener.mjs";

function createAbortListenerRegistration({ signal, onAbort }) {
  const abortCleanup = createAbortCleanup({ signal });
  const abortListener = createAbortListener({ signal, onAbort });

  return {
    attach: abortListener.attach,
    remove: () => abortCleanup.remove(abortListener.getHandler()),
  };
}

export default createAbortListenerRegistration;
