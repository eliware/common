import applyConfiguredTextRedactions from "./configured/text-redactions.mjs";
import builtInRules from "../rules/built-in.mjs";

function createTextRedactor(options) {
  return (input, secrets, processingLimit) => {
    let output = input;
    for (const rule of builtInRules) output = rule(output);
    return applyConfiguredTextRedactions(output, {
      ...options,
      secrets,
      maxOutputLength: processingLimit,
    });
  };
}

export default createTextRedactor;
