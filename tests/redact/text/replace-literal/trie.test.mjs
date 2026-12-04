import createSecretTrie from "../../../../src/redact/text/replace-literal/trie.mjs";

test("builds terminal nodes for each secret", () => {
  const trie = createSecretTrie(["cat", "car"]);
  const c = trie.children.get("c");
  expect(c.children.get("a").children.get("t").terminalLength).toBe(3);
  expect(c.children.get("a").children.get("r").terminalLength).toBe(3);
});

test("links suffix states and carries suffix matches", () => {
  const trie = createSecretTrie(["he", "she"]);
  const h = trie.children.get("h");
  const sh = trie.children.get("s").children.get("h");
  const she = sh.children.get("e");
  expect(sh.failure).toBe(h);
  expect(she.matchLengths).toEqual([3, 2]);
  expect(she.failure.matchLengths).toEqual([2]);
});
