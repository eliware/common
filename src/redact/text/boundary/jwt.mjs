const boundedJwtPattern = /\beyJ[A-Za-z0-9_-]{5,}(?:\.[A-Za-z0-9_-]*){0,2}/gu;

export const boundedJwtMarker = "\u0000BOUNDARY_MARKER\u0000";

function redactJwtAtBoundary(value, boundary, inputContinues = false, hasTruncationMarker = false) {
  let redacted = false;
  const output = value.replace(boundedJwtPattern, (match, offset) => {
    const segments = (match.match(/\./g) ?? []).length;
    const matchEnd = offset + match.length;
    const incompleteAtEnd =
      inputContinues &&
      offset < boundary &&
      (matchEnd === value.length ||
        (hasTruncationMarker && value.slice(matchEnd).startsWith("[TRUNCATED]")));
    if (segments < 2 && !incompleteAtEnd) return match;
    if (offset >= boundary || (matchEnd < boundary && !incompleteAtEnd)) return match;
    redacted = true;
    return boundedJwtMarker;
  });
  return { output, redacted };
}

export default redactJwtAtBoundary;
