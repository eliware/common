import applyTextRules from "../../../../apply/text-rules.mjs";
import createConfiguredKeyRules from "./rules.mjs";

function redactConfiguredKeyValues(value, keys, marker = "[REDACTED]") {
  const rules = createConfiguredKeyRules(keys, marker);
  if (!rules) return String(value ?? "");
  return applyTextRules(value, rules);
}

export default redactConfiguredKeyValues;
