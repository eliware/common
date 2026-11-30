import copyErrorFields from "../../inspection/copy-error-fields.mjs";
import redactErrorField from "../../structured/redact/error-fields.mjs";

function serializeError(error, policy, limits, seen, depth, serialize) {
  return copyErrorFields(
    error,
    limits.maxKeys,
    (key, value) =>
      redactErrorField(key, value, policy, (child) =>
        serialize(child, policy, limits, seen, depth + 1),
      ),
    (key) => policy.keys.has(key.toLowerCase()),
  );
}

export default serializeError;
