function inspectStandardErrorField(error, key) {
  try {
    return { value: error[key], failed: false };
  } catch {
    return { value: undefined, failed: true };
  }
}

export default inspectStandardErrorField;
