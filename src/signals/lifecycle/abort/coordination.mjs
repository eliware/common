import createAbortListenerRegistration from "./listener-registration.mjs";
import createRegistrationCleanup from "./registration-cleanup.mjs";

function createAbortCoordination({ signal, removeHandlers }) {
  let listenerRegistration;
  let attaching = false;
  let abortPending = false;
  const cleanup = createRegistrationCleanup({
    removeAbortListener: () => listenerRegistration.remove(),
    removeHandlers,
  });
  listenerRegistration = createAbortListenerRegistration({
    signal,
    onAbort: () => {
      if (attaching) abortPending = true;
      else cleanup();
    },
  });

  const attach = () => {
    attaching = true;
    try {
      listenerRegistration.attach();
    } finally {
      attaching = false;
    }
    if (abortPending) cleanup();
  };

  return {
    attach,
    removeHandlers: cleanup,
    getRemoved: cleanup.getRemoved,
  };
}

export default createAbortCoordination;
