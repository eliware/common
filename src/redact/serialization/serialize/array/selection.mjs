function selectArrayEntries(value, maximum) {
  const length = value.length;
  const retained = Math.min(length, maximum);
  const indices = [];
  for (let index = 0; index < retained; index++)
    if (Object.hasOwn(value, index)) indices.push(index);
  return { retained, indices, truncated: length > retained };
}

export default selectArrayEntries;
