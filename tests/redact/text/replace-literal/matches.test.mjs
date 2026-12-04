import matchSecretRanges from "../../../../src/redact/text/replace-literal/matches.mjs";

test("merges overlapping secret ranges", () => {
  expect(matchSecretRanges("abcde", ["abc", "bcde"])).toEqual([[0, 5]]);
});

test("keeps adjacent secret ranges separate", () => {
  expect(matchSecretRanges("firstsecond", ["first", "second"])).toEqual([
    [0, 5],
    [5, 11],
  ]);
});

test("finds the longest match at each position", () => {
  expect(matchSecretRanges("abcdef", ["abc", "abcdef"])).toEqual([[0, 6]]);
});

test("covers suffix secrets inside a longer secret", () => {
  expect(matchSecretRanges("she", ["he", "she"])).toEqual([[0, 3]]);
});

test("matches suffix secrets when a longer configured secret starts earlier", () => {
  expect(matchSecretRanges("xshe", ["xshe", "she", "he"])).toEqual([[0, 4]]);
});

test("returns no ranges when no non-empty secret matches", () => {
  expect(matchSecretRanges("safe", ["", "absent"])).toEqual([]);
});

test("returns no ranges when no secrets are configured", () => {
  expect(matchSecretRanges("safe", [])).toEqual([]);
});

test("matches overlapping secret prefixes in one text scan", () => {
  const text = `${"a".repeat(1_000)}b`;
  const secrets = Array.from({ length: 1_000 }, (_, index) => `${"a".repeat(index + 1)}b`);

  expect(matchSecretRanges(text, secrets)).toEqual([[0, text.length]]);
});
