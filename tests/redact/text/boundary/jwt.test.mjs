import redactJwtAtBoundary, {
  boundedJwtMarker,
} from "../../../../src/redact/text/boundary/jwt.mjs";

test("replaces a JWT that crosses the output boundary", () => {
  expect(redactJwtAtBoundary("prefix eyJabcde.payload.signature", 13)).toEqual({
    output: `prefix ${boundedJwtMarker}`,
    redacted: true,
  });
});

test("leaves JWTs outside the output boundary unchanged", () => {
  expect(redactJwtAtBoundary("prefix eyJabcde.payload.signature", 3)).toEqual({
    output: "prefix eyJabcde.payload.signature",
    redacted: false,
  });
});

test("replaces a JWT prefix when the scan ends before its boundary", () => {
  expect(redactJwtAtBoundary("prefix eyJabcde.payload", 20, true)).toEqual({
    output: `prefix ${boundedJwtMarker}`,
    redacted: true,
  });
});
