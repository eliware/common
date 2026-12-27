import readPropertyValue from "./value.mjs";
import selectArrayProperties from "./selection.mjs";

function inspectArrayProperties(value, policy, limits, retainedEntries) {
  const properties = [];
  const selection = selectArrayProperties(value, policy, limits, retainedEntries);
  for (const { key, descriptor, sensitive } of selection.properties) {
    const result = readPropertyValue(value, key, descriptor, sensitive);
    if (result.omit) continue;
    const { propertyValue } = result;
    properties.push({ key, propertyValue, sensitive });
  }

  return { properties, truncated: selection.truncated };
}

export default inspectArrayProperties;
