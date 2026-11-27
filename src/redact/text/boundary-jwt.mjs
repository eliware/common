const boundedJwtPattern = /\beyJ[A-Za-z0-9_-]{5,}(?:\.[A-Za-z0-9_-]*){0,2}/gu;

export const boundedJwtMarker = "\u0000bounded-jwt-redacted\u0000";

function redactJwtAtBoundary(value, boundary) {
  let redacted = false;
  const output = value.replace(boundedJwtPattern, (match, offset) => {
    if (offset >= boundary || offset + match.length < boundary) return match;
    redacted = true;
    return boundedJwtMarker;
  });
  return { output, redacted };
}

export default redactJwtAtBoundary;
