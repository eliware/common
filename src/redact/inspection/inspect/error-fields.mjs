import inspectEntries from "./entries.mjs";

function inspectErrorFields(error, maxKeys = Infinity) {
  const inspected = inspectEntries(error, maxKeys);
  if (inspected.failed) return { fields: [], failed: true, truncated: false };
  const { entries, keys } = inspected;
  const values = new Map(entries);
  const enumerableKeys = new Set(keys);
  const fields = [];
  let retained = entries.length;
  let truncated = false;

  for (const key of ["name", "message", "stack"]) {
    let value;
    if (enumerableKeys.has(key)) {
      if (!values.has(key)) {
        truncated = true;
        continue;
      }
      value = values.get(key);
    } else {
      if (retained >= maxKeys) {
        truncated = true;
        continue;
      }
      try {
        value = error[key];
      } catch {
        truncated = true;
        continue;
      }
      retained++;
    }
    if (key === "stack" && !value) continue;
    fields.push([key, value]);
  }

  for (const [key, value] of entries) {
    if (!["name", "message", "stack"].includes(key)) fields.push([key, value]);
  }
  return { fields, failed: false, truncated: truncated || inspected.truncated };
}

export default inspectErrorFields;
