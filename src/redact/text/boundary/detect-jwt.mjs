import redactJwtAtBoundary, { boundedJwtMarker } from "./jwt.mjs";

function detectBoundaryJwt(input, maxLength, processingLimit) {
  const inputTruncated = input.length > maxLength;
  if (!inputTruncated)
    return { output: input, redacted: false, marker: boundedJwtMarker, inputTruncated };
  return {
    ...redactJwtAtBoundary(
      input.slice(0, processingLimit),
      maxLength,
      input.length > processingLimit,
    ),
    marker: boundedJwtMarker,
    inputTruncated,
  };
}

export default detectBoundaryJwt;
