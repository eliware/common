function rollbackRegistration(abortRegistration) {
  try {
    abortRegistration.removeHandlers();
  } catch {}
}

export default rollbackRegistration;
