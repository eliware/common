import redactArrayProperties from "./array/properties.mjs";
import createArrayResult from "./array/result.mjs";
import redactArrayIndices from "./array/indices.mjs";

function redactArray(value, policy, limits, redactChild) {
  return createArrayResult(() => {
    const { items, retainedIndices, truncated } = redactArrayIndices(
      value,
      policy,
      limits,
      redactChild,
    );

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
