import detectBoundaryJwt from "./detect-jwt.mjs";
import finishBoundaryRedaction from "./finish.mjs";

function createBoundaryRedaction(input, maxLength, processingLimit) {
  const boundaryResult = detectBoundaryJwt(input, maxLength, processingLimit);

  return {
    input: boundaryResult.output,
    finish: (output, options) =>
      finishBoundaryRedaction(
        output,
        boundaryResult,
        boundaryResult.inputTruncated,
        maxLength,
        options,
      ),
  };
}

export default createBoundaryRedaction;
