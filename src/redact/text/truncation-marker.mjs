function formatTruncatedOutput(value, maxLength) {
  const marker = "[TRUNCATED]";
  if (maxLength < marker.length) return maxLength === 0 ? "" : "…";
  return `${value.slice(0, maxLength - marker.length)}${marker}`;
}

export default formatTruncatedOutput;
