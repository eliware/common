function createRecoveryRegistration({ processObj, removeHandlers, deleteRegistration }) {
  return {
    recovery: {
      removeHandlers() {
        removeHandlers();
        deleteRegistration(processObj);
      },
    },
  };
}

export default createRecoveryRegistration;
