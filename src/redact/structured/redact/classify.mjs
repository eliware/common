function classifyValue(value) {
  let isArray;
  let isError;
  try {
    isArray = Array.isArray(value);
    isError = value instanceof Error;
    return { isArray, isError, failed: false };
  } catch {
    return { isArray, isError: false, failed: true };
  }
}

export default classifyValue;
