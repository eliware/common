const boundedJwtPattern = /\beyJ[A-Za-z0-9_-]{5,}(?:\.[A-Za-z0-9_-]*){0,2}/gu;

export const boundedJwtMarker = "\u0000bounded-jwt-redacted\u0000";

function redactJwtAtBoundary(value, boundary, inputContinues = false) {
  let redacted = false;
  const output = value.replace(boundedJwtPattern, (match, offset) => {
    const segments = (match.match(/\./g) ?? []).length;
    const incompleteAtEnd =
      inputContinues && offset < boundary && offset + match.length === value.length;
    if (segments < 2 && !incompleteAtEnd) return match;
    if (offset >= boundary || offset + match.length < boundary) return match;
    redacted = true;
    return boundedJwtMarker;
  });
  return { output, redacted };
}

export default redactJwtAtBoundary;
