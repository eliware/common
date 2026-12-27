import replaceBoundaryJwts, { boundedJwtMarker } from "./replace.mjs";
import prepareBoundaryScanInput from "../scan-input.mjs";

function findBoundaryMatches(value, boundary, inputContinues, hasTruncationMarker) {
  const matches = [];
  const pattern = /\beyJ[A-Za-z0-9_-]*(?:\.[A-Za-z0-9_-]*){0,2}/gu;
  for (const match of value.matchAll(pattern)) {
    const start = match.index;
    const end = start + match[0].length;
    const segments = (match[0].match(/\./g) ?? []).length;
    const incompleteAtEnd =
      inputContinues &&
      start < boundary &&
      (end === value.length || (hasTruncationMarker && value.slice(end).startsWith("[TRUNCATED]")));
    if (segments < 2 && !incompleteAtEnd) continue;
    if (start >= boundary || (end < boundary && !incompleteAtEnd)) continue;
    matches.push({ start, end });
  }
  return matches;
}

function detectBoundaryJwt(input, maxLength, processingLimit, hasTruncationMarker = false) {
  const boundaryInput = prepareBoundaryScanInput(input, maxLength, processingLimit);
  if (!boundaryInput.inputTruncated)
    return {
      output: input,
      redacted: false,
      marker: boundedJwtMarker,
      inputTruncated: false,
      matches: [],
    };
  const matches = findBoundaryMatches(
    boundaryInput.value,
    maxLength,
    boundaryInput.inputContinues || hasTruncationMarker,
    hasTruncationMarker,
  );
  return {
    ...replaceBoundaryJwts(boundaryInput.value, matches),
    marker: boundedJwtMarker,
    inputTruncated: true,
    matches,
  };
}

export default detectBoundaryJwt;
