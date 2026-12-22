import detectBoundaryJwt from "./jwt/detect.mjs";
import finalizeBoundaryJwt from "./jwt/finalize.mjs";
import finishBoundaryRedaction from "./finish.mjs";

function createBoundaryRedaction(input, maxLength, processingLimit) {
  const boundaryResult = detectBoundaryJwt(input, maxLength, processingLimit);

  return {
    input: boundaryResult.output,
    finish: (output, options) => {
      const finalized = finalizeBoundaryJwt(output, boundaryResult, maxLength, options);
      if (finalized !== undefined) return finalized;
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
