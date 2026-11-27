import redactValue from "../../structured/redact/value.mjs";
import validEntries from "../valid-entries.mjs";

function redactEntries(entries, type, options) {
  const redactedEntries = [];
  try {
    for (const entry of entries) {
      if (!validEntries([entry])) continue;
      try {
        const [key, value] = entry;
        const normalizedKey = key.toLowerCase();
        const record = {};
        Object.defineProperty(record, normalizedKey, { value, enumerable: true });
        redactedEntries.push([key, redactValue(record, options)[normalizedKey]]);
      } catch {}
    }
  } catch {
    return [];
  }

  if (type !== "entries") return redactedEntries;
  const byName = new Map();
  const redactedNames = new Set();
  for (const [key, value] of redactedEntries) {
    const name = key.toLowerCase();
    byName.set(name, value);
    if (value === "[REDACTED]") redactedNames.add(name);
  }
  for (const name of redactedNames) byName.set(name, "[REDACTED]");
  return Object.fromEntries(byName);
}

export default redactEntries;
