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
  for (const [key, value] of redactedEntries) byName.set(key.toLowerCase(), value);
  return Object.fromEntries(byName);
}

export default redactEntries;
