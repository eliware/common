import createAbortListenerRegistration from "./listener-registration.mjs";
import createRegistrationCleanup from "./registration-cleanup.mjs";

function createAbortCoordination({ signal, removeHandlers }) {
  let listenerRegistration;
  const cleanup = createRegistrationCleanup({
    removeAbortListener: () => listenerRegistration.remove(),
    removeHandlers,
  });
  listenerRegistration = createAbortListenerRegistration({ signal, onAbort: cleanup });

  return {
    attach: listenerRegistration.attach,
    removeHandlers: cleanup,
    getRemoved: cleanup.getRemoved,
  };
}

export default createAbortCoordination;
