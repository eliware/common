import isArrayIndexName from "./index-name.mjs";
import attemptArrayOperation from "./attempt.mjs";

function redactArrayProperties(value, output, policy, limits, retainedEntries, redactChild) {
  let truncated = false;
  const properties = [];
  const keyResult = attemptArrayOperation(
    () => Reflect.ownKeys(value),
    () => [],
  );
  if (keyResult.failed) return { truncated: true };
  const { value: keys } = keyResult;

  let retained = retainedEntries;
  for (const key of keys) {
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
    if (retained >= limits.maxKeys) {
      truncated = true;
      break;
    }
    let propertyValue;
    if (!sensitive && !("value" in descriptor)) {
      propertyValue = value[key];
      if (typeof propertyValue === "function") continue;
    } else if (!sensitive) {
      propertyValue = descriptor.value;
      if (typeof propertyValue === "function") continue;
    }
    properties.push({ key, propertyValue });
    retained++;
  }

  for (const property of properties) {
    const { key, propertyValue } = property;
    const sensitive = policy.keys.has(key.toLowerCase());
    const child = sensitive ? policy.marker : redactChild(propertyValue);
    Object.defineProperty(output, key, {
      value: child,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  }

  return { truncated };
}

export default redactArrayProperties;
