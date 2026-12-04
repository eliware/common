function redactedEntriesToObject(entries) {
  const byName = new Map();
  const redactedNames = new Set();
  for (const [key, value] of entries) {
    const name = key.toLowerCase();
    byName.set(name, value);
    if (value === "[REDACTED]") redactedNames.add(name);
  }
  for (const name of redactedNames) byName.set(name, "[REDACTED]");
  return Object.fromEntries(byName);
}

export default redactedEntriesToObject;
