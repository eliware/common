import applyTextRules from "../../../../apply/text-rules.mjs";
import createConfiguredKeyPatterns from "./patterns.mjs";

function redactConfiguredKeyValues(value, keys, marker = "[REDACTED]") {
  const patterns = createConfiguredKeyPatterns(keys);
  if (!patterns) return String(value ?? "");
  const rules = [
    [patterns.query, (_match, prefix) => `${prefix}${marker}`],
    [patterns.assignment, (_match, prefix) => `${prefix}${marker}`],
  ];
  return applyTextRules(value, rules);
}

export default redactConfiguredKeyValues;
