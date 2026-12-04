import replaceLiteralSecrets from "../../replace-literal/secrets.mjs";
import redactConfiguredKeyValues from "../../rules/redact/key/configured/values.mjs";

function applyConfiguredTextRules(value, secrets, policy) {
  const keyed = redactConfiguredKeyValues(value, policy.keys, policy.marker);
  return replaceLiteralSecrets(keyed, secrets, policy.marker);
}

export default applyConfiguredTextRules;
