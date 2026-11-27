import { DEFAULT_LIMITS } from "../../limits/default-limits.mjs";
import createBoundaryRedaction from "./redaction.mjs";

function prepareBoundaryRedaction(value, options) {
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
  return {
    secrets,
    processingLimit,
    boundary: createBoundaryRedaction(input, maxLength, processingLimit),
  };
}

export default prepareBoundaryRedaction;
