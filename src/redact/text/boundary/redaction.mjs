import limitOutput from "../limit-output.mjs";
import detectBoundaryJwt from "./detect-jwt.mjs";

function createBoundaryRedaction(input, maxLength, processingLimit) {
  const inputTruncated = input.length > maxLength;
  const boundaryResult = detectBoundaryJwt(input, maxLength, processingLimit);

  return {
    input: boundaryResult.output,
    finish(output, options) {
      if (boundaryResult.redacted) {
        const marker = "[REDACTED][TRUNCATED]";
        const prefix = output.slice(0, output.indexOf(boundaryResult.marker));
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
