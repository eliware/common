function validateSignal(signal) {
  if (!signal) return;
  if (typeof signal.addEventListener !== "function")
    throw new TypeError("signal must provide addEventListener");
  if (typeof signal.removeEventListener !== "function")
    throw new TypeError("signal must provide removeEventListener");
}

export default validateSignal;
