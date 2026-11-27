function redactErrorField(key, value, policy, redactChild) {
  if (policy.keys.has(key.toLowerCase())) return policy.marker;
  return redactChild(value);
}

export default redactErrorField;
