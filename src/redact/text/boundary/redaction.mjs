import detectBoundaryJwt from "./detect-jwt.mjs";
import finishBoundaryRedaction from "./finish.mjs";

function createBoundaryRedaction(input, maxLength, processingLimit) {
  const inputTruncated = input.length > maxLength;
  const boundaryResult = detectBoundaryJwt(input, maxLength, processingLimit);

  return {
    input: boundaryResult.output,
    finish: (output, options) =>
      finishBoundaryRedaction(output, boundaryResult, inputTruncated, maxLength, options),
  };
}

export default createBoundaryRedaction;
