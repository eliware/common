import { defaultPolicy } from "./default/policy.mjs";
import normalizeSensitiveKeys from "./normalize/keys.mjs";

function normalizePolicy(options = {}) {
  const keys = options.keys ?? options.redactKeys ?? defaultPolicy.keys;
  return {
    ...defaultPolicy,
    ...options,
    keys: normalizeSensitiveKeys(keys),
    marker: options.marker ?? defaultPolicy.marker,
  };
}

export default normalizePolicy;
