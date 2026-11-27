function createArrayResult(build) {
  try {
    const { items, truncated } = build();
    if (truncated) items[items.length] = "[TRUNCATED]";
    return items;
  } catch {
    return [];
  }
}

export default createArrayResult;
