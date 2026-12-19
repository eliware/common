import serializePrimitive from "./serialize/primitive.mjs";
import normalizeTraversalLimits from "../limits/normalize/traversal-limits.mjs";
import normalizePolicy from "../policy/normalize-policy.mjs";
import serializeValue from "./serialize/dispatch.mjs";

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
    return serializeValue(value, policy, limits, seen, depth, serialize);
  } catch {
    return "[UNSERIALIZABLE]";
  } finally {
    seen.delete(value);
  }
}

export default safeSerialize;
