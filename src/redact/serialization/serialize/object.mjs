import inspectEntries from "../../inspection/inspect/entries.mjs";
import addTruncationMarker from "../../inspection/add-truncation-marker.mjs";

function serializeObject(value, policy, limits, seen, depth, serialize) {
  const output = {};
  const inspected = inspectEntries(value, limits.maxKeys, (key) =>
    policy.keys.has(key.toLowerCase()),
  );
  if (inspected.failed) return {};
  for (const [key, child] of inspected.entries) {
    Object.defineProperty(output, key, {
      value: policy.keys.has(key.toLowerCase())
        ? policy.marker
        : serialize(child, policy, limits, seen, depth + 1),
      enumerable: true,
      configurable: true,
      writable: true,
    });
  }
  if (inspected.truncated) addTruncationMarker(output);
  return output;
}

export default serializeObject;
