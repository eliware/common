import inspectErrorProperties from "./properties-from-error.mjs";
import selectStandardErrorFields from "./standard/fields.mjs";

function inspectErrorFields(error, maxKeys = Infinity, shouldSkipValue = () => false) {
  const inspected = inspectErrorProperties(error, maxKeys, shouldSkipValue);
  if (inspected.failed) return { fields: [], failed: true, truncated: false };
  const standardFields = selectStandardErrorFields(error, inspected, maxKeys, shouldSkipValue);
  const fields = [...standardFields.fields];
  const { entries } = inspected;
  for (const [key, value] of entries) {
    if (!["name", "message", "stack"].includes(key)) fields.push([key, value]);
  }
  return {
    fields,
    failed: false,
    truncated: standardFields.truncated || inspected.truncated,
  };
}

export default inspectErrorFields;
