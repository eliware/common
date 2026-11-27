function redactArrayIndices(value, policy, limits, redactChild) {
  const length = value.length;
  const retained = Math.min(length, limits.maxArray);
  const retainedIndices = Math.min(retained, limits.maxKeys);
  const items = [];
  items.length = retainedIndices;
  const truncated = length > retained || retained > retainedIndices;

  for (let index = 0; index < retainedIndices; index++) {
    if (!Object.hasOwn(value, index)) continue;
    const sensitive = policy.keys.has(String(index).toLowerCase());
    items[index] = sensitive ? policy.marker : redactChild(value[index]);
  }

  return { items, retainedIndices, truncated };
}

export default redactArrayIndices;
