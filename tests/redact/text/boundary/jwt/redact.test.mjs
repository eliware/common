import redactJwtAtBoundary, {
  boundedJwtMarker,
} from "../../../../../src/redact/text/boundary/jwt/redact.mjs";

test("replaces a JWT that crosses the output boundary", () => {
  expect(redactJwtAtBoundary("prefix eyJabcde.payload.signature", 13, true)).toEqual({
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

test("redacts a JWT header that crosses the scan boundary", () => {
  expect(redactJwtAtBoundary("prefix eyJabcde", 13, true)).toEqual({
    output: `prefix ${boundedJwtMarker}`,
    redacted: true,
  });
});

test("leaves a non-crossing partial JWT unchanged", () => {
  expect(redactJwtAtBoundary("prefix eyJabcde.payload", 30)).toEqual({
    output: "prefix eyJabcde.payload",
    redacted: false,
  });
});

test("leaves a partial JWT that starts after the boundary unchanged", () => {
  expect(redactJwtAtBoundary("prefix eyJabcde.payload", 7, true)).toEqual({
    output: "prefix eyJabcde.payload",
    redacted: false,
  });
});

test("leaves a partial JWT unchanged when scanning continues after it", () => {
  expect(redactJwtAtBoundary("prefix eyJabcde.payload suffix", 20, true)).toEqual({
    output: "prefix eyJabcde.payload suffix",
    redacted: false,
  });
});

test("replaces a JWT prefix when the scan ends before its boundary", () => {
  expect(redactJwtAtBoundary("prefix eyJabcde.payload", 20, true)).toEqual({
    output: `prefix ${boundedJwtMarker}`,
    redacted: true,
  });
});

test("redacts a short JWT prefix when the scan ends within the credential", () => {
  expect(redactJwtAtBoundary("prefix eyJab.aaa", 13, true)).toEqual({
    output: `prefix ${boundedJwtMarker}`,
    redacted: true,
  });
});
