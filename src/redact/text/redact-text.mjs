import applyConfiguredTextRedactions from "./apply/configured-text-redactions.mjs";
import normalizePolicy from "../policy/normalize-policy.mjs";
import processBoundaryRedaction from "./boundary/process.mjs";
import builtInRules from "./rules/built-in.mjs";

function redactText(value, options = {}) {
  const policy = normalizePolicy(options);
  return processBoundaryRedaction(value, options, (input, secrets, processingLimit) => {
    let output = input;
    for (const rule of builtInRules) output = rule(output);
    return applyConfiguredTextRedactions(
      output,
      { ...options, secrets, maxOutputLength: processingLimit },
      policy,
    );
  });
}

export default redactText;
