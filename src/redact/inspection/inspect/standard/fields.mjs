import inspectStandardErrorField from "./field.mjs";

function selectStandardErrorFields(error, inspected, maxKeys, shouldSkipValue) {
  const fields = [];
  let retained = inspected.entries.length;
  let truncated = false;

  for (const key of ["name", "message", "stack"]) {
    if (shouldSkipValue(key)) {
      fields.push([key, undefined]);
      continue;
    }
    let value;
    if (inspected.enumerableKeys.has(key)) {
      if (!inspected.values.has(key)) {
        truncated = true;
        continue;
      }
      value = inspected.values.get(key);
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

  return { fields, truncated };
}

export default selectStandardErrorFields;
