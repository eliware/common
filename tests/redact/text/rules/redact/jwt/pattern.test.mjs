import { JWT_PATTERN } from "../../../../../../src/redact/text/rules/redact/jwt/pattern.mjs";

test("matches complete JWT-shaped segments", () => {
  JWT_PATTERN.lastIndex = 0;
  expect("eyJhbGci.eyJzdWIg.ZXhhbXBsZQ".match(JWT_PATTERN)).toEqual([
    "eyJhbGci.eyJzdWIg.ZXhhbXBsZQ",
  ]);
});

test("rejects segments with short encoded sections", () => {
  JWT_PATTERN.lastIndex = 0;
  expect("eyJab.eyJab.signature".match(JWT_PATTERN)).toBeNull();
});
