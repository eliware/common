import replaceLiteralSecrets from "../replace-literal/secrets.mjs";
import redactConfiguredKeyValues from "../rules/redact/key/configured-values.mjs";
import limitOutput from "../limit-output.mjs";

function applyConfiguredTextRedactions(value, options) {
  const policy = normalizePolicy(options);
  let output = redactConfiguredKeyValues(value, policy.keys, policy.marker);
  output = replaceLiteralSecrets(output, options.secrets, policy.marker);
  return limitOutput(output, options.maxOutputLength);
}

export default applyConfiguredTextRedactions;
import normalizePolicy from "../../policy/normalize-policy.mjs";
