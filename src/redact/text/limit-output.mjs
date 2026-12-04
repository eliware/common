import normalizeOutputLimit from "../limits/normalize/output-limit.mjs";
import formatTruncatedOutput from "./truncation-marker.mjs";

function limitOutput(value, configuredMaxLength) {
  const maxLength = normalizeOutputLimit(configuredMaxLength);
  if (value.length <= maxLength) return value;

  return formatTruncatedOutput(value, maxLength);
}

export default limitOutput;
