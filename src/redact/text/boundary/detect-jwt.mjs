import redactJwtAtBoundary, { boundedJwtMarker } from "./jwt.mjs";

function detectBoundaryJwt(input, maxLength, processingLimit) {
  if (input.length <= maxLength)
    return { output: input, redacted: false, marker: boundedJwtMarker };
  return {
    ...redactJwtAtBoundary(
      input.slice(0, processingLimit),
      maxLength,
      input.length > processingLimit,
    ),
    marker: boundedJwtMarker,
  };
}

export default detectBoundaryJwt;
