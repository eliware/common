import normalizeOutputLimit from "../../limits/normalize/output-limit.mjs";
import createBoundaryRedaction from "./redaction.mjs";

function prepareBoundaryRedaction(value, options) {
  const input = String(value ?? "");
  const maxLength = normalizeOutputLimit(options.maxOutputLength);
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
