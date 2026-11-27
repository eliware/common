import attemptArrayOperation from "./attempt.mjs";

function createArrayResult(build) {
  const result = attemptArrayOperation(build, () => ({ items: [], truncated: false }));
  if (result.failed) return [];
  const { items, truncated } = result.value;
  if (truncated) items[items.length] = "[TRUNCATED]";
  return items;
}

export default createArrayResult;
