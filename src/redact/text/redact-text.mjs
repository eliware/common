import applyConfiguredTextRedactions from "./apply/configured-text-redactions.mjs";
import normalizePolicy from "../policy/normalize-policy.mjs";
import redactAuthorization from "./rules/redact/authorization.mjs";
import redactJwt from "./rules/redact/jwt.mjs";
import redactKeyMaterial from "./rules/redact/key/material.mjs";
import redactKeyValues from "./rules/redact/key/values.mjs";
import redactProviderToken from "./rules/redact/provider-token.mjs";
import processBoundaryRedaction from "./boundary/process.mjs";

const builtInRules = [
  redactKeyMaterial,
  redactAuthorization,
  redactKeyValues,
  redactProviderToken,
  redactJwt,
];

function redactText(value, options = {}) {
  const policy = normalizePolicy(options);
  return processBoundaryRedaction(value, options, (input, secrets, processingLimit) => {
    let output = input;
    for (const rule of builtInRules) output = rule(output);
    return applyConfiguredTextRedactions(
      output,
      { ...options, secrets, maxOutputLength: processingLimit },
      policy,
    );
  });
}

export default redactText;
