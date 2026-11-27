import redactArrayProperties from "./array/properties.mjs";
import createArrayResult from "./array/result.mjs";

function redactArray(value, policy, limits, redactChild) {
  return createArrayResult(() => {
    const length = value.length;
    const retained = Math.min(length, limits.maxArray);
    const retainedIndices = Math.min(retained, limits.maxKeys);
    const items = [];
    items.length = retainedIndices;
    let truncated = length > retained || retained > retainedIndices;

    for (let index = 0; index < retainedIndices; index++) {
      if (!Object.hasOwn(value, index)) continue;
      const sensitive = policy.keys.has(String(index).toLowerCase());
      items[index] = sensitive ? policy.marker : redactChild(value[index]);
    }

    const properties = redactArrayProperties(
      value,
      items,
      policy,
      limits,
      retainedIndices,
      redactChild,
    );
    return { items, truncated: truncated || properties.truncated };
  });
}

export default redactArray;
