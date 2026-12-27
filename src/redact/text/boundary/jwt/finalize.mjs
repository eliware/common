import detectBoundaryJwt from "./detect.mjs";
import { boundedJwtMarker } from "./replace.mjs";
import finishBoundaryRedaction from "../finish.mjs";

function finalizeBoundaryJwt(output, boundaryResult, maxLength, options) {
  if (boundaryResult.redacted || !output.endsWith("[TRUNCATED]")) return undefined;
  const detectedBoundary = detectBoundaryJwt(output, maxLength, output.length, true);
  const processedBoundary = {
    output: detectedBoundary.output,
    redacted: detectedBoundary.redacted,
  };
  if (!processedBoundary.redacted) return undefined;
  return finishBoundaryRedaction(
    processedBoundary.output,
    { ...processedBoundary, marker: boundedJwtMarker },
    true,
    maxLength,
    options,
  );
}

export default finalizeBoundaryJwt;
