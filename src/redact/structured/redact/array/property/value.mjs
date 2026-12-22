function readPropertyValue(value, key, descriptor, sensitive) {
  if (sensitive) return { propertyValue: undefined };
  const propertyValue = "value" in descriptor ? descriptor.value : value[key];
  return { propertyValue, omit: typeof propertyValue === "function" };
}

export default readPropertyValue;
