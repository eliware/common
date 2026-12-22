import redactJwtAtBoundary, { boundedJwtMarker } from "./redact.mjs";
import finishBoundaryRedaction from "../finish.mjs";

function finalizeBoundaryJwt(output, boundaryResult, maxLength, options) {
  if (boundaryResult.redacted || !output.endsWith("[TRUNCATED]")) return undefined;
  const processedBoundary = redactJwtAtBoundary(output, maxLength, true, true);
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
