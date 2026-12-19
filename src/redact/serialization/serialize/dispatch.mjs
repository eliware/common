import serializeBuffer from "./buffer.mjs";
import serializeError from "./error.mjs";
import serializeArray from "./array.mjs";
import serializeObject from "./object.mjs";

function serializeValue(value, policy, limits, seen, depth, serialize) {
  if (typeof Buffer !== "undefined" && Buffer.isBuffer(value)) return serializeBuffer(value);
  if (value instanceof Error) return serializeError(value, policy, limits, seen, depth, serialize);
  if (Array.isArray(value)) return serializeArray(value, policy, limits, seen, depth, serialize);
  return serializeObject(value, policy, limits, seen, depth, serialize);
}

export default serializeValue;
