import applyConfiguredTextRedactions from "./configured/text-redactions.mjs";
import applyBuiltInTextRedactions from "../rules/apply.mjs";

function createTextRedactor(options) {
  return (input, secrets, processingLimit) => {
    const output = applyBuiltInTextRedactions(input);
    return applyConfiguredTextRedactions(output, {
      ...options,
      secrets,
      maxOutputLength: processingLimit,
    });
  };
}

export default createTextRedactor;
