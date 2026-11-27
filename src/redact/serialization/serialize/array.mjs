function serializeArray(value, policy, limits, seen, depth, serialize) {
  const length = value.length;
  const retained = Math.min(length, limits.maxArray);
  const items = [];
  items.length = retained;
  for (let index = 0; index < retained; index++)
    if (Object.hasOwn(value, index))
      items[index] = serialize(value[index], policy, limits, seen, depth + 1);
  if (length > retained) items.push("[TRUNCATED]");
  return items;
}

export default serializeArray;
