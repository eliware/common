function validateLogger(log) {
  for (const method of ["error", "warn", "debug"]) {
    if (!log || typeof log[method] !== "function")
      throw new TypeError(`logger must provide the ${method} method`);
  }
}

export default validateLogger;
