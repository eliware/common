import normalizeTraversalLimits from "../limits/normalize/traversal-limits.mjs";
import normalizePolicy from "../policy/normalize-policy.mjs";
import serializeBuffer from "./serialize/buffer.mjs";
import serializeError from "./serialize/error.mjs";
import serializePrimitive from "./serialize/primitive.mjs";
import serializeArray from "./serialize/array.mjs";
import serializeObject from "./serialize/object.mjs";

function safeSerialize(value, options = {}) {
  const policy = normalizePolicy(options);
  const limits = normalizeTraversalLimits(options);
  return serialize(value, policy, limits, new WeakSet(), 0);
}

function serialize(value, policy, limits, seen, depth) {
  if (depth > limits.maxDepth) return "[TRUNCATED]";
  if (value === null || typeof value !== "object")
    return serializePrimitive(value, limits.maxString);
  if (seen.has(value)) return "[CIRCULAR]";
  seen.add(value);
  try {
    if (typeof Buffer !== "undefined" && Buffer.isBuffer(value)) return serializeBuffer(value);
    if (value instanceof Error)
      return serializeError(value, policy, limits, seen, depth, serialize);
    if (Array.isArray(value)) return serializeArray(value, policy, limits, seen, depth, serialize);
    return serializeObject(value, policy, limits, seen, depth, serialize);
  } catch {
    return "[UNSERIALIZABLE]";
  } finally {
    seen.delete(value);
  }
}

export default safeSerialize;
