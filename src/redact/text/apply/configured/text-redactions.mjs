import limitOutput from "../../limit-output.mjs";
import normalizePolicy from "../../../policy/normalize-policy.mjs";
import applyConfiguredTextRules from "./rules.mjs";

function applyConfiguredTextRedactions(value, options) {
  const policy = normalizePolicy(options);
  const output = applyConfiguredTextRules(value, options.secrets, policy);
  return limitOutput(output, options.maxOutputLength);
}

export default applyConfiguredTextRedactions;
