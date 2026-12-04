import limitOutput from "../limit-output.mjs";

function finishBoundaryRedaction(output, boundaryResult, inputTruncated, maxLength, options) {
  if (boundaryResult.redacted) {
    const marker =
      maxLength >= 21 ? "[REDACTED][TRUNCATED]" : maxLength >= 11 ? "[REDACTED]…" : "[R]…";
    const prefix = output.slice(0, output.indexOf(boundaryResult.marker));
    return limitOutput(
      `${prefix.slice(0, Math.max(0, maxLength - marker.length))}${marker}`,
      options.maxOutputLength,
    );
  }
  return limitOutput(inputTruncated ? `${output}[TRUNCATED]` : output, options.maxOutputLength);
}

export default finishBoundaryRedaction;
