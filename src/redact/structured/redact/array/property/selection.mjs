import attemptArrayOperation from "../attempt.mjs";
import isArrayIndexName from "../index-name.mjs";

function selectArrayProperties(value, policy, limits, retainedEntries) {
  const properties = [];
  const keyResult = attemptArrayOperation(
    () => Reflect.ownKeys(value),
    () => [],
  );
  if (keyResult.failed) return { properties, truncated: true };

  let retained = retainedEntries;
  for (const key of keyResult.value) {
    if (typeof key !== "string" || key === "length" || isArrayIndexName(key, value.length))
      continue;
    const sensitive = policy.keys.has(key.toLowerCase());
    const descriptorResult = attemptArrayOperation(
      () => Object.getOwnPropertyDescriptor(value, key),
      () => undefined,
    );
    if (descriptorResult.failed) return { properties, truncated: true };
    const { value: descriptor } = descriptorResult;
    if (!descriptor || !descriptor.enumerable) continue;
    if (!sensitive && "value" in descriptor && typeof descriptor.value === "function") continue;
    if (retained >= limits.maxKeys) return { properties, truncated: true };
    properties.push({ key, descriptor, sensitive });
    retained++;
  }

  return { properties, truncated: false };
}

export default selectArrayProperties;
