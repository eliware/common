function inspectEntries(value, maxEntries = Infinity, shouldSkipValue = () => false) {
  try {
    const keys = Object.keys(value);
    const entries = [];
    for (const key of keys) {
      if (entries.length >= maxEntries) return { entries, keys, failed: false, truncated: true };
      entries.push([key, shouldSkipValue(key) ? undefined : value[key]]);
    }
    return { entries, keys, failed: false, truncated: false };
  } catch {
    return { entries: [], keys: [], failed: true, truncated: false };
  }
}

export default inspectEntries;
