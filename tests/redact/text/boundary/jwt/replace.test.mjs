import replaceBoundaryJwts, {
  boundedJwtMarker,
} from "../../../../../src/redact/text/boundary/jwt/replace.mjs";

const value = "prefix eyJabcde.payload.signature";
const start = value.indexOf("eyJ");
const end = value.length;

test("replaces each detected JWT match with the boundary marker", () => {
  expect(replaceBoundaryJwts(value, [{ start, end }])).toEqual({
    output: `prefix ${boundedJwtMarker}`,
    redacted: true,
  });
});

test("leaves the value unchanged when detection finds no matches", () => {
  expect(replaceBoundaryJwts(value, [])).toEqual({ output: value, redacted: false });
});
