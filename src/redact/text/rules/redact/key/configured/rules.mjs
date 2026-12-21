import createConfiguredKeyPatterns from "./patterns.mjs";

function createConfiguredKeyRules(keys, marker) {
  const patterns = createConfiguredKeyPatterns(keys);
  if (!patterns) return null;
  return [
    [patterns.query, (_match, prefix) => `${prefix}${marker}`],
    [patterns.assignment, (_match, prefix) => `${prefix}${marker}`],
  ];
}

export default createConfiguredKeyRules;
