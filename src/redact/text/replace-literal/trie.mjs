function createSecretTrie(secrets) {
  const root = { children: new Map(), failure: null, matchLengths: [], terminalLength: 0 };
  for (const secret of secrets) {
    let node = root;
    for (let index = 0; index < secret.length; index++) {
      const character = secret[index];
      if (!node.children.has(character))
        node.children.set(character, {
          children: new Map(),
          failure: null,
          matchLengths: [],
          terminalLength: 0,
        });
      node = node.children.get(character);
    }
    node.terminalLength = secret.length;
  }

  root.failure = root;
  const queue = [...root.children.values()];
  for (const child of queue) child.failure = root;

  for (let index = 0; index < queue.length; index++) {
    const node = queue[index];
    node.matchLengths = [
      ...(node.terminalLength === 0 ? [] : [node.terminalLength]),
      ...node.failure.matchLengths,
    ];
    for (const [character, child] of node.children) {
      let fallback = node.failure;
      while (fallback !== root && !fallback.children.has(character)) fallback = fallback.failure;
      child.failure = fallback.children.get(character) ?? root;
      queue.push(child);
    }
  }
  return root;
}

export default createSecretTrie;
