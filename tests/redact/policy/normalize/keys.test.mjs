import normalizeSensitiveKeys from "../../../../src/redact/policy/normalize/keys.mjs";

test("lowercases and safely converts sensitive keys", () => {
  expect(normalizeSensitiveKeys(["Token", 7])).toEqual(new Set(["token", "7"]));
});

test("skips keys that cannot be converted", () => {
  const invalid = {
    toString() {
      throw Error("blocked");
    },
  };
  expect(normalizeSensitiveKeys([invalid, "safe"])).toEqual(new Set(["safe"]));
});
