import createSecretTrie from "./trie.mjs";

function matchSecretRanges(text, secrets) {
  const trie = createSecretTrie(secrets);
  if (trie.children.size === 0) return [];

  const matchEnds = new Int32Array(text.length);
  matchEnds.fill(-1);
  let node = trie;
  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    while (node !== trie && !node.children.has(character)) node = node.failure;
    node = node.children.get(character) ?? trie;
    if (node.matchLengths.length === 0) continue;

    const end = index + 1;
    for (const matchLength of node.matchLengths) {
      const start = end - matchLength;
      matchEnds[start] = Math.max(matchEnds[start], end);
    }
  }

  const ranges = [];
  let rangeStart = -1;
  let rangeEnd = -1;
  for (let start = 0; start < matchEnds.length; start++) {
    const end = matchEnds[start];
    if (end === -1) continue;
    if (rangeStart !== -1 && start < rangeEnd) {
      rangeEnd = Math.max(rangeEnd, end);
      continue;
    }
    if (rangeStart !== -1) ranges.push([rangeStart, rangeEnd]);
    rangeStart = start;
    rangeEnd = end;
  }
  if (rangeStart !== -1) ranges.push([rangeStart, rangeEnd]);
  return ranges;
}

export default matchSecretRanges;
