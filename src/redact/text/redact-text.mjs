import applyConfiguredTextRedactions from "./apply/configured-text-redactions.mjs";
import normalizePolicy from "../policy/normalize-policy.mjs";
import redactAuthorization from "./rules/redact/authorization.mjs";
import redactJwt from "./rules/redact/jwt.mjs";
import redactKeyMaterial from "./rules/redact/key/material.mjs";
import redactKeyValues from "./rules/redact/key/values.mjs";
import redactProviderToken from "./rules/redact/provider-token.mjs";
import { DEFAULT_LIMITS } from "../limits/default-limits.mjs";
import createBoundaryRedaction from "./boundary/redaction.mjs";

const builtInRules = [
  redactKeyMaterial,
  redactAuthorization,
  redactKeyValues,
  redactProviderToken,
  redactJwt,
];

function redactText(value, options = {}) {
  const policy = normalizePolicy(options);
  const input = String(value ?? "");
  const configuredLength = options.maxOutputLength ?? DEFAULT_LIMITS.maxString;
  const maxLength = Number.isFinite(configuredLength)
    ? Math.max(0, Math.floor(configuredLength))
    : DEFAULT_LIMITS.maxString;
  const secrets =
    typeof options.secrets === "string"
      ? [options.secrets]
      : [...(options.secrets ?? [])].map(String);
  const lookahead = Math.max(0, ...secrets.map((secret) => secret.length));
  const processingLimit = maxLength + lookahead;
  const boundary = createBoundaryRedaction(input, maxLength, processingLimit);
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
