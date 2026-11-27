function normalizeSensitiveKeys(keys) {
  const normalized = new Set();
  for (const key of keys) {
    try {
      normalized.add(String(key).toLowerCase());
    } catch {
      // Ignore keys that cannot be converted safely.
    }
  }
  return normalized;
}

export default normalizeSensitiveKeys;
