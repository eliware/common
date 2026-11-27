import normalizeOutputLimit from "../limits/normalize/output-limit.mjs";

function limitOutput(value, configuredMaxLength) {
  const maxLength = normalizeOutputLimit(configuredMaxLength);
  if (value.length <= maxLength) return value;

  const marker = "[TRUNCATED]";
  if (maxLength < marker.length) return maxLength === 0 ? "" : "…";
  return `${value.slice(0, maxLength - marker.length)}${marker}`;
}

export default limitOutput;
