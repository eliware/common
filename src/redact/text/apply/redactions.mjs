import applyConfiguredTextRedactions from "./configured/text-redactions.mjs";
import applyBuiltInTextRedactions from "../rules/apply.mjs";
import ensureLiteralSafety from "./literal-safety.mjs";

function createTextRedactor(options) {
  return (input, secrets, processingLimit) => {
    const output = applyBuiltInTextRedactions(input);
    const configured = {
      ...options,
      secrets,
      maxOutputLength: processingLimit,
    };
    const result = applyConfiguredTextRedactions(output, configured);
    return ensureLiteralSafety({ input, secrets, processingLimit, options, configured, result });
  };
}

export default createTextRedactor;
