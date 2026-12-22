import redactValue from "../../structured/redact/value.mjs";
import validEntries from "../valid-entries.mjs";
import redactedEntriesToObject from "./object-from-entries.mjs";

function redactEntries(entries, type, options) {
  const redactedEntries = [];
  try {
    for (const entry of entries) {
      try {
        if (!validEntries([entry], true)) continue;
        const [key, value] = entry;
        const normalizedKey = key.toLowerCase();
        const record = {};
        Object.defineProperty(record, normalizedKey, { value, enumerable: true });
        redactedEntries.push([key, redactValue(record, options)[normalizedKey]]);
      } catch {
        return type === "entries" ? {} : [];
      }
    }
  } catch {
    return [];
  }

  if (type !== "entries") return redactedEntries;
  return redactedEntriesToObject(redactedEntries);
}

export default redactEntries;
