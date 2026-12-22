import readPropertyValue from "./value.mjs";
import attemptArrayOperation from "../attempt.mjs";
import isArrayIndexName from "../index-name.mjs";

function inspectArrayProperties(value, policy, limits, retainedEntries) {
  let truncated = false;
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
    if (descriptorResult.failed) {
      truncated = true;
      break;
    }
    const { value: descriptor } = descriptorResult;
    if (!descriptor || !descriptor.enumerable) continue;
    if (!sensitive && "value" in descriptor && typeof descriptor.value === "function") continue;
    if (retained >= limits.maxKeys) {
      truncated = true;
      break;
    }
    const result = readPropertyValue(value, key, descriptor, sensitive);
    if (result.omit) continue;
    const { propertyValue } = result;
    properties.push({ key, propertyValue, sensitive });
    retained++;
  }

  return { properties, truncated };
}

export default inspectArrayProperties;
