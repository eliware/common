function classifyFileUrlInput(input) {
  if (input instanceof URL) return "url-object";
  if (typeof input === "string") return "url-string";
  return "other";
}

export default classifyFileUrlInput;
