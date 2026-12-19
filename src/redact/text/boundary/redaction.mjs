import detectBoundaryJwt from "./jwt/detect.mjs";
import redactJwtAtBoundary, { boundedJwtMarker } from "./jwt/redact.mjs";
import finishBoundaryRedaction from "./finish.mjs";

function createBoundaryRedaction(input, maxLength, processingLimit) {
  const boundaryResult = detectBoundaryJwt(input, maxLength, processingLimit);

  return {
    input: boundaryResult.output,
    finish: (output, options) => {
      if (!boundaryResult.redacted && output.endsWith("[TRUNCATED]")) {
        const processedBoundary = redactJwtAtBoundary(output, maxLength, true, true);
        if (processedBoundary.redacted)
          return finishBoundaryRedaction(
            processedBoundary.output,
            { ...processedBoundary, marker: boundedJwtMarker },
            true,
            maxLength,
            options,
          );
      }
      return finishBoundaryRedaction(
        output,
        boundaryResult,
        boundaryResult.inputTruncated,
        maxLength,
        options,
      );
    },
  };
}

export default createBoundaryRedaction;
