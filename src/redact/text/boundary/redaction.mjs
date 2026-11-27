import limitOutput from "../limit-output.mjs";
import redactJwtAtBoundary, { boundedJwtMarker } from "./jwt.mjs";

function createBoundaryRedaction(input, maxLength, processingLimit) {
  const inputTruncated = input.length > maxLength;
  const boundaryResult = inputTruncated
    ? redactJwtAtBoundary(
        input.slice(0, processingLimit),
        maxLength,
        input.length > processingLimit,
      )
    : { output: input, redacted: false };

  return {
    input: boundaryResult.output,
    finish(output, options) {
      if (boundaryResult.redacted) {
        const marker = "[REDACTED][TRUNCATED]";
        const prefix = output.slice(0, output.indexOf(boundedJwtMarker));
        return limitOutput(
          `${prefix.slice(0, Math.max(0, maxLength - marker.length))}${marker}`,
          options.maxOutputLength,
        );
      }
      return limitOutput(inputTruncated ? `${output}[TRUNCATED]` : output, options.maxOutputLength);
    },
  };
}

export default createBoundaryRedaction;
