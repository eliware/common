function createConfiguredKeyPatterns(keys) {
  const alternatives = [...keys]
    .filter(Boolean)
    .map((key) => String(key).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .sort((left, right) => right.length - left.length);
  if (alternatives.length === 0) return null;

  const keyPattern = `(?:${alternatives.join("|")})`;
  const valuePattern = `(?:"[^"]*"|'[^']*'|[^\\s,};&]+)`;
  return {
    query: new RegExp(`([?&]${keyPattern}=)(?:"[^"]*"|'[^']*'|[^&#\\s]+)`, "giu"),
    assignment: new RegExp(
      `(?<![\\p{L}\\p{N}_?&-])((?:--)?${keyPattern}\\s*[=:]\\s*)${valuePattern}`,
      "giu",
    ),
  };
}

export default createConfiguredKeyPatterns;
