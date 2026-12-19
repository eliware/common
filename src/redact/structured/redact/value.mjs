import dispatchRedaction from "./dispatch.mjs";
import normalizePolicy from "../../policy/normalize-policy.mjs";
import normalizeTraversalLimits from "../../limits/normalize/traversal-limits.mjs";
import classifyValue from "./classify.mjs";

function redactValue(value, options = {}) {
  const policy = normalizePolicy(options);
  const limits = normalizeTraversalLimits(options);
  return redact(value, policy, limits, new WeakMap(), 0);
}

function redact(value, policy, limits, seen, depth) {
  if (depth > limits.maxDepth) return "[TRUNCATED]";
  if (value === null || typeof value !== "object") return value;
  if (seen.has(value)) return policy.circularMarker ?? "[CIRCULAR]";
  const classification = classifyValue(value);
  if (classification.failed) return classification.isArray === true ? [] : {};
  seen.set(value, true);
  try {
    return dispatchRedaction(value, classification, policy, limits, (child) =>
      redact(child, policy, limits, seen, depth + 1),
    );
  } finally {
    seen.delete(value);
  }
}

export default redactValue;
