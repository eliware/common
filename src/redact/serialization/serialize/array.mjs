import selectArrayEntries from "./array/selection.mjs";

function serializeArray(value, policy, limits, seen, depth, serialize) {
  const selection = selectArrayEntries(value, limits.maxArray);
  const items = [];
  items.length = selection.retained;
  for (const index of selection.indices)
    items[index] = serialize(value[index], policy, limits, seen, depth + 1);
  if (selection.truncated) items.push("[TRUNCATED]");
  return items;
}

export default serializeArray;
