import inspectErrorProperties from "./properties-from-error.mjs";
import inspectStandardErrorField from "./standard-field.mjs";

function inspectErrorFields(error, maxKeys = Infinity, shouldSkipValue = () => false) {
  const inspected = inspectErrorProperties(error, maxKeys, shouldSkipValue);
  if (inspected.failed) return { fields: [], failed: true, truncated: false };
  const { entries, values, enumerableKeys } = inspected;
  const fields = [];
  let retained = entries.length;
  let truncated = false;

  for (const key of ["name", "message", "stack"]) {
    if (shouldSkipValue(key)) {
      fields.push([key, undefined]);
      continue;
    }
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
      const standardField = inspectStandardErrorField(error, key);
      if (standardField.failed) {
        truncated = true;
        continue;
      }
      value = standardField.value;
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
