const applyRegistrationPolicy = ({
  registration,
  log,
  signals,
  exitCode,
  exit,
  signal,
  shutdownHook,
}) => {
  const conflicts =
    registration.log !== log ||
    registration.signals.length !== signals.length ||
    !registration.signals.every((name, index) => name === signals[index]) ||
    registration.exitCode !== exitCode ||
    registration.exit !== exit ||
    registration.signal !== signal;
  if (conflicts) throw new TypeError("Repeated registration must use the same lifecycle options");
  if (shutdownHook) {
    if (registration.api.getShuttingDown()) {
      throw new TypeError("Cannot add a cleanup function after shutdown starts");
    }
    registration.hooks.push(shutdownHook);
  }
  return registration.api;
};

export default applyRegistrationPolicy;
