import applyConfiguredTextRedactions from "./apply/configured-text-redactions.mjs";
import normalizePolicy from "../policy/normalize-policy.mjs";
import redactAuthorization from "./rules/redact/authorization.mjs";
import redactJwt from "./rules/redact/jwt.mjs";
import redactKeyMaterial from "./rules/redact/key/material.mjs";
import redactKeyValues from "./rules/redact/key/values.mjs";
import redactProviderToken from "./rules/redact/provider-token.mjs";
import limitOutput from "./limit-output.mjs";
import { DEFAULT_LIMITS } from "../limits/default-limits.mjs";
import redactJwtAtBoundary, { boundedJwtMarker } from "./boundary-jwt.mjs";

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
  const inputTruncated = input.length > maxLength;
  const secrets =
    typeof options.secrets === "string"
      ? [options.secrets]
      : [...(options.secrets ?? [])].map(String);
  const lookahead = Math.max(0, ...secrets.map((secret) => secret.length));
  const processingLimit = maxLength + lookahead;
  const boundaryResult = inputTruncated
    ? redactJwtAtBoundary(
        input.slice(0, processingLimit),
        maxLength,
        input.length > processingLimit,
      )
    : { output: input, redacted: false };
  let output = boundaryResult.output;
  for (const rule of builtInRules) output = rule(output);
  output = applyConfiguredTextRedactions(
    output,
    { ...options, secrets, maxOutputLength: processingLimit },
    policy,
  );
  if (boundaryResult.redacted) {
    const marker = "[REDACTED][TRUNCATED]";
    const prefix = output.slice(0, output.indexOf(boundedJwtMarker));
    return limitOutput(
      `${prefix.slice(0, Math.max(0, maxLength - marker.length))}${marker}`,
      options.maxOutputLength,
    );
  }
  return limitOutput(inputTruncated ? `${output}[TRUNCATED]` : output, options.maxOutputLength);
}

export default redactText;
