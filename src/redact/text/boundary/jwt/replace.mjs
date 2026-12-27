export const boundedJwtMarker = "\u0000BOUNDARY_MARKER\u0000";

function replaceBoundaryJwts(value, matches) {
  let output = value;
  for (let index = matches.length - 1; index >= 0; index--) {
    const { start, end } = matches[index];
    output = `${output.slice(0, start)}${boundedJwtMarker}${output.slice(end)}`;
  }
  return { output, redacted: matches.length > 0 };
}

export default replaceBoundaryJwts;
