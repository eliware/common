import addTruncationMarker from "./add-truncation-marker.mjs";
import inspectErrorFields from "./inspect/error-fields.mjs";

function copyErrorFields(error, maxKeys, mapValue, shouldSkipValue) {
  const inspected = inspectErrorFields(error, maxKeys, shouldSkipValue);
  if (inspected.failed) return {};
  const output = {};
  for (const [key, value] of inspected.fields) {
    Object.defineProperty(output, key, {
      value: mapValue(key, value),
      enumerable: true,
      configurable: true,
      writable: true,
    });
  }
  if (inspected.truncated) addTruncationMarker(output);
  return output;
}

export default copyErrorFields;
