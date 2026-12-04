import inspectArrayProperties from "./property/inspect.mjs";

function redactArrayProperties(value, output, policy, limits, retainedEntries, redactChild) {
  const inspection = inspectArrayProperties(value, policy, limits, retainedEntries);
  for (const { key, propertyValue, sensitive } of inspection.properties) {
    const child = sensitive ? policy.marker : redactChild(propertyValue);
    Object.defineProperty(output, key, {
      value: child,
      enumerable: true,
      configurable: true,
      writable: true,
    });
  }

  return { truncated: inspection.truncated };
}

export default redactArrayProperties;
