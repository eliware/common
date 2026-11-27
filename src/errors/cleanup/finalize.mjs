function finalizeCleanup({ registrations, processObj }) {
  registrations.delete(processObj);
}

export default finalizeCleanup;
