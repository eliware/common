import redactJwtAtBoundary, { boundedJwtMarker } from "./redact.mjs";
import prepareBoundaryScanInput from "../scan-input.mjs";

function detectBoundaryJwt(input, maxLength, processingLimit) {
  const boundaryInput = prepareBoundaryScanInput(input, maxLength, processingLimit);
  if (!boundaryInput.inputTruncated)
    return { output: input, redacted: false, marker: boundedJwtMarker, inputTruncated: false };
  return {
    ...redactJwtAtBoundary(boundaryInput.value, maxLength, boundaryInput.inputContinues),
    marker: boundedJwtMarker,
    inputTruncated: true,
  };
}

export default detectBoundaryJwt;
