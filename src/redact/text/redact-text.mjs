import applyConfiguredTextRedactions from "./apply/configured-text-redactions.mjs";
import normalizePolicy from "../policy/normalize-policy.mjs";
import redactAuthorization from "./rules/redact/authorization.mjs";
import redactJwt from "./rules/redact/jwt.mjs";
import redactKeyMaterial from "./rules/redact/key/material.mjs";
import redactKeyValues from "./rules/redact/key/values.mjs";
import redactProviderToken from "./rules/redact/provider-token.mjs";
import prepareBoundaryRedaction from "./boundary/prepare.mjs";

const builtInRules = [
  redactKeyMaterial,
  redactAuthorization,
  redactKeyValues,
  redactProviderToken,
  redactJwt,
];

function redactText(value, options = {}) {
  const policy = normalizePolicy(options);
  const { secrets, processingLimit, boundary } = prepareBoundaryRedaction(value, options);
  let output = boundary.input;
  for (const rule of builtInRules) output = rule(output);
  output = applyConfiguredTextRedactions(
    output,
    { ...options, secrets, maxOutputLength: processingLimit },
    policy,
  );
  return boundary.finish(output, options);
}

export default redactText;
