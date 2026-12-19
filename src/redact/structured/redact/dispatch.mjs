import redactError from "./error.mjs";
import redactArray from "./array.mjs";
import redactObject from "./object.mjs";

function dispatchRedaction(value, { isArray, isError }, policy, limits, redactChild) {
  if (isError) return redactError(value, policy, redactChild, limits.maxKeys);
  if (isArray) return redactArray(value, policy, limits, redactChild);
  return redactObject(value, policy, limits, redactChild);
}

export default dispatchRedaction;
